def map_product_row(row):
    return {
        "id": row["product_id"],
        "name": row["product_category_name_english"],
        "category": row["product_category_name_english"],
        "rating": float(row["review_score"]) if "review_score" in row else 4.0,
        "price": float(row["price"])
    }