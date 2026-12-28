const variants = {
  default: "border-border bg-transparent text-foreground",
  primary: "border-primary/20 bg-primary/10 text-primary",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  muted: "border-transparent bg-muted text-muted-foreground",
  outline: "border-border bg-transparent text-muted-foreground",
};

const sizes = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-sm",
};

export default function TextPill({
  children,
  variant = "default",
  size = "md",
  icon: Icon,
  iconPosition = "left",
  dot = false,
  className = "",
  ...props
}) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap",
        variants[variant] || variants.default,
        sizes[size] || sizes.md,
        className,
      ].join(" ")}
      {...props}
    >
      {dot && (
        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      )}

      {Icon && iconPosition === "left" && <Icon size={14} aria-hidden="true" />}

      {children}

      {Icon && iconPosition === "right" && (
        <Icon size={14} aria-hidden="true" />
      )}
    </span>
  );
}
