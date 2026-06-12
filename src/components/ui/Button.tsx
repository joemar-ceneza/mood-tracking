import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "danger";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-[#6C8CFF] to-[#4D6BFB] text-white shadow-[0_10px_24px_-8px_rgba(77,107,251,0.6)] hover:opacity-95",
  danger: "bg-[#F2545B] text-white hover:bg-[#E04249]",
};

export default function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-xl px-4 py-2.5 font-semibold transition hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${variantClasses[variant]} ${className}`}
      {...props}>
      {children}
    </button>
  );
}
