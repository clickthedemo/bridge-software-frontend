"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { NotificationBell } from "@/components/M4Notifications";
import { showPublicSettings } from "@/lib/m4/navigation";
import { canCreatePromotion, getPhase3Client } from "@/lib/phase3";

const links = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/community", label: "Community News", match: (p: string) => p.startsWith("/community") },
  { href: "/announcements", label: "Announcements", match: (p: string) => p.startsWith("/announcements") },
  { href: "/my-profile", label: "My Profile", match: (p: string) => p.startsWith("/my-profile") },
  { href: "/explore", label: "Explore", match: (p: string) => p.startsWith("/explore") || p.startsWith("/directory") },
  { href: "/verified", label: "Verified", match: (p: string) => p.startsWith("/verified") },
] as const;

export function NavMenu() {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [canCreate, setCanCreate] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { status, isAdmin, logout } = useAuth();

  useEffect(() => {
    if (status !== "authenticated") {
      const reset = window.setTimeout(() => setCanCreate(false), 0);
      return () => window.clearTimeout(reset);
    }
    let cancelled = false;
    void getPhase3Client().getSession()
      .then((claims) => {
        if (!cancelled) setCanCreate(canCreatePromotion(claims));
      })
      .catch(() => {
        if (!cancelled) setCanCreate(false);
      });
    return () => { cancelled = true; };
  }, [status]);

  async function signOut() {
    setSigningOut(true); setSignOutError("");
    try {
      await logout();
      setOpen(false);
      router.replace("/login");
    } catch {
      setSignOutError("Sign out could not be confirmed. Please try again.");
    } finally { setSigningOut(false); }
  }

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        aria-controls="site-nav"
        aria-expanded={open}
        className="nav-toggle"
        onClick={() => setOpen((value) => !value)}
        ref={toggleRef}
        type="button"
      >
        <span aria-hidden="true">{open ? "✕" : "☰"}</span> Menu
      </button>
      <nav aria-label="Main navigation" data-open={open || undefined} id="site-nav" onClick={(event) => { if ((event.target as Element).closest("a")) setOpen(false); }}>
        {links.map((link) => (
          <Link
            aria-current={link.match(pathname) ? "page" : undefined}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        ))}
        {status === "authenticated" && canCreate && (
          <Link aria-current={pathname.startsWith("/create") ? "page" : undefined} href="/create">Create</Link>
        )}
        {status === "unauthenticated" && <Link aria-current={pathname === "/login" || pathname.startsWith("/auth/") ? "page" : undefined} href="/login">Sign in</Link>}
        {status === "authenticated" && <NotificationBell />}
        {showPublicSettings(status, isAdmin) && <Link aria-current={pathname.startsWith("/saved") ? "page" : undefined} href="/saved">Saved</Link>}
        {showPublicSettings(status, isAdmin) && <Link aria-current={pathname.startsWith("/settings") ? "page" : undefined} href="/settings">Settings</Link>}
        {status === "authenticated" && <Link aria-current={pathname.startsWith("/requests") ? "page" : undefined} href="/requests">Requests</Link>}
        {status === "authenticated" && isAdmin && <Link aria-current={pathname.startsWith("/admin") ? "page" : undefined} href="/admin/dashboard">Admin dashboard</Link>}
        {status === "authenticated" && <button className="nav-sign-out" disabled={signingOut} onClick={() => void signOut()} type="button">{signingOut ? "Signing out…" : "Sign out"}</button>}
        {signOutError && <p role="alert">{signOutError}</p>}
      </nav>
    </>
  );
}
