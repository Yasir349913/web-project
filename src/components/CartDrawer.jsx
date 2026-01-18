import React from "react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function CartDrawer() {
  const { state, toggleCart, cartTotal, incQty, decQty, removeFromCart } =
    useApp();
  const open = state.ui.cartOpen;

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={toggleCart} />
      <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="drawer-head">
          <div>
            <div className="h2">Your Cart</div>
            <div className="muted small">Smooth UI + Context state</div>
          </div>
          <button className="icon-btn" onClick={toggleCart} type="button">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {state.cart.items.length === 0 ? (
            <div className="empty">
              <div className="empty-title">Cart is empty</div>
              <div className="muted small">Add any product from Home page.</div>
            </div>
          ) : (
            <div className="cart-items">
              {state.cart.items.map((it) => (
                <div className="cart-item" key={it.id}>
                  <img className="cart-img" src={it.image} alt={it.title} />
                  <div className="cart-meta">
                    <div className="row between">
                      <b>{it.title}</b>
                      <button
                        className="icon-btn danger"
                        onClick={() => removeFromCart(it.id)}
                        type="button"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="muted small">
                      PKR {it.price.toLocaleString()}
                    </div>

                    <div className="row gap">
                      <button
                        className="qty-btn"
                        onClick={() => decQty(it.id)}
                        type="button"
                      >
                        <Minus size={16} />
                      </button>
                      <div className="qty">{it.qty}</div>
                      <button
                        className="qty-btn"
                        onClick={() => incQty(it.id)}
                        type="button"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="drawer-foot">
          <div className="row between">
            <span className="muted">Total</span>
            <b>PKR {cartTotal.toLocaleString()}</b>
          </div>
          <button
            className="btn full"
            type="button"
            disabled={state.cart.items.length === 0}
          >
            Checkout (Demo)
          </button>
        </div>
      </aside>
    </>
  );
}
