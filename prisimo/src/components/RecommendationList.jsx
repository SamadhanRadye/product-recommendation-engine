import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getRecommendations } from "../services/api";

function RecommendationList({ productId }) {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productId) return;

    setLoading(true);

    getRecommendations(productId, 8)
      .then((data) => {
        const mapped = data.map((item) => ({
          id: item.product_id,
          name: item.product_category_name_english,
          category: item.product_category_name_english,
          price: item.price,
          rating: item.review_score || 4,
        }));

        setRecommendations(mapped);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [productId]);

  return (
    <section className="recommendation-list">
      <h2>Recommended Products</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="product-grid">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default RecommendationList;