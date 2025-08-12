from django.contrib import admin

# Register your models here.
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, TweetSentiment, TrackedUser, TrendingTopic, Alert

@admin.register(User)
class UserAdmin(UserAdmin):
    model = User
    list_display = ('email', 'username', 'is_staff', 'is_active')
    search_fields = ('email', 'username')
    ordering = ('email',)

@admin.register(TweetSentiment)
class TweetSentimentAdmin(admin.ModelAdmin):
    list_display = ('user_name', 'sentiment_label', 'sentiment_score', 'tweet_id', 'created_at')
    search_fields = ('keyword', 'user_name', 'tweet_id')
    list_filter = ('sentiment_label',)
    # ordering = ('-created_at',)


@admin.register(TrackedUser)
class TrackedUserAdmin(admin.ModelAdmin):
    list_display = ('username', 'user_id', 'active', 'created_by')
    search_fields = ('username', 'user_id', 'created_by__email')
    list_filter = ('active',)

@admin.register(TrendingTopic)
class TrendingTopicAdmin(admin.ModelAdmin):
    list_display = ('keyword', 'sentiment_label', 'tweet_volume', 'fetched_at')
    search_fields = ('keyword',)
    list_filter = ('sentiment_label',)
    ordering = ('-fetched_at',)

@admin.register(Alert)
class AlertAdmin(admin.ModelAdmin):
    list_display = ('type', 'message', 'created_at')
    list_filter = ('type',)
    search_fields = ('message',)
    ordering = ('-created_at',)

# @admin.register(OTP)
# class OTPAdmin(admin.ModelAdmin):
#     list_display = ('email', 'otp_code', 'is_verified', 'valid_until', 'created_at', 'is_valid_display')
#     search_fields = ('email',)
#     ordering = ('-created_at',)

#     def is_valid_display(self, obj):
#         return obj.is_valid
#     is_valid_display.boolean = True
#     is_valid_display.short_description = 'Is Valid?'
