import { useState } from "react";

export default function PasswordInput({ value, onChange, error }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mb-2 text-start">
      <label htmlFor="password" className="field-label">
        Password
      </label>
      <div className="input-icon-group">
        <span className="input-icon">
          <i className="bi bi-lock-fill" />
        </span>
        <input
          id="password"
          type={visible ? "text" : "password"}
          className={`form-control custom-input ${error ? "is-invalid" : ""}`}
          placeholder="Enter your password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="current-password"
        />
        <button
          type="button"
          className="input-icon-btn"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          tabIndex={-1}
        >
          <i className={`bi ${visible ? "bi-eye-slash-fill" : "bi-eye-fill"}`} />
        </button>
      </div>
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}
