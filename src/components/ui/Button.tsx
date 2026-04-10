import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-fit-primary text-fit-bg font-semibold shadow-lg shadow-fit-primary/20 hover:bg-fit-primary-hover",
  secondary:
    "bg-fit-accent text-white font-semibold hover:bg-fit-accent-hover",
  outline:
    "border-2 border-fit-border bg-transparent text-fit-muted hover:border-fit-primary hover:text-fit-primary",
  ghost:
    "bg-transparent text-fit-muted hover:bg-fit-surface hover:text-white",
};

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-5 py-2.5 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fit-primary disabled:pointer-events-none disabled:opacity-45 ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
}
