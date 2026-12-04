import { useState } from "react";
import { profile } from "../data/portfolio.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = "Enter an email address, such as name@example.com.";
  }
  if (message.trim().length < 10) {
    errors.message = "Write at least 10 characters.";
  }
  return errors;
}

function Field({ id, label, multiline = false, type = "text", autoComplete, value, error, onChange }) {
  const errorId = `${id}-error`;
  const sharedProps = {
    id,
    name: id,
    value,
    onChange,
    autoComplete,
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...sharedProps} rows={6} />
      ) : (
        <input type={type} {...sharedProps} />
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("Fix the highlighted fields to continue.");
      return;
    }

    // No server is needed: the message is handed to the visitor's email app.
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\nReply to: ${values.email.trim()}`
    );
    setStatus("Your email app should open with the message ready to send.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container section-grid">
        <header className="section-head">
          <h2 id="contact-title">Contact</h2>
        </header>
        <div className="section-body">
          <p>Tell me about a project, a role, or a question. I reply to every message.</p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <Field
              id="name"
              label="Name"
              autoComplete="name"
              value={values.name}
              error={errors.name}
              onChange={handleChange}
            />
            <Field
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              value={values.email}
              error={errors.email}
              onChange={handleChange}
            />
            <Field
              id="message"
              label="Message"
              multiline
              value={values.message}
              error={errors.message}
              onChange={handleChange}
            />
            <div>
              <button type="submit" className="button">
                Send message
              </button>
            </div>
            <p className="form-status" role="status">
              {status}
            </p>
          </form>

          <div className="contact-direct">
            <p>
              Prefer email directly?{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <ul className="social-links">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
