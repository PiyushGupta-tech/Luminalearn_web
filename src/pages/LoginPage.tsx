import { ArrowLeft } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { useAuth } from "../context/AuthContext";
import "./LoginPage.css";

export function LoginPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<"login" | "signup">(
    params.get("mode") === "signup" ? "signup" : "login",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = mode === "login" ? login(email, password) : signup(name, email, password);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate("/dashboard");
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-card__top">
          <BrandLogo variant="light" size="sm" />
          <button type="button" className="btn btn--outline auth-back" onClick={() => navigate(-1)}>
            <ArrowLeft size={15} /> Back
          </button>
        </div>

        <h1>{mode === "login" ? "Sign in to your portal" : "Create your learner account"}</h1>
        <p className="auth-card__sub">
          {mode === "login"
            ? "Access your enrolled courses, certificates, and saved programs."
            : "Start learning with 112+ career-focused programs at LuminaLearn Academy."}
        </p>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            className={mode === "login" ? "is-active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            className={mode === "signup" ? "is-active" : ""}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Register
          </button>
        </div>

        <form onSubmit={onSubmit} className="auth-form">
          {mode === "signup" && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ananya Deshmukh"
                autoComplete="name"
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              autoComplete="email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
          </label>

          {error && <p className="place__error">{error}</p>}

          <button type="submit" className="btn btn--primary auth-submit">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </main>
  );
}
