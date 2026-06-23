"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function logoutAction() {
  const cookieHeader = (await cookies()).toString();

  await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    headers: { Cookie: cookieHeader },
  }).catch(() => {});

  const jar = await cookies();
  jar.delete("access_token");
  jar.delete("refresh_token");

  redirect("/");
}
