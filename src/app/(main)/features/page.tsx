"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderKanban,
  Building2,
} from "lucide-react";

const previewImages = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
];

const projects = [
  {
    title: "VCCI Với Hệ Thống Quản Lý Hội Viên Thông Minh Từ MeU Solutions",
    href: "https://meu.com.vn/he-thong-quan-ly-hoi-vien-thong-minh/",
    summary:
      "Giải pháp số hóa quản lý hội viên giúp tổ chức vận hành minh bạch, theo dõi dữ liệu tập trung và tăng hiệu quả phục vụ doanh nghiệp.",
    tag: "VCCI",
    preview: previewImages[0],
  },
  {
    title: "Giải pháp hệ thống quản lý kho cho Hòa Chu Imexco",
    href: "https://meu.com.vn/giai-phap-he-thong-quan-ly-kho-cho-hoa-chu-imexco/",
    summary:
      "Xây dựng nền tảng quản lý kho hỗ trợ kiểm soát tồn kho, luồng nhập xuất và giảm sai lệch dữ liệu trong vận hành thực tế.",
    tag: "ERP/WMS",
    preview: previewImages[1],
  },
  {
    title:
      "Meu Solutions Triển Khai Hệ Thống Quy Trình Quản Lý Đối Tác (BP Workflow Management)",
    href: "https://meu.com.vn/meu-solutions-trien-khai-he-thong-quy-trinh-quan-ly-doi-tac-bp-workflow-management/",
    summary:
      "Tự động hóa quy trình quản lý đối tác, chuẩn hóa phê duyệt nội bộ và tăng tốc độ phối hợp đa phòng ban.",
    tag: "Workflow",
    preview: previewImages[2],
  },
  {
    title: "Jollibee – Dự án Hệ thống quản lý đào tạo trực tuyến",
    href: "https://meu.com.vn/he-thong-quan-ly-dao-tao-truc-tuyen/",
    summary:
      "Nền tảng đào tạo trực tuyến giúp doanh nghiệp F&B chuẩn hóa nội dung, đánh giá năng lực và triển khai đào tạo nhanh trên quy mô lớn.",
    tag: "LMS",
    preview: previewImages[3],
  },
  {
    title: "Bệnh Viện Bình Dân: Hệ thống quản lý hội thảo",
    href: "https://meu.com.vn/benh-vien-binh-dan-he-thong-quan-ly-hoi-thao/",
    summary:
      "Giải pháp quản lý hội thảo từ đăng ký, tổ chức đến theo dõi kết quả, phù hợp đặc thù vận hành của đơn vị y tế.",
    tag: "Healthcare",
    preview: previewImages[0],
  },
  {
    title:
      "Kiểm thử phần mềm – Bí quyết MeU Solutions nâng cao chất lượng sản phẩm cho Bee",
    href: "https://meu.com.vn/be-kiem-dinh-he-thong/",
    summary:
      "Triển khai kiểm thử có hệ thống để giảm lỗi, tăng độ ổn định sản phẩm và cải thiện trải nghiệm người dùng cuối.",
    tag: "QA/Testing",
    preview: previewImages[1],
  },
  {
    title: "VCCI: Hệ thống quản lý hội viên",
    href: "https://meu.com.vn/vcci-he-thong-quan-ly-hoi-vien/",
    summary:
      "Xây dựng hệ thống quản lý hội viên linh hoạt, hỗ trợ truy xuất thông tin nhanh và đồng bộ dữ liệu toàn hệ thống.",
    tag: "Membership",
    preview: previewImages[2],
  },
  {
    title: "Aguettant Asia: Mini App",
    href: "https://meu.com.vn/aguettant-asia-mini-app/",
    summary:
      "Phát triển mini app phục vụ tương tác số, tối ưu trải nghiệm trên thiết bị di động và tích hợp theo nhu cầu doanh nghiệp.",
    tag: "Mini App",
    preview: previewImages[3],
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-14">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-36 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-primary/15 blur-[90px]" />
          <div className="absolute -bottom-28 left-[-8%] h-[22rem] w-[22rem] rounded-full bg-blue-500/10 blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-2">
                <FolderKanban className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Dự án MeU Solutions
                </span>
              </div>

              <h1 className="text-4xl font-black leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Sản phẩm và dự án
                <span className="block bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  đã triển khai thực tế
                </span>
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Danh mục dự án được tổng hợp từ website chính thức của MeU
                Solutions, tập trung vào các bài toán quản trị, chuyển đổi số,
                kiểm thử và nền tảng vận hành cho doanh nghiệp.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-foreground/85">
                {[
                  "Giải pháp theo ngành",
                  "Triển khai thực chiến",
                  "Tối ưu vận hành",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                <Building2 className="h-4 w-4" />
                Thống kê nhanh
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/15 bg-background/60 p-4">
                  <p className="text-2xl font-black text-foreground">
                    {projects.length}+
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Case study nổi bật
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-background/60 p-4">
                  <p className="text-2xl font-black text-foreground">6+</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Lĩnh vực triển khai
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <motion.article
                key={project.href}
                variants={itemVariants}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.08]"
              >
                {/* Image Container - Balanced and Compact */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={project.preview}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Badge */}
                  <div className="absolute bottom-3 left-3">
                    <div className="inline-flex rounded-md border border-white/10 bg-black/40 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white/90 backdrop-blur-md">
                      {project.tag}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-base font-bold leading-snug text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2 opacity-70">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline underline-offset-4"
                    >
                      Chi tiết
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
