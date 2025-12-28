"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const authed = !!getToken();

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  const item = (href: string, label: string) => (
    <Link
      href={href}
      className={[
        "rounded-lg px-3 py-2 text-sm",
        pathname === href ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100",
      ].join(" ")}
    >
      {label}
    </Link>
  );

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img src="/microgrant-logo.svg" alt="MicroGrant" className="h-7 w-7" />
          <span className="font-semibold">MicroGrant</span>
        </Link>

        <nav className="flex items-center gap-1">
          {item("/submit", "Submit")}
          {item("/dashboard", "Dashboard")}
          {!authed ? (
            item("/login", "Login")
          ) : (
            <button
              onClick={logout}
              className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
