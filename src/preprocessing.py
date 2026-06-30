from scipy.sparse import hstack
from src.model_loader import tfidf, scaler

NUMERIC_COLUMNS = [
    "price",
    "product_weight_g",
    "volume_cm3",
    "product_photos_qty"
]


def create_feature_vector(product):
    """
    Convert a single product row into a hybrid feature vector.
    """

    text_vector = tfidf.transform(product["product_profile"])

    numeric_vector = scaler.transform(product[NUMERIC_COLUMNS])

    hybrid_vector = hstack([text_vector, numeric_vector])

    return hybrid_vector