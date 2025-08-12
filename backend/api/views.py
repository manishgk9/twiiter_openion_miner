import json
from django.http import JsonResponse
from rest_framework import viewsets, permissions,status
from django.shortcuts import render
from .models import *
from .serializers import *
from .feature_serializer import *
from rest_framework.decorators import action, api_view
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Count, Avg
from django.utils import timezone
from datetime import timedelta
from .tasks import fetch_and_cache_trending_hashtags, fetch_tweets_by_keyword, send_otp_email,fetch_user_info,fetch_user_tweets
import random
from .ml_model import predict_sentiment
from django.core.cache import cache
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated

class AlertViewSet(viewsets.ModelViewSet):
    queryset = Alert.objects.all().order_by('-created_at')
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=["get"])
    def recent(self, request):
        """Get recent alerts from the last 24 hours"""
        recent_alerts = Alert.objects.filter(created_at__gte=timezone.now() - timezone.timedelta(hours=24))
        serializer = self.get_serializer(recent_alerts, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"])
    def by_type(self, request):
        """Filter alerts by type (info, warning, error)"""
        alert_type = request.query_params.get("type")
        if alert_type not in ["info", "error", "warning"]:
            return Response({"error": "Invalid type"}, status=400)
        alerts = Alert.objects.filter(type=alert_type).order_by('-created_at')
        serializer = self.get_serializer(alerts, many=True)
        return Response(serializer.data)

# New User Related
class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "otp is sent to email."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
class ResendOtpView(APIView):
    def post(self, request):
        email = request.data.get("email")
        if not email:
            return Response({"error": "Email is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            user = User.objects.get(email=email)
            if user.is_active:
                return Response({"error": "User already verified."}, status=status.HTTP_400_BAD_REQUEST)
            
            otp = random.randint(100000, 999999)
            cache.set(f"otp_{email}", otp, timeout=300)
            send_otp_email.delay(email, otp)

            return Response({"message": "OTP resent successfully"}, status=status.HTTP_200_OK)

        except User.DoesNotExist:
            return Response({"error": "User with this email does not exist"}, status=status.HTTP_404_NOT_FOUND)
class VerifyOtpView(APIView):
    def post(self, request):
        email = request.data.get("email")
        otp = request.data.get("otp")

        if not email or not otp:
            return Response({"error": "Email and OTP are required."}, status=400)

        cached_otp = cache.get(f"otp_{email}")
        if cached_otp and str(cached_otp) == str(otp):
            try:
                user = User.objects.get(email=email)
                user.is_active = True
                user.save()
                cache.delete(f"otp_{email}")
                return Response({"message": "OTP verified. Account activated."},status=200)
            except User.DoesNotExist:
                return Response({"error": "User not found."}, status=404)
        return Response({"error": "Invalid or expired OTP."}, status=400)
# difrent forgot pass
class ForgotPasswordView(APIView):
    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        email = serializer.validated_data["email"]

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "User with this email does not exist."}, status=404)

        otp = random.randint(100000, 999999)
        cache.set(f"reset_otp_{email}", otp, timeout=300)
        # print(f"Generated OTP for {email}: {otp}")
        send_otp_email.delay(email, otp)
        return Response({"message": "OTP sent to your email."})
class VerifyResetOtpView(APIView):
    def post(self, request):
        print("Incoming request.data:", request.data)
        serializer = VerifyResetOtpSerializer(data=request.data)
        if not serializer.is_valid():
            print("Serializer errors:", serializer.errors)
            return Response(serializer.errors, status=400)

        email = serializer.validated_data['email']
        otp_parse = serializer.validated_data['otp']
        otp=otp_parse.strip() 


        cached_otp = cache.get(f"reset_otp_{email}")
        if str(cached_otp) != otp:
            return Response({"error": "Invalid OTP."}, status=400)

        # Mark as verified
        cache.set(f"reset_verified_{email}", True, timeout=300)  # 5 min
        return Response({"message": "OTP verified successfully."})
class ResetPasswordView(APIView):
    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        email = serializer.validated_data['email']
        new_password = serializer.validated_data['new_password']

        verified = cache.get(f"reset_verified_{email}")
        if not verified:
            return Response({"error": "OTP not verified."}, status=403)

        try:
            user = User.objects.get(email=email)
            user.set_password(new_password)
            user.save()
            cache.delete(f"reset_verified_{email}")
            cache.delete(f"reset_otp_{email}")
            return Response({"message": "Password reset successful."})
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=404)
# For Logout 
class LogoutView(APIView):
    def post(self, request):
        try:
            refresh_token = request.data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response({"message": "Logged out successfully."}, status=status.HTTP_205_RESET_CONTENT)
        except Exception as e:
            return Response({"error": "Invalid token"}, status=status.HTTP_400_BAD_REQUEST)


