import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { userService } from "@/lib/services/user.service";
import { UpdateNameSchema } from "@/lib/validations/auth";
import { ok, fail } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req });
    if (!token?.email) {
      return fail("Not authenticated", 401);
    }

    const body: unknown = await req.json();
    const parsed = UpdateNameSchema.safeParse(body);
    if (!parsed.success) {
      return fail(parsed.error.errors[0]?.message ?? "Invalid input", 400);
    }

    const normalizedEmail = token.email.toLowerCase().trim();
    await userService.updateNameByEmail(normalizedEmail, parsed.data.name);

    return ok(undefined, "Name updated successfully");
  } catch (err) {
    console.error("[POST /api/user/update-name]", err);
    return fail("Internal server error", 500);
  }
}
