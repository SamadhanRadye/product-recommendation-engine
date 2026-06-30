import joblib
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"

knn_model = joblib.load(MODEL_DIR / "knn_model.pkl")
tfidf = joblib.load(MODEL_DIR / "tfidf.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
product_df = joblib.load(MODEL_DIR / "product_df.pkl")