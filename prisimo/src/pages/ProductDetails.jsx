import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getRecommendations } from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    setLoading(true);

    // -----------------------
    // PRODUCT DETAILS
    // -----------------------
    fetch(`http://127.0.0.1:8000/product/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));

    // -----------------------
    // RECOMMENDATIONS
    // -----------------------
    getRecommendations(id, 10)
      .then((data) => {
        setRecommendations(data); // 🔥 DIRECT USE
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="product-details-page">
      {/* PRODUCT INFO */}
      {product && (
        <div className="product-main">
          <h1>{product.name}</h1>
          <p>{product.category}</p>
          <h3>₹ {product.price}</h3>
          <span>⭐ {product.rating}</span>
        </div>
      )}

      {/* RECOMMENDATIONS */}
      <section className="recommendation-section">
        <h2>Similar Products</h2>

        <div className="product-grid">
          {recommendations.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;