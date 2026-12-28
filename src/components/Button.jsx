const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",

  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",

  outline:
    "border border-border bg-transparent text-foreground hover:bg-accent",

  ghost: "text-foreground hover:bg-accent",

  subtle: "bg-muted text-muted-foreground hover:bg-muted/70",
};

const sizes = {
  sm: "h-9 px-4 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
  xl: "h-14 px-7 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className = "",
  href,
  disabled = false,
  type = "button",
  ...props
}) {
  const Component = href ? "a" : "button";

  const isDisabled = disabled;

  const classes = [
    baseStyles,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    className,
  ].join(" ");

  return (
    <Component
      className={classes}
      {...(href
        ? {
            href: isDisabled ? undefined : href,
            "aria-disabled": isDisabled,
            tabIndex: isDisabled ? -1 : undefined,
          }
        : {
            type,
            disabled: isDisabled,
          })}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon size={16} aria-hidden="true" />}

      {children}

      {Icon && iconPosition === "right" && (
        <Icon size={16} aria-hidden="true" />
      )}
    </Component>
  );
}
