"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Inbox, LayoutDashboard, LogOut, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";
import { useAuth } from "@/context/AuthContext";

export const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: Inbox },
];

/** Dashboard covers /admin and job editing; Applications its own pages. */
export function isActiveAdminLink(href: string, pathname: string) {
  return href === "/admin" ? pathname === "/admin" || pathname.startsWith("/admin/edit") : pathname.startsWith(href);
}

const links = [
  ...adminLinks,
  { href: "/admin?new=1", label: "Post a job", icon: Plus },
  { href: "/jobs", label: "View live site", icon: Globe },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <aside className="hidden lg:block" aria-label="Admin">
      <div className="sticky top-[96px] flex flex-col gap-6 rounded-2xl border border-border bg-card p-3">
        <p className="px-3 pt-2 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Admin</p>
        <nav>
          <ul className="flex flex-col gap-0.5">
            {links.map(({ href, label, icon: Icon }) => {
              const active = isActiveAdminLink(href, pathname);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-forest-700/60 hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {user && (
          <div className="flex items-center gap-3 border-t border-border px-2 pt-4 pb-1">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-700 font-heading text-sm font-bold text-primary">
              {initials(user.name)}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-semibold">{user.name}</span>
              <span className="text-xs text-muted-foreground">Administrator</span>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push("/");
              }}
              aria-label="Log out"
              className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-forest-700 hover:text-coral"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
