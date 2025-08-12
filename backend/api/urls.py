from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import *
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

router = DefaultRouter()
router.register(r'alerts', AlertViewSet, basename='alerts')
# router.register(r'graphs', GraphDataViewSet, basename='graphs')

urlpatterns = [
    path('api', include(router.urls)),
    # for login and refresh token
    path('auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # for new user
    path('auth/register/', RegisterView.as_view()),
    path('auth/resend-otp/', ResendOtpView.as_view(), name='resend_otp'),
    path('auth/verify-otp/', VerifyOtpView.as_view()),
    path('auth/forgot-password/', ForgotPasswordView.as_view()),
    path('auth/verify-reset-otp/', VerifyResetOtpView.as_view()),
    path('auth/reset-password/', ResetPasswordView.as_view()),
    # logout user 
    path('auth/logout/', LogoutView.as_view(), name='logout'),
    # user
    path('auth/user/', UserDetailView.as_view(), name='user_detail'),
    path('predict',home),
    # path('dashboard/', test_display_view),
    path("api/trending-hashtags/", GetTraindingHashtagView.as_view(),name='trainding-hashtags'),
    path("api/trending-hashtags-tweets/",GetTweetsByKeyword.as_view(), name='hashtag-tweets'),
    path("api/get-user-info/", GetUserInfo.as_view(), name='get-user-info'),
    path('api/find-tweets-sentiments',PredictTweetSentimentView.as_view(),name='find-tweets-sentiments'),
    path("  ",GetTweetByUser.as_view(),name="et-sentiments-by-user-id"),
    path("api/get-user-tweets",GetTweetByUser.as_view(),name='get-user-tweets')

]