import { Link, useLocation } from "react-router-dom";
import "./BrandLogo.css";

type Props = {
  variant?: "light" | "dark";
  size?: "sm" | "md";
};

export function BrandLogo({ variant = "light", size = "md" }: Props) {
  const { pathname } = useLocation();

  const handleClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      className={`brand-logo brand-logo--${variant} brand-logo--${size}`}
    >
      <span className="brand-logo__text">
        <strong>
          Lumina<span>Learn</span>
        </strong>
        <small>ACADEMY</small>
      </span>
    </Link>
  );
}
