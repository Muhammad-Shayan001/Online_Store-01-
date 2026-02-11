import AdminSidebar from "@/components/admin/Sidebar";
import AdminGuard from "@/components/admin/AdminGuard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | LUXE",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background text-foreground">
        <AdminSidebar />
        <main className="flex-1 relative overflow-hidden bg-background/50">
          <div className="h-full overflow-y-auto p-8">
              {children}
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}
