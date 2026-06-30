from fastapi import APIRouter, HTTPException, Query
import numpy as np

from api.schemas import RecommendationRequest
from src.recommendation import recommend_products
from src.model_loader import product_df
from src.api_mapper import map_product_row

router = APIRouter()


# ----------------------------
# HEALTH CHECK
# ----------------------------
@router.get("/")
def health():
    return {
        "status": "running",
        "model": "Hybrid Product Recommendation v1"
    }


# ----------------------------
# HOME PRODUCTS
# ----------------------------
@router.get("/products/home")
def get_home_products():
    try:
        sample = product_df.sample(
            n=12,
            random_state=np.random.randint(0, 10000)
        )

        return [
            map_product_row(row)
            for _, row in sample.iterrows()
        ]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ----------------------------
# SEARCH PRODUCTS
# ----------------------------
@router.get("/products/search")
def search_products(q: str = Query(..., min_length=1)):
    try:
        filtered = product_df[
            product_df["product_category_name_english"]
            .str.contains(q, case=False, na=False)
        ].head(10)

        return [
            map_product_row(row)
            for _, row in filtered.iterrows()
        ]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ----------------------------
# SINGLE PRODUCT DETAILS
# ----------------------------
@router.get("/product/{product_id}")
def get_product(product_id: str):
    try:
        product = product_df[
            product_df["product_id"] == product_id
        ]

        if product.empty:
            raise HTTPException(status_code=404, detail="Product not found")

        return map_product_row(product.iloc[0])

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ----------------------------
# RECOMMENDATION API
# ----------------------------
@router.post("/recommend")
def recommend(request: RecommendationRequest):
    try:
        recommendations = recommend_products(
            request.product_id,
            request.top_n
        )

        return [
            map_product_row(row)
            for _, row in recommendations.iterrows()
        ]

    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))