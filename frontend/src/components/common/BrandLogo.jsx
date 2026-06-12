import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import logo from "../../assets/logo.png";

function BrandLogo({
  to = "/",
  showText = true,
  subtitle = "Team BugZero",
  size = "md",
  className = "",
  onClick,
}) {
  const sizes = {
    sm: {
      image: "h-9 w-9 rounded-xl",
      title: "text-xl",
      subtitle: "text-[9px]",
    },
    md: {
      image: "h-11 w-11 rounded-2xl",
      title: "text-2xl",
      subtitle: "text-[10px]",
    },
    lg: {
      image: "h-14 w-14 rounded-2xl",
      title: "text-3xl",
      subtitle: "text-[11px]",
    },
  };

  const current = sizes[size] || sizes.md;

  const content = (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`flex w-fit items-center gap-3 ${className}`}
    >
      <img
        src={logo}
        alt="Nexora"
        className={`${current.image} shrink-0 object-contain`}
      />

      {showText && (
        <div className="leading-none">
          <p
            className={`font-display ${current.title} font-black tracking-[-0.06em] text-[var(--text-primary)]`}
          >
            Nexora
          </p>

          {subtitle && (
            <p
              className={`mt-1 font-black uppercase tracking-[0.22em] text-[var(--text-secondary)] ${current.subtitle}`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );

  if (!to) return content;

  return <Link to={to}>{content}</Link>;
}

export default BrandLogo;
