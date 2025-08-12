
import random
from rest_framework import serializers

from .tasks import send_otp_email
from .models import  TrackedUser, Alert, TrendingTopic, OTP
from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.contrib.auth.password_validation import validate_password
# class SentimentSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = SentimentAnalysis
#         fields = '__all__'
User = get_user_model()
class TrackedUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrackedUser
        fields = '__all__'

class AlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alert
        fields = '__all__'

class TrendingSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrendingTopic
        fields = '__all__'

class OTPSerializer(serializers.ModelSerializer):
    class Meta:
        model = OTP
        fields = '__all__'

# serializers.py
class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, validators=[validate_password])

    class Meta:
        model = User
        fields = ['username', 'email', 'password']
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Email already exists.")
        return value

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User(**validated_data)
        user.set_password(password)
        user.is_active = False
        user.save()

        otp = random.randint(100000, 999999)
        cache.set(f"otp_{user.email}", otp, timeout=300)  # 5 min

        send_otp_email.delay(user.email, otp)
        return user
class VerifyResetOtpSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    otp = serializers.CharField(
        required=True,
        min_length=6,
        max_length=6,
        error_messages={
            "min_length": "OTP must be exactly 6 digits.",
            "max_length": "OTP must be exactly 6 digits.",
            "blank": "OTP cannot be blank.",
        }
    )

    def validate_otp(self, value):
        if not value.isdigit():
            raise serializers.ValidationError("OTP must contain only digits.")
        return value
class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
class ResetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)
    new_password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True, min_length=8)

    def validate(self, data):
        if data['new_password'] != data['confirm_password']:
            raise serializers.ValidationError("Passwords do not match.")
        
        if not User.objects.filter(email=data['email']).exists():
            raise serializers.ValidationError("User with this email does not exist.")
        
        return data