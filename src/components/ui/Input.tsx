import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

export default function Input({ id, label, ...props }: InputProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#2D2A45]" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="mt-2 w-full rounded-xl border border-[#E4E0F5] bg-[#FBFAFE] px-4 py-2.5 text-[#2D2A45] placeholder-[#9B97B8] focus:outline-none focus:ring-2 focus:ring-[#4D6BFB]"
        {...props}
      />
    </div>
  );
}
