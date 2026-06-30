from pydantic import BaseModel


class RecommendationRequest(BaseModel):
    product_id: str
    top_n: int = 10


class RecommendationItem(BaseModel):
    product_id: str
    product_category_name_english: str
    price: float
    price_category: str
    review_score: float
    product_profile: str
    cosine_distance: float