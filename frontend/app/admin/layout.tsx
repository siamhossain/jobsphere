import type { Metadata } from "next";
import { Container } from "@/components/shared/Container";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminMobileNav } from "@/components/admin/AdminMobileNav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · JobSphere admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-surface/40 pt-[72px]">
      <Container size="wide" className="grid gap-8 py-8 md:py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <AdminSidebar />
        <div className="min-w-0">
          <AdminMobileNav />
          <AdminGuard>{children}</AdminGuard>
        </div>
      </Container>
    </div>
  );
}
