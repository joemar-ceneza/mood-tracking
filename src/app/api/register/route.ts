import type { NextRequest } from "next/server";
import { userService } from "@/lib/services/user.service";
import { RegisterSchema } from "@/lib/validations/auth";
import { ok, fail } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json();
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      return fail(parsed.error.errors[0]?.message ?? "Invalid input", 400);
    }

    const { email, password } = parsed.data;

    const existingUser = await userService.findByEmail(email);
    if (existingUser) {
      return fail("An account with this email already exists", 409);
    }

    const user = await userService.create({ email, password });
    return ok(user, "User created successfully", 201);
  } catch (err) {
    console.error("[POST /api/register]", err);
    return fail("Internal server error", 500);
  }
}
