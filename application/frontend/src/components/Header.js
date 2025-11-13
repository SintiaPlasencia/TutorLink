"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center gap-6 md:gap-8">
            <Link href="/home" className="flex items-center gap-2">
              <span className="text-lg font-bold text-foreground sm:text-xl">
                SFSU Tutoring
              </span>
            </Link>
            <nav className="hidden md:flex md:gap-6">
              <Link
                href="/home"
                className={`text-sm font-medium transition-colors hover:text-foreground ${
                  pathname === "/home"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Find Tutors
              </Link>
              <Link
                href="/dashboard"
                className={`text-sm font-medium transition-colors hover:text-foreground ${
                  pathname === "/dashboard"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/about-team"
                className={`text-sm font-medium transition-colors hover:text-foreground ${
                  pathname === "/about-team"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                About Team
              </Link>
            </nav>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign up</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex gap-4 pb-3 md:hidden">
          <Link
            href="/home"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname === "/home" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Find Tutors
          </Link>
          <Link
            href="/dashboard"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname === "/dashboard"
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/about-team"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname === "/about-team"
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            About Team
          </Link>
        </nav>
      </div>
    </header>
  );
}
