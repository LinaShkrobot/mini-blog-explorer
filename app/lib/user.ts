import { cookies } from "next/headers";
import { cache } from "react";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: string;
};

export const getUser = cache(async (): Promise<User | null> => {
  const cookieHeader = (await cookies()).toString();
  if (!cookieHeader) return null;

  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Cookie: cookieHeader },
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = await res.json();
  return data.user as User;
});
