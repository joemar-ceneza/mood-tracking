"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import Logo from "@/components/ui/Logo";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import type { ApiResponse } from "@/types";

export default function CompleteProfilePage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    try {
      const response = await fetch("/api/user/update-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const result: ApiResponse = await response.json();

      if (!response.ok) {
        setError(result.message || "Failed to update name");
        setIsSaving(false);
        return;
      }

      await update();
      // Full reload so the middleware re-reads the refreshed session token
      window.location.href = "/dashboard";
    } catch {
      setError("Something went wrong");
      setIsSaving(false);
    }
  };

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#ECE9F8]">
        <p className="text-[#6B678A]">Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#ECE9F8] px-5 font-[family-name:var(--font-geist-sans)]">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-[0_10px_30px_-12px_rgba(77,107,251,0.25)]">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h1 className="mb-2 text-center text-2xl font-bold text-[#2D2A45]">Complete Your Profile</h1>
        <p className="mb-6 text-center text-sm text-[#6B678A]">What should we call you?</p>
        {error && <p className="mb-4 text-center text-sm text-[#F2545B]">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="name"
            label="Name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            required
          />
          <Button type="submit" disabled={!name.trim() || isSaving} className="w-full">
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </form>
      </div>
    </main>
  );
}
