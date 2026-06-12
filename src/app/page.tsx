"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Logo from "@/components/ui/Logo";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();
  const { login, register, isLoading, error, setError } = useAuth();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const succeeded = isLogin ? await login(email, password) : await register(email, password);
    if (succeeded) {
      router.push("/dashboard");
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError(null);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#ECE9F8] px-5 font-[family-name:var(--font-geist-sans)]">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-[0_10px_30px_-12px_rgba(77,107,251,0.25)]">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h2 className="mb-6 text-center text-2xl font-bold text-[#2D2A45]">
          {isLogin ? "Log in" : "Sign up"}
        </h2>
        {error && <p className="mb-4 text-center text-sm text-[#F2545B]">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />
          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
          {!isLogin && (
            <Input
              id="confirm-password"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm your password"
              required
            />
          )}
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (isLogin ? "Logging in..." : "Registering...") : isLogin ? "Log In" : "Sign Up"}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-sm text-[#6B678A]">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button
            type="button"
            onClick={toggleMode}
            className="text-sm font-semibold text-[#4D6BFB] hover:cursor-pointer hover:underline">
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </main>
  );
}
