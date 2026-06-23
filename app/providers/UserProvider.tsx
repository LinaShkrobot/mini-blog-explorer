"use client";

import { createContext, use, type ReactNode } from "react";
import type { User } from "../lib/user";

const UserContext = createContext<Promise<User | null> | null>(null);

type Props = {
  userPromise: Promise<User | null>;
  children: ReactNode;
};

export function UserProvider({ userPromise, children }: Props) {
  return (
    <UserContext.Provider value={userPromise}>{children}</UserContext.Provider>
  );
}

export function useUser(): User | null {
  const promise = use(UserContext);
  if (promise === null) {
    throw new Error("useUser must be used inside <UserProvider>");
  }
  return use(promise);
}
