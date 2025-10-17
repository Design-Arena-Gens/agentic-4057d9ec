"use client";

import { useState } from "react";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="page">
      <div className="ambient-glow" aria-hidden="true" />
      <section className="login-panel" aria-labelledby="login-title">
        <header className="panel-header">
          <h1 id="login-title">Atrium Access</h1>
          <p className="subtitle">
            Enter the grand hall — where modern security embraces classical elegance.
          </p>
        </header>

        <form className="form" aria-describedby="form-description">
          <p id="form-description" className="visually-hidden">
            Login form featuring recessed input fields adorned with a Greek key motif and illuminated from the top left.
          </p>

          <label className="field" htmlFor="email">
            <span className="field-label">Email address</span>
            <span className="field-shell">
              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
              <span className="field-pattern" aria-hidden="true" />
            </span>
          </label>

          <label className="field" htmlFor="password">
            <span className="field-label">Password</span>
            <span className="field-shell">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your credentials"
                autoComplete="current-password"
                required
              />
              <span className="field-pattern" aria-hidden="true" />
              <button
                type="button"
                className="toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <div className="actions">
            <button type="submit" className="cta">
              <span className="cta-text">Enter Atrium</span>
              <span className="cta-ornament" aria-hidden="true" />
            </button>
            <button type="button" className="secondary">
              <span className="secondary-text">Forgot credentials</span>
              <span className="secondary-ornament" aria-hidden="true" />
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
