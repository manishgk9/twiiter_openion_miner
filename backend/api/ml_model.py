import joblib
import os
from .utils import clean_and_stem_text
from django.conf import settings

# Load model once and keep it in memory
MODEL_PATH = os.path.join(settings.BASE_DIR, 'trained_model/twitter_sentiment_model.pkl')
model = joblib.load(MODEL_PATH)
def predict_sentiment(text):
    cleaned = clean_and_stem_text(text)
    label = model.predict([cleaned])[0]
    probas = model.predict_proba([cleaned])[0]

    label_map = {0: 'Negative', 1: 'Positive', 2: 'Neutral'}
    proba_dict = {
        int(i): float(p) 
        for i, p in enumerate(probas)
    }

    return {
        'label': label_map.get(int(label), 'Unknown'),
        'score': float(probas[int(label)]),
        'proba': proba_dict
    }
