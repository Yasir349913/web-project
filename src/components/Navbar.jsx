import React from "react";
import { NavLink } from "react-router-dom";
import {
  ShoppingBag,
  Sparkles,
  Info,
  HelpCircle,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const linkClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

export default function Navbar() {
  const { state, toggleTheme, toggleCart, cartCount } = useApp();

  return (
    <header className="nav">
      <div className="container nav-row">
        <div className="brand">
          <div className="logo">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="brand-title">LushCart</div>
            <div className="brand-sub">mini ecommerce</div>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink className={linkClass} to="/">
            Home
          </NavLink>
          <NavLink className={linkClass} to="/about">
            <Info size={16} /> About
          </NavLink>
          <NavLink className={linkClass} to="/faqs">
            <HelpCircle size={16} /> FAQs
          </NavLink>
          <NavLink className={linkClass} to="/contact">
            <Mail size={16} /> Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button className="btn ghost" onClick={toggleTheme} type="button">
            {state.theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button className="btn" onClick={toggleCart} type="button">
            <ShoppingBag size={18} />
            Cart
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
