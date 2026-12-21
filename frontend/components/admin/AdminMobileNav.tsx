"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { adminLinks, isActiveAdminLink } from "@/components/admin/AdminSidebar";

/** The sidebar's page links as tabs, for screens without the sidebar. */
export function AdminMobileNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="mb-6 lg:hidden">
      <ul className="flex gap-1 rounded-full border border-border bg-card p-1">
        {adminLinks.map(({ href, label, icon: Icon }) => {
          const active = isActiveAdminLink(href, pathname);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors",
                  active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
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
  );
}
