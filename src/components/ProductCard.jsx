import React from "react";
import { Star, ShoppingCart } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const FALLBACK =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80";

export default function ProductCard({ product }) {
  const { addToCart } = useApp();

  return (
    <div className="p-card">
      <div className="p-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="p-img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK;
          }}
        />
        <div className="p-tag">{product.tag}</div>
      </div>

      <div className="p-body">
        <div className="row between">
          <b>{product.title}</b>
          <span className="rating">
            <Star size={14} /> {product.rating}
          </span>
        </div>

        <div className="muted small">
          Premium quality, soft feel, modern style.
        </div>

        <div className="row between p-foot">
          <div className="price">PKR {product.price.toLocaleString()}</div>

          <button
            className="btn"
            onClick={() => addToCart(product)}
            type="button"
          >
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
