import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: "light" | "dark" | "color";
  size?: "sm" | "md" | "lg";
}

export function Logo({
  className,
  showTagline = false,
  variant = "dark",
  size = "md",
}: LogoProps) {
  const sizes = {
    sm: { icon: "h-8 w-8", text: "text-lg", tag: "text-[10px]" },
    md: { icon: "h-10 w-10", text: "text-xl", tag: "text-xs" },
    lg: { icon: "h-12 w-12", text: "text-2xl", tag: "text-sm" },
  };

  const textColor =
    variant === "light"
      ? "text-white"
      : variant === "color"
        ? "text-sur-ink"
        : "text-sur-ink";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-xl bg-gradient-to-br from-sur-copper to-sur-copper-dark shadow-lg shadow-sur-copper/25",
          sizes[size].icon
        )}
      >
        <svg
          viewBox="0 0 32 32"
          className="h-[55%] w-[55%] text-white"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 22 Q16 8 28 22"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="14" r="2.5" fill="currentColor" />
        </svg>
      </div>
      <div>
        <div className={cn("font-display font-bold tracking-tight leading-none", sizes[size].text, textColor)}>
          AI<span className="text-sur-copper">Sur</span>
        </div>
        {showTagline && (
          <p
            className={cn(
              "font-medium uppercase tracking-[0.2em] text-sur-muted mt-0.5",
              sizes[size].tag,
              variant === "light" && "text-white/60"
            )}
          >
            Interview Studio
          </p>
        )}
      </div>
    </div>
  );
}
