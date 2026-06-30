import pandas as pd
from src.model_loader import product_df, knn_model
from src.preprocessing import create_feature_vector

# Product ID → DataFrame index
product_index = pd.Series(
    product_df.index,
    index=product_df["product_id"]
).to_dict()


def recommend_products(product_id, top_n=10):
    """
    Recommend similar products based on a product ID.
    """

    # Check if product exists
    if product_id not in product_index:
        raise ValueError("Product not found.")

    # Get the product row
    row_index = product_index[product_id]
    product = product_df.loc[[row_index]]

    # Create feature vector
    feature_vector = create_feature_vector(product)

    # Find nearest neighbours
    distances, indices = knn_model.kneighbors(
        feature_vector,
        n_neighbors=top_n + 1
    )

    # Remove the queried product itself
    indices = indices[0][1:]
    distances = distances[0][1:]

    # Get recommendations
    recommendations = product_df.iloc[indices].copy()

    recommendations["cosine_distance"] = distances

    return  recommendations[
    [
        "product_id",
        "product_category_name_english",
        "price",
        "price_category",
        "review_score",
        "product_profile",
        "cosine_distance",
    ]
]