"use client";
import { MeUHeader as Header } from "@/components/meu";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col relative font-sans">
      {/* Header chỉ dành cho thiết kế mới */}
      <Header />
      
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Footer cũ đã bị xóa, bạn có thể thêm Footer mới sau */}
    </div>
  );
}
