import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is this a real ecommerce?",
    a: "It’s a demo ecommerce UI for assignment. Cart works, checkout is demo.",
  },
  {
    q: "Which hooks are used?",
    a: "useState, useEffect, useContext (custom hook), useReducer, and react-hook-form.",
  },
  {
    q: "Where is state managed?",
    a: "Theme + Cart + Messages are in Context using useReducer (global state).",
  },
  {
    q: "Can I add API fetching too?",
    a: "Yes, we can add a ‘Products from API’ section if you want more marks.",
  },
];

export default function FAQs() {
  const [open, setOpen] = useState(0);

  return (
    <div className="page fade-in">
      <section className="card glass">
        <h1>FAQs</h1>
        <p className="muted">Tap a question to expand.</p>

        <div className="faq">
          {faqs.map((item, i) => {
            const isOpen = i === open;
            return (
              <div className="faq-item" key={item.q}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  type="button"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`chev ${isOpen ? "rot" : ""}`}
                  />
                </button>
                <div className={`faq-a ${isOpen ? "show" : ""}`}>
                  <div className="muted">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
