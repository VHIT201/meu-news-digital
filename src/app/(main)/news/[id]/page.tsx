"use client";

import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NewsDetailPage() {
  const params = useParams();
  const id = params.id;

  return (
    <div className="pt-32 pb-20 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link 
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-black text-primary hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> QUAY LẠI TIN TỨC
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4 text-[12px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-lg">Sự kiện</span>
            <div className="flex items-center gap-1.5 ml-4">
              <Calendar size={14} className="text-primary" />
              <span>14 Tháng 4, 2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <User size={14} className="text-primary" />
              <span>Admin</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-[1.1] tracking-tighter">
            Chi tiết tin tức Headline: ID bài viết #{id}
          </h1>

          <div className="aspect-[21/9] w-full bg-slate-800 rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-slate-500 font-black italic uppercase tracking-widest text-xl">
              [ Ảnh bài viết tiêu điểm ]
            </div>
          </div>

          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed font-medium mb-10 italic">
              &quot;Nội dung đang được cập nhật bởi đội ngũ Headline News. Chúng tôi sẽ sớm mang đến cho bạn những thông tin chi tiết nhất về sự kiện này.&quot;
            </p>
            <div className="h-40 w-full rounded-2xl bg-white/5 border border-dashed border-white/10 flex items-center justify-center">
              <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Content Placeholder</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