def home(req):
    predictions=[]
    test_tweets = [
    "I absolutely love this product! It exceeded my expectations!",
    "This app is terrible. Crashes every time I open it.",
    "Meh, it's okay. Not great, not awful either.",
    "Fantastic performance by the team today. Proud fan!",
    "I hate how slow this service has become. Very disappointed.",
    "Decent experience. Could be better.",
    "Amazing support! Resolved my issue within minutes.",
    "Worst update ever. Completely ruined the UI.",
    "It's fine I guess, nothing special to talk about.",
    "Totally worth the price. Highly recommend it.",
    "Just wasted my time. Horrible design.",
    "Feels good to be productive today!",
    "Another day, another disappointment.",
    "Can’t complain. Everything worked as expected.",
    "Wow! They nailed it this time. Great job!",
    "No comments. Just regular stuff.",
    "So frustrating! Why doesn’t this thing work properly?",
    "They listened to feedback and improved a lot. Impressive!",
    "I don't really care about this update.",
    "The best feature I've used all week. Love it!",
    "This is unacceptable. I want a refund.",
    "Cool features, but battery drain is insane.",
    "Had high hopes, got let down.",
    "Neutral vibes. Not much happening.",
    "Super smooth and intuitive UI. Loved it!",
    "Buggy mess. Needs lots of fixes.",
    "It's just... average.",
    "Great to see some real innovation here!",
    "Still waiting for the bug fix. It's been weeks!",
    "Service was fast and efficient. Thumbs up!",
]

    for test in test_tweets:
        data=predict_sentiment(test)
    
        predictions.append(data)
    print(predictions)
    return render(req, "display.html", {"predictions": json.dumps(predictions)})

# def test_display_view(request):
#     return render(request, 'test.html',)



