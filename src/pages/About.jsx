import React from "react";
import { BadgeCheck, Leaf, Users } from "lucide-react";

export default function About() {
  return (
    <div className="page fade-in">
      <section className="card glass">
        <div className="about-top">
          <div>
            <h1>About LushCart</h1>
            <p className="muted">
              This project is designed for your React assignment: clean
              component structure, routing, global state with Context, and forms
              with react-hook-form.
            </p>

            <div className="stats">
              <div className="stat">
                <b>100+</b>
                <span className="muted small">Happy Customers</span>
              </div>
              <div className="stat">
                <b>4.8★</b>
                <span className="muted small">Average Rating</span>
              </div>
              <div className="stat">
                <b>24/7</b>
                <span className="muted small">Support</span>
              </div>
            </div>
          </div>

          <div className="about-img">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=80"
              alt="Store"
            />
          </div>
        </div>

        <div className="grid3">
          <div className="mini card">
            <BadgeCheck size={22} />
            <h3>Quality</h3>
            <p className="muted small">Modern UI, clean code.</p>
          </div>
          <div className="mini card">
            <Leaf size={22} />
            <h3>Minimal</h3>
            <p className="muted small">Simple, fast, responsive.</p>
          </div>
          <div className="mini card">
            <Users size={22} />
            <h3>User First</h3>
            <p className="muted small">Smooth UX + animations.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
