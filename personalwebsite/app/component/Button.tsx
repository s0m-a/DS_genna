import React from "react";

type ButtonVariant = "glow" | "plain";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function Button({
  variant = "plain",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-3 px-6 py-3.5 rounded-full font-medium transition-all";

  const variants = {
    glow: "group border border-primary text-primary hover:bg-primary hover:text-primary-foreground glow-green",
    plain:
      "border border-border text-foreground/80 hover:text-foreground hover:border-foreground/40",
  };

  const glowIcon =
    variant === "glow" ? (
      <span className="transition-transform group-hover:translate-x-1">
        {icon ?? "→"}
      </span>
    ) : (
      icon && <span className="text-primary">{icon}</span>
    );

  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {glowIcon}
    </a>
  );
}
