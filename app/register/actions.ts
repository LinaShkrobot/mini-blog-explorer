"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import setCookieParser from "set-cookie-parser";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function registerAction(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const errMsg = data.error ?? "Registration failed";
    redirect(`/register?error=${encodeURIComponent(errMsg)}`);
  }

  const setCookieHeaders = res.headers.getSetCookie();
  const parsed = setCookieParser.parse(setCookieHeaders);

  const jar = await cookies();
  for (const cookie of parsed) {
    jar.set({
      name: cookie.name,
      value: cookie.value,
      httpOnly: cookie.httpOnly,
      secure: cookie.secure,
      sameSite: (cookie.sameSite?.toLowerCase() ?? "lax") as
        | "lax"
        | "strict"
        | "none",
      maxAge: cookie.maxAge,
      path: cookie.path ?? "/",
    });
  }

  redirect("/");
}
