"use client";

import { useUser } from "../providers/UserProvider";
import { logoutAction } from "../lib/auth-actions";

export function UserBadge() {
  const user = useUser();

  if (!user) {
    return (
      <div className="flex items-center gap-3 text-sm">
        <a href="/login" className="text-blue-600 font-medium hover:underline">
          Увійти
        </a>
        <a
          href="/register"
          className="rounded-lg bg-blue-600 text-white font-medium px-3 py-1.5 hover:bg-blue-700 transition-colors"
        >
          Реєстрація
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-slate-700">
        Привіт, <span className="font-semibold">{user.name}</span>
      </span>
      <form action={logoutAction}>
        <button
          type="submit"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-100 transition-colors"
        >
          Вийти
        </button>
      </form>
    </div>
  );
}
