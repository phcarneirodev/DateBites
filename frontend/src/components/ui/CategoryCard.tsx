import type { ReactNode } from "react";
import { motion } from "framer-motion";

type CategoryVariant =
  | "default"
  | "brand"
  | "accent"
  | "favorite"
  | "wishlist";

interface CategoryCardProps {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  onClick?: () => void;
  featured?: boolean;
  variant?: CategoryVariant;
}

const variantClasses: Record<CategoryVariant, string> = {
  default:
    "border-white/5 bg-[var(--color-surface)] hover:bg-[var(--color-surface-hover)]",
  brand:
    "border-[var(--color-brand)]/20 bg-[linear-gradient(135deg,#8b5e3c,#4d3424)]",
  accent:
    "border-blue-500/20 bg-[linear-gradient(135deg,#1e3a5f,#172033)]",
  favorite:
    "border-red-500/20 bg-[linear-gradient(135deg,#3b171b,#241316)]",
  wishlist:
    "border-white/5 bg-[linear-gradient(135deg,#20242b,#15181e)]",
};

function CategoryCard({
  title,
  subtitle,
  icon,
  onClick,
  featured = false,
  variant = "default",
}: CategoryCardProps) {
  const selectedVariant = featured ? "brand" : variant;

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.012, y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.12, ease: "easeOut" }}
      onClick={onClick}
      className={`
        group relative flex min-h-44 w-full flex-col justify-between
        overflow-hidden rounded-[28px] border p-6 text-left
        shadow-[var(--shadow-card)]
        transition-colors duration-150
        ${variantClasses[selectedVariant]}
      `}
    >
      <div className="relative z-10">
        <div
          className="
            flex h-12 w-12 items-center justify-center
            rounded-2xl border border-white/5
            bg-white/5 text-white
            transition-colors duration-150
            group-hover:bg-white/10
          "
        >
          {icon}
        </div>
      </div>

      <div className="relative z-10 mt-8">
        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 max-w-md text-sm leading-relaxed text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>

      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
    </motion.button>
  );
}

export default CategoryCard;