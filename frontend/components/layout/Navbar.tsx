"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Briefcase, ChevronDown, LayoutDashboard, LogOut, Menu, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/shared/Logo";
import { Container } from "@/components/shared/Container";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";

type NavLink = { href: string; label: string; match: (path: string) => boolean };

const publicLinks: NavLink[] = [
  {
    href: "/jobs",
    label: "Find jobs",
    match: (p) => p === "/jobs" || (p.startsWith("/jobs/") && !p.startsWith("/jobs/featured") && !p.startsWith("/jobs/latest")),
  },
  { href: "/jobs/featured", label: "Featured", match: (p) => p.startsWith("/jobs/featured") },
  { href: "/jobs/latest", label: "Latest", match: (p) => p.startsWith("/jobs/latest") },
];

const adminLink: NavLink = { href: "/admin", label: "Dashboard", match: (p) => p.startsWith("/admin") };

export const NAVBAR_HEIGHT = 72;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAdmin, loading, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = isAdmin ? [...publicLinks, adminLink] : publicLinks;

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    router.push("/");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/85 backdrop-blur-xl" : "border-transparent bg-background",
      )}
      style={{ height: NAVBAR_HEIGHT }}
    >
      <Container className="flex h-full items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavItem key={link.href} link={link} active={link.match(pathname)} />
            ))}
          </nav>
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          {loading ? (
            <Skeleton className="h-10 w-40 rounded-full" />
          ) : user ? (
            <>
              {isAdmin && (
                <Link href="/admin?new=1" className={pillPrimary}>
                  <Plus className="size-4" aria-hidden />
                  Post a job
                </Link>
              )}
              <UserMenu name={user.name} role={user.role} isAdmin={isAdmin} onLogout={handleLogout} />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-11 items-center rounded-full px-4 text-[15px] font-semibold text-foreground transition-colors hover:text-primary"
              >
                Log in
              </Link>
              <Link href="/register" className={pillPrimary}>
                Sign up free
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu */}
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[86%] gap-0 border-border bg-background p-0 sm:max-w-sm">
            <SheetHeader className="border-b border-border p-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <Logo />
            </SheetHeader>

            {user && (
              <div className="flex items-center gap-3 border-b border-border p-5">
                <UserAvatar name={user.name} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="text-sm capitalize text-muted-foreground">{user.role}</p>
                </div>
              </div>
            )}

            <nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={link.match(pathname) ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center rounded-xl px-4 text-base font-medium transition-colors",
                    link.match(pathname) ? "bg-primary/12 text-primary" : "text-foreground hover:bg-surface",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-border p-5">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-border font-semibold text-foreground transition-colors hover:border-destructive hover:text-destructive"
                >
                  <LogOut className="size-4" aria-hidden />
                  Log out
                </button>
              ) : (
                <>
                  <Link href="/register" onClick={() => setMenuOpen(false)} className={cn(pillPrimary, "h-12 justify-center")}>
                    Sign up free
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="flex h-12 items-center justify-center rounded-full border border-border font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}

const pillPrimary =
  "inline-flex h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function NavItem({ link, active }: { link: NavLink; active: boolean }) {
  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {link.label}
      {active && <span className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-primary" aria-hidden />}
    </Link>
  );
}

function UserAvatar({ name, className }: { name: string; className?: string }) {
  return (
    <Avatar className={cn("size-9", className)}>
      <AvatarFallback className="bg-forest-700 font-heading text-sm font-bold text-primary">{initials(name)}</AvatarFallback>
    </Avatar>
  );
}

function UserMenu({
  name,
  role,
  isAdmin,
  onLogout,
}: {
  name: string;
  role: string;
  isAdmin: boolean;
  onLogout: () => void;
}) {
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex h-11 items-center gap-2 rounded-full border border-border py-1 pr-3 pl-1 transition-colors hover:border-primary/50 data-popup-open:border-primary/50"
        aria-label="Account menu"
      >
        <UserAvatar name={name} />
        <span className="max-w-28 truncate text-sm font-semibold">{name.split(" ")[0]}</span>
        <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-56 p-1.5">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-2">
            <span className="block truncate text-sm font-semibold text-foreground">{name}</span>
            <span className="block text-xs capitalize text-muted-foreground">{role}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {isAdmin && (
          <DropdownMenuItem className="h-10 px-2" onClick={() => router.push("/admin")}>
            <LayoutDashboard aria-hidden />
            Dashboard
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className="h-10 px-2" onClick={() => router.push("/jobs")}>
          <Briefcase aria-hidden />
          Browse jobs
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" className="h-10 px-2" onClick={onLogout}>
          <LogOut aria-hidden />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
