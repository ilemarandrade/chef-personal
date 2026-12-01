import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-12 max-w-full items-center justify-center gap-2 border-3 px-5 py-2.5 " +
  "text-center font-sans text-body font-bold leading-[1.15] tracking-[0.01em] whitespace-normal no-underline focus-ring " +
  "disabled:disabled-control aria-disabled:disabled-control";

const variants: Record<ButtonVariant, string> = {
  primary: "border-line bg-primary text-on-primary shadow-hard-sm press",
  secondary:
    "border-line bg-surface text-ink shadow-hard-sm press hover:bg-surface-alt",
  ghost:
    "border-transparent bg-transparent text-current underline decoration-2 underline-offset-4 " +
    "hover:border-line hover:bg-highlight hover:text-ink active:bg-primary active:text-on-primary " +
    "disabled:border-transparent disabled:bg-transparent disabled:line-through",
};

export const buttonClass = (variant: ButtonVariant = "primary", extra = "") =>
  `${base} ${variants[variant]} ${extra}`;

export default function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props} />
  );
}
