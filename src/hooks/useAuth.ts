"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import type { ApiResponse, PublicUser } from "@/types";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    setError(null);
    setIsLoading(true);

    const result = await signIn("credentials", {
      email: email.toLowerCase().trim(),
      password,
      redirect: false,
    });

    setIsLoading(false);

    if (!result?.ok) {
      setError("Invalid email or password");
      return false;
    }
    return true;
  };

  const register = async (email: string, password: string): Promise<boolean> => {
    setError(null);
    setIsLoading(true);

    try {
      const normalizedEmail = email.toLowerCase().trim();
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });
      const result: ApiResponse<PublicUser> = await response.json();

      if (!response.ok) {
        setError(result.message || "Something went wrong");
        return false;
      }

      const loginResult = await signIn("credentials", {
        email: normalizedEmail,
        password,
        redirect: false,
      });

      if (!loginResult?.ok) {
        setError("Login failed after registration");
        return false;
      }
      return true;
    } catch {
      setError("Something went wrong");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { login, register, isLoading, error, setError };
};
