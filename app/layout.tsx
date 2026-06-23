import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getUser } from "./lib/user";
import { UserProvider } from "./providers/UserProvider";
import { UserBadge } from "./components/UserBadge";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Blog Explorer",
  description: "Навчальний проєкт: Tailwind, SWR, SSG/SSR/ISR/CSR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const userPromise = getUser();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <UserProvider userPromise={userPromise}>
          <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
            <a href="/" className="font-bold text-slate-800">
              Mini Blog Explorer
            </a>
            <UserBadge />
          </header>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
