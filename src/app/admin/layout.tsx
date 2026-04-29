"use client";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { useSidebarStore } from "@/hooks/use-sidebar";
import { cn } from "@/lib/utils";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen } = useSidebarStore();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <div 
        className={cn(
          "flex-1 transition-all duration-300 ease-in-out",
          isOpen ? "lg:pl-64" : "lg:pl-[70px]"
        )}
      >
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
