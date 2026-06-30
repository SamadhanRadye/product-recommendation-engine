import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCard.css"; // See the CSS below for styling

function ProductCard({ product }) {
  // Fallback placeholder image if product.image is missing or broken
  const placeholderImage = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy_8ESv4FXKfbbqw0cTrhhvcuGGzw_lKNGSZNZVD9Vlg&s=10";
  const [imgSrc, setImgSrc] = useState(product.image || placeholderImage);

  // Calculate a fake original price for visual discount fluff if not provided
  const originalPrice = product.originalPrice || Math.round(product.price * 1.25);
  const discountPercentage = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  return (
    <div className="product-card">
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <span className="product-badge">{discountPercentage}% OFF</span>
      )}

      {/* Image Wrap linked to details */}
      <Link to={`/product/${product.id}`} className="product-image-wrapper">
        <img 
          src={imgSrc} 
          alt={product.name} 
          className="product-image"
          onError={() => setImgSrc(placeholderImage)} // Handles broken URLs gracefully
          loading="lazy"
        />
      </Link>

      {/* Product Details */}
      <div className="product-info">
        <span className="product-category">{product.category || "General"}</span>
        
        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title">{product.name}</h3>
        </Link>
        
        <div className="product-rating">
          <span className="stars">★ {product.rating || "4.0"}</span>
          <span className="reviews-count">({product.reviewsCount || "120"})</span>
        </div>

        <div className="product-price-row">
          <span className="current-price">₹{product.price}</span>
          <span className="original-price">₹{originalPrice}</span>
        </div>

        {/* Action Button */}
        <button 
          className="add-to-cart-btn"
          onClick={(e) => {
            e.preventDefault(); // Prevents clicking the button from triggering the Link
            alert(`${product.name} added to cart!`);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;