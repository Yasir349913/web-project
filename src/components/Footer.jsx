import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container row between">
        <span className="muted small">
          © {new Date().getFullYear()} LushCart
        </span>
        <span className="muted small row gap">
          Made with <Heart size={16} /> React
        </span>
      </div>
    </footer>
  );
}
