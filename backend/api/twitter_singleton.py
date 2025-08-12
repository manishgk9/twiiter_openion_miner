# import asyncio
# from threading import Lock
# from twikit import Client
# from credentials import USERNAME, EMAIL, PASSWORD


# class TwitterClientSingleton:
#     _instance = None
#     _lock = Lock()

#     @classmethod
#     def _run_async(cls, coro):
#         try:
#             return asyncio.run(coro)
#         except RuntimeError:
#             loop = asyncio.get_event_loop()
#             if loop.is_running():
#                 return loop.run_until_complete(coro)
#             raise

#     @classmethod
#     def get_instance(cls):
#         with cls._lock:
#             if cls._instance is None:
#                 client = Client()

#                 async def login():
#                     await client.login(
#                         auth_info_1=USERNAME,
#                         auth_info_2=EMAIL,
#                         password=PASSWORD,
#                         cookies_file="cookies.json"
#                     )

#                 cls._run_async(login())
#                 cls._instance = client

#             return cls._instance

#     @classmethod
#     def get_trending_topics(cls):
#         client = cls.get_instance()

#         async def fetch_trends():
#             return await client.get_trends("trending")

#         return cls._run_async(fetch_trends())

#     @classmethod
#     def get_trending_hashtags(cls):
#         trends = cls.get_trending_topics()
#         return trends

#     @classmethod
#     def get_tweets_by_keyword(cls, keyword: str, count: int = 25):
#         client = cls.get_instance()

#         async def fetch_tweets():
#             return await client.search_tweet(query=keyword, product="Latest", count=count)

#         return cls._run_async(fetch_tweets())

#     @classmethod
#     def search_user(cls, user_id: str, count: int = 6):
#         client = cls.get_instance()

#         async def fetch_user():
#             return await client.search_user(query=user_id, count=count)

#         return cls._run_async(fetch_user())

#     @classmethod
#     def get_user_tweets(cls, user_id: str, type_: str = "Tweets", count: int = 40):
#         client = cls.get_instance()

#         async def fetch_user_tweets():
#             return await client.get_user_tweets(user_id=user_id, tweet_type=type_, count=count)

#         return cls._run_async(fetch_user_tweets())
import asyncio
from threading import Lock
from twikit import Client
from credentials import USERNAME, EMAIL, PASSWORD


class TwitterClientSingleton:
    _instance = None
    _lock = Lock()

    @classmethod
    def _run_async(cls, coro):
        """
        Safely run an async function from sync context.
        Handles already running loops (like in Django + Celery worker).
        """
        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            loop = None

        if loop and loop.is_running():
            # If already inside an event loop, create a new task and wait
            future = asyncio.run_coroutine_threadsafe(coro, loop)
            return future.result()
        else:
            return asyncio.run(coro)

    @classmethod
    def get_instance(cls):
        with cls._lock:
            if cls._instance is None:
                client = Client()

                async def login():
                    await client.login(
                        auth_info_1=USERNAME,
                        auth_info_2=EMAIL,
                        password=PASSWORD,
                        cookies_file="cookies.json"
                    )

                cls._run_async(login())
                cls._instance = client

            return cls._instance

    @classmethod
    def get_trending_topics(cls):
        client = cls.get_instance()

        async def fetch_trends():
            return await client.get_trends("trending")

        return cls._run_async(fetch_trends())

    @classmethod
    def get_trending_hashtags(cls):
        return cls.get_trending_topics()

    @classmethod
    def get_tweets_by_keyword(cls, keyword: str, count: int = 25):
        client = cls.get_instance()

        async def fetch_tweets():
            return await client.search_tweet(query=keyword, product="Latest", count=count)

        return cls._run_async(fetch_tweets())

    @classmethod
    def search_user(cls, user_id: str, count: int = 6):
        client = cls.get_instance()

        async def fetch_user():
            return await client.search_user(query=user_id, count=count)

        return cls._run_async(fetch_user())

    @classmethod
    def get_user_tweets(cls, user_id: str, type_: str = "Tweets", count: int = 40):
        client = cls.get_instance()

        async def fetch_user_tweets():
            return await client.get_user_tweets(user_id=user_id, tweet_type=type_, count=count)

        return cls._run_async(fetch_user_tweets())
