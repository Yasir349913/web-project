import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin, Send, Trash2 } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export default function Contact() {
  const { state, addMessage, clearMessages } = useApp();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: "", email: "", message: "" },
    mode: "onBlur",
  });

  const total = useMemo(() => state.messages.length, [state.messages]);

  const onSubmit = async (data) => {
    addMessage({
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
    });
    reset();
  };

  return (
    <div className="page fade-in">
      <section className="contact">
        <div className="card glass">
          <h1>Contact Us</h1>
          <p className="muted">
            Beautiful form using <b>react-hook-form</b>. Submissions are saved
            in Context.
          </p>

          <div className="contact-grid">
            <form className="form" onSubmit={handleSubmit(onSubmit)}>
              <label>
                Name
                <input
                  placeholder="Your name"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <span className="err">{errors.name.message}</span>
                )}
              </label>

              <label>
                Email
                <input
                  placeholder="you@email.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Invalid email",
                    },
                  })}
                />
                {errors.email && (
                  <span className="err">{errors.email.message}</span>
                )}
              </label>

              <label>
                Message
                <textarea
                  rows={5}
                  placeholder="Write your message..."
                  {...register("message", {
                    required: "Message is required",
                    minLength: { value: 10, message: "At least 10 characters" },
                  })}
                />
                {errors.message && (
                  <span className="err">{errors.message.message}</span>
                )}
              </label>

              <button
                className="btn full"
                type="submit"
                disabled={isSubmitting}
              >
                Send Message <Send size={18} />
              </button>
            </form>

            <div className="stack">
              <div className="info-card">
                <Mail size={18} /> support@lushcart.demo
              </div>
              <div className="info-card">
                <Phone size={18} /> +92 300 0000000
              </div>
              <div className="info-card">
                <MapPin size={18} /> Karachi, Pakistan
              </div>

              <div className="card soft">
                <div className="row between">
                  <b>Submissions ({total})</b>
                  <button
                    className="btn ghost danger"
                    onClick={clearMessages}
                    type="button"
                  >
                    Clear <Trash2 size={18} />
                  </button>
                </div>

                {state.messages.length === 0 ? (
                  <p className="muted small">No messages yet.</p>
                ) : (
                  <div className="msgs">
                    {state.messages.map((m) => (
                      <div className="msg" key={m.id}>
                        <div className="row between">
                          <b>{m.name}</b>
                          <span className="muted small">
                            {new Date(m.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="muted small">{m.email}</div>
                        <p className="small">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
