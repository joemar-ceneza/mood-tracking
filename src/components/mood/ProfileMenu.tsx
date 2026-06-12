"use client";

import { useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";

interface ProfileMenuProps {
  initial: string;
  name: string;
  email: string;
}

export default function ProfileMenu({ initial, name, email }: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open profile menu"
        aria-expanded={isOpen}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#6C8CFF] to-[#4D6BFB] text-sm font-semibold text-white shadow-md ring-2 ring-white transition hover:cursor-pointer hover:scale-105">
        {initial}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} aria-hidden="true" />
          <div className="absolute right-0 top-12 z-20 w-56 rounded-2xl bg-white p-4 shadow-[0_16px_40px_-12px_rgba(45,42,69,0.35)]">
            <p className="truncate text-sm font-bold text-[#2D2A45]">{name}</p>
            <p className="truncate text-xs text-[#9B97B8]">{email}</p>
            <nav className="mt-3 space-y-1 border-t border-[#F1EFFA] pt-3">
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-2 py-1.5 text-sm font-medium text-[#2D2A45] transition hover:bg-[#F1EFFA]">
                Dashboard
              </Link>
              <Link
                href="/history"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-2 py-1.5 text-sm font-medium text-[#2D2A45] transition hover:bg-[#F1EFFA]">
                History
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="mt-3 w-full rounded-xl bg-[#FDECEC] py-2.5 text-sm font-semibold text-[#F2545B] transition hover:cursor-pointer hover:bg-[#FBDADC]">
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}
