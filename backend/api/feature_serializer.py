from rest_framework import serializers
from .models import TweetSentiment
class GetUserInfoSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)

class GetTweetsByKeywordSerializer(serializers.Serializer):
    keyword = serializers.CharField(required=True)

class GetTweetByUserSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)


class FindTweetSentimentSerializer(serializers.ModelSerializer):
    class Meta:
        model = TweetSentiment
        fields = [
            'tweet_id', 'user_name', 'profile_url', 'tweet', 'posted_time',
            'is_sensitive', 'place', 'reply_count', 'views',
            'sentiment_label', 'sentiment_score'
        ]
        read_only_fields = ['sentiment_label', 'sentiment_score']

class GetSentimentAnalysisSerializer(serializers.Serializer):
    tweet = serializers.CharField(required=True)
    user_name = serializers.CharField(required=True)
    profile_url = serializers.URLField(required=False, allow_blank=True)
    tweet_id = serializers.CharField(required=False, allow_blank=True)
    is_sensitive = serializers.BooleanField(default=False, required=False)
    place = serializers.CharField(required=False, allow_blank=True)
    reply_count = serializers.IntegerField(default=0, required=False)
    views = serializers.IntegerField(default=0, required=False)