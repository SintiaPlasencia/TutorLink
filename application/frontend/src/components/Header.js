"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "./ui/button";
import SearchBar from "./SearchBar";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, logout, isAuthenticated, loading } = useAuth();

  const handleSearch = (query, category) => {
    const params = new URLSearchParams();
    if (query && query.trim()) {
      params.append("query", query.trim());
    }
    if (category && category !== "all") {
      params.append("category", category);
    }

    const queryString = params.toString();
    router.push(`/home${queryString ? `?${queryString}` : ""}`);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/tutorlink-logo.png"
              alt="SFSU Tutoring"
              width={150}
              height={40}
              priority
              className="h-8 w-auto"
            />
          </Link>

          {/* Amazon-style Search Bar - Desktop */}
          <div className="hidden md:block flex-1 max-w-3xl">
            <SearchBar
              onSearch={handleSearch}
              initialQuery={searchParams.get("query") || ""}
              initialCategory={searchParams.get("category") || "all"}
            />
          </div>

          {/* Navigation and Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <nav className="hidden lg:flex lg:gap-6">
              <Link
                href="/home"
                className={`text-sm font-medium transition-colors hover:text-foreground whitespace-nowrap ${
                  pathname === "/home"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                Find Tutors
              </Link>
              {isAuthenticated && (
                <Link
                  href="/dashboard"
                  className={`text-sm font-medium transition-colors hover:text-foreground whitespace-nowrap ${
                    pathname === "/dashboard"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  Dashboard
                </Link>
              )}
              <Link
                href="/about-team"
                className={`text-sm font-medium transition-colors hover:text-foreground whitespace-nowrap ${
                  pathname === "/about-team"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                About Team
              </Link>
            </nav>

            {/* Auth Buttons */}
            <div className="flex items-center gap-2">
              {loading ? (
                <div className="h-9 w-20 animate-pulse bg-muted rounded" />
              ) : isAuthenticated ? (
                <>
                  <span className="hidden sm:inline text-sm text-muted-foreground">
                    Hi, {user?.name_first}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="hidden sm:flex"
                  >
                    Log out
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="sm:hidden"
                  >
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hidden sm:flex"
                    >
                      Log in
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm">Sign up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden">
          <SearchBar
            onSearch={handleSearch}
            initialQuery={searchParams.get("query") || ""}
            initialCategory={searchParams.get("category") || "all"}
          />
        </div>

        {/* Mobile Navigation */}
        <nav className="flex gap-4 pb-3 lg:hidden">
          <Link
            href="/home"
            className={`text-sm font-medium transition-colors hover:text-foreground ${
              pathname === "/home" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Find Tutors
          </Link>
          {isAuthenticated && (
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
          )}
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
