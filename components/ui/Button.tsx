"use client";

import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-1 whitespace-nowrap rounded-full font-sans font-semibold tracking-[0.01em] transition-[background-color,color,box-shadow,transform] duration-fast ease disabled:cursor-not-allowed disabled:opacity-60";
const variants: Record<Variant, string> = {
  // the ONE filled, terracotta thing on every screen
  primary: "bg-accent text-accent-on shadow-2 hover:bg-accent-hover hover:shadow-3 active:translate-y-px active:shadow-1",
  // quiet outline: same height as primary, no fill
  secondary: "text-ink shadow-[inset_0_0_0_1px_var(--c-line)] hover:shadow-[inset_0_0_0_1px_var(--c-text)]",
  ghost: "text-ink underline decoration-line underline-offset-[6px] hover:decoration-current",
};
const sizes: Record<Size, string> = {
  md: "min-h-tap px-3 text-sm",
  lg: "min-h-[56px] px-4 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="transition-transform duration-fast ease group-hover/btn:translate-x-0.5">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; arrow?: boolean; children: ReactNode };
export const Button = forwardRef<HTMLButtonElement, BtnProps>(function Button(
  { variant = "primary", size = "md", arrow, className = "", children, type = "button", ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
});

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size; arrow?: boolean; children: ReactNode };
export function ButtonLink({ variant = "primary", size = "md", arrow, className = "", children, ...rest }: LinkProps) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}
