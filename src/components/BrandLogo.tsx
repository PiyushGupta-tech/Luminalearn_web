import { Link } from "react-router-dom";
import "./BrandLogo.css";

type Props = {
  variant?: "light" | "dark";
  size?: "sm" | "md";
};

export function BrandLogo({ variant = "light", size = "md" }: Props) {
  return (
    <Link to="/" className={`brand-logo brand-logo--${variant} brand-logo--${size}`}>
      <span className="brand-logo__text">
        <strong>
          Lumina<span>Learn</span>
        </strong>
        <small>ACADEMY</small>
      </span>
    </Link>
  );
}