class GetTraindingHashtagView(APIView):
    def get(self,request):
        hashtags=fetch_and_cache_trending_hashtags()
        # hashtags = [{'trend': 'InstaWow', 'tweets_count': 'Promoted by Instamart'},
        #             {'trend': '#SpiritualSunday', 'tweets_count': '14.9K posts'},
        #             {'trend': '#KotaSrinivasaRao', 'tweets_count': '7,781 posts'},
        #             {'trend': '#SaveAshram', 'tweets_count': '13.6K posts'},
        #             {'trend': 'Compassion In Action', 'tweets_count': '13.8K posts'},
        #             {'trend': 'Bhandara Sewa', 'tweets_count': '13.2K posts'},
        #             {'trend': 'Serving Humanity', 'tweets_count': '14K posts'},
        #             {'trend': 'Saint MSG', 'tweets_count': '30K posts'},
        #             {'trend': '#DMKSocialinjusticeGovt', 'tweets_count': '7,220 posts'},
        #             {'trend': 'Om Shanti', 'tweets_count': '6,264 posts'},
        #             {'trend': '#गुड्डा_गुड्डी_का_खेल_बंद_करो', 'tweets_count': '294K posts'},
        #             {'trend': 'Read Gyan Ganga', 'tweets_count': '236K posts'},
        #             {'trend': 'Boeing', 'tweets_count': '54.3K posts'},
        #             {'trend': 'सूर्य देव', 'tweets_count': '7,363 posts'},
        #             {'trend': 'Ujjwal Nikam', 'tweets_count': None},
        #             {'trend': 'श्री राम', 'tweets_count': '46.3K posts'},
        #             {'trend': 'Rajya Sabha', 'tweets_count': '1,073 posts'},
        #             {'trend': 'Crawley', 'tweets_count': '18.1K posts'},
        #             {'trend': 'बुलेट ट्रेन', 'tweets_count': '5,422 posts'},
        #             {'trend': 'Motera Ashram', 'tweets_count': '1,837 posts'},
        #             {'trend': 'मीनाक्षी जैन', 'tweets_count': None},
        #             {'trend': 'दक्षिणा पाओ', 'tweets_count': '1,167 posts'},
        #             {'trend': 'Rest in Peace', 'tweets_count': '18K posts'},
        #             {'trend': 'Meenakshi Jain', 'tweets_count': None},
        #             {'trend': 'कोटा श्रीनिवास राव', 'tweets_count': None},
        #             {'trend': 'Pant', 'tweets_count': '31.7K posts'},
        #             {'trend': 'KVM AS ZEHRAAK IN SILAA', 'tweets_count': '127K posts'},
        #             {'trend': 'अहमदाबाद आश्रम', 'tweets_count': '1,912 posts'},
        #             {'trend': 'Sant Shri Asharamji Ashram', 'tweets_count': '2,567 posts'},
        #             {'trend': 'tdp jsp gate keeper ntr', 'tweets_count': '13.1K posts'}]
        
        return Response(hashtags)


class GetUserInfo(APIView):
    def post(self, request):
        serializer = GetUserInfoSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            user_info=fetch_user_info(username)

            return Response(user_info)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class GetTweetsByKeyword(APIView):
    def post(self, request):
        serializer = GetTweetsByKeywordSerializer(data=request.data)
        if serializer.is_valid():
            keyword = serializer.validated_data['keyword']
            print(f"Fetching tweets for keyword: {keyword}")
            keyword_tweets=fetch_tweets_by_keyword(keyword=keyword)
            tweets_list = []
            # print(keyword_tweets)
            for item in keyword_tweets["result"]:
                tweets_list.append({
                    "id": item.get("id", ""),
                    "user_name": item.get("user_name", ""),
                    "profile_url": item.get("profile_url", ""),
                    "tweet": item.get("tweet", ""),
                    "posted_time": item.get("created_at", ""),
                    "is_sensitive": item.get("is_sensitive", ""),
                    "place": item.get("place", ""),
                    "reply_count": item.get("reply_count", ""),
                    "views": item.get("views", "")
                })
            return Response(tweets_list)
        return Response(serializer.errors, status=400)
    
class GetTweetByUser(APIView):
    def post(self, request):
        serializer = GetTweetByUserSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            # Fetch tweets for the user
            user_data=fetch_user_tweets(username)
            return Response(user_data)

        return Response(serializer.errors, status=400)
    

class PredictTweetSentimentView(APIView):
    def get(self,request):
        return Response({'message':'this development response dont take it siriously'},status=status.HTTP_200_OK)
    def post(self, request):
        serializer = FindTweetSentimentSerializer(data=request.data,many=True)
        if serializer.is_valid():
            sentiments=[]
            for tweet_data in serializer.validated_data:
                tweet_text=tweet_data['tweet']
                try:
                    sentiment = predict_sentiment(tweet_text)
                    # result={}
                    tweet_data['sentiment_label'] = sentiment['label']
                    tweet_data['sentiment_score'] = sentiment['score']
                    sentiments.append(tweet_data)
                except Exception as e:
                    return Response({"error": "Sentiment prediction failed", "details": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            return Response(sentiments, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class GetSentimentAnalysisView(APIView):
   def post(self, request):
        serializer = GetSentimentAnalysisSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            tweet = serializer.validated_data['tweet']
            print(f"Received tweet for sentiment analysis: {tweet}")

class UserDetailView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        user = request.user
        return Response({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
        }, status=status.HTTP_200_OK)