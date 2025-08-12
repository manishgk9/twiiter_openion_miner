from django.core.mail import send_mail
from celery import shared_task
from django.core.cache import cache
from .twitter_singleton import TwitterClientSingleton


@shared_task
def fetch_and_cache_trending_hashtags():
    cache_key = "trending_hashtags"
    lock_key = "lock:trending_hashtags"

    if cache.get(lock_key):
        return {"status": "processing"}
    cached_data = cache.get(cache_key)
    
    if cached_data:
        return cached_data
    
    cache.set(lock_key, True, timeout=60)
    try:
        trends = TwitterClientSingleton.get_trending_hashtags()
        hashtags = [{'trend':trend.name,'tweets_count':trend.tweets_count,} for trend in trends]
        cache.set("trending_hashtags", hashtags, timeout=60 * 10)  # 10 minutes
        return hashtags
    except Exception as e:
        return {'hashtags':[],"error": str(e)}
    finally:
        cache.delete(lock_key)


@shared_task
def fetch_tweets_by_keyword(keyword: str, count: int = 25):
    cache_key = f"user_tweets_key:{keyword}:{count}"
    lock_key = f"lock:{cache_key}"

    if cache.get(lock_key):
        return {"status": "processing"}
    
    cached_data = cache.get(cache_key)
    if cached_data:
        return cached_data
    
    cache.set(lock_key, True, timeout=30)
    try:
        tweets = TwitterClientSingleton.get_tweets_by_keyword(keyword, count)
        result= [
            {'id':tweet.user.id,
             'user_name':tweet.user.name,
             'screen_name':tweet.user.screen_name,
             'profile_url':tweet.user.profile_image_url,
             'tweet':tweet.full_text,
             'created_at':str(tweet.created_at),
             'is_sensitive':tweet.possibly_sensitive,
             'place':tweet.place,
             'reply_count':tweet.reply_count,
             'views':tweet.view_count,
             } for tweet in tweets]
        cache.set(cache_key,result,timeout=60 * 5)
        return {'result':result,'error':None}
    except Exception as e:
        return {'result':[],"error": str(e)}
    finally:
        cache.delete(lock_key)


@shared_task
def fetch_user_info(user_id: str, count: int = 6):
    cache_key = f"user_info:{user_id}:{count}"
    lock_key = f"lock:{cache_key}"

    if cache.get(lock_key):
        return {"status": "processing"}
    
    cached_data = cache.get(cache_key)

    if cached_data:
        return cached_data
    
    cache.set(lock_key, True, timeout=30)
    try:
        users = TwitterClientSingleton.search_user(user_id, count)
        result=[{'user_id':user.id,
                 'name': user.name,
                 'screen_name': user.screen_name,
                 'is_blue_verified': user.is_blue_verified,
                 'profile_image_url': user.profile_image_url,
                 'withheld_in_countries': user.withheld_in_countries,} for user in users]
        cache.set(cache_key, result, timeout=60 * 30)
        return result
    except Exception as e:
        return {'result':result,"error": str(e)}
    finally:
        cache.delete(lock_key)


@shared_task
def fetch_user_tweets(user_id: str, tweet_type: str = "Tweets", count: int = 40):
    cache_key = f"user_tweets:{user_id}:{count}"
    lock_key = f"lock:{cache_key}"

    if cache.get(lock_key):
        return {"status": "processing"}
    
    cached_data=cache.get(cache_key)

    if cached_data:
        return cached_data
    
    cache.set(lock_key, True, timeout=30)
    try:
        tweets = TwitterClientSingleton.get_user_tweets(user_id=user_id, type_=tweet_type, count=count)
        
        result=[{'name':ut.user.name,
                 'screen_name':ut.user.screen_name,
                 'created_at':ut.created_at,
                 'view_count':ut.view_count,
                 'tweet':ut.full_text} for ut in tweets]
        cache.set(cache_key,result,timeout=60 * 10)
        return result
    except Exception as e:
        return []
    finally:
        cache.delete(lock_key)

@shared_task
def send_otp_email(email, code):
    send_mail(
        'Your OTP Code',
        f'Your verification code is {code}',
        'pubgk3356@gmail.com',
        [email],
        fail_silently=False,
    )
