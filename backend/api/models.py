from datetime import timedelta
from django.utils import timezone
from django.db import models
from django.conf import settings
# from django.contrib.auth.models import User
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    email=models.EmailField(unique=True)
    USERNAME_FIELD='email'
    REQUIRED_FIELDS=['username']
    def __str__(self):
        return self.email
    
class TweetSentiment(models.Model):
    tweet_id = models.CharField(max_length=100)
    user_name = models.CharField(max_length=255)
    profile_url = models.URLField()
    tweet = models.TextField()
    posted_time = models.DateTimeField()
    is_sensitive = models.BooleanField()
    place = models.CharField(max_length=255, null=True, blank=True)
    reply_count = models.IntegerField()
    views = models.IntegerField()

    sentiment_label = models.CharField(max_length=20,null=True, blank=True)
    sentiment_score = models.FloatField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user_name} - {self.sentiment_label}"
    
class TrackedUser(models.Model):
    user_id = models.CharField(max_length=100)
    username=models.CharField(max_length=100)
    active = models.BooleanField(default=True)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    def __str__(self):
        return self.username
class TrendingTopic(models.Model):
    keyword = models.CharField(max_length=100)
    sentiment_label = models.CharField(max_length=50)
    tweet_volume = models.IntegerField()
    fetched_at = models.DateTimeField(auto_now_add=True)
    def __str__(self):
        return self.keyword
    
class Alert(models.Model):
    ALERT_TYPES = (
    ('info', 'Info'),
    ('error', 'Error'),
    ('warning', 'Warning'),)
    type = models.CharField(max_length=20,choices=ALERT_TYPES)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class OTP(models.Model):
    email = models.EmailField(unique=True)
    otp_code = models.CharField(max_length=6)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    valid_until = models.DateTimeField(blank=True, null=True)
    def save(self, *args, **kwargs):
        if not self.valid_until:
            self.valid_until = timezone.now() + timedelta(minutes=20)
        super().save(*args, **kwargs)

    @property
    def is_valid(self):
        return timezone.now() <= self.valid_until and not self.is_verified
    def __str__(self):
        return f"{self.email} - {'Verified' if self.is_verified else 'Pending'}"