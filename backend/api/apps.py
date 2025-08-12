from django.apps import AppConfig
import threading

class ApiConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'api'
    # def ready(self):
    #     from .tasks import fetch_and_cache_trending_hashtags

    #     def call_once():
    #         try:
    #             fetch_and_cache_trending_hashtags.delay()
    #         except Exception as e:art
    #             print(f"[Startup Hashtag Fetch Error] {e}")

    #     threading.Thread(target=call_once).start()