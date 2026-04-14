"use client";

import { motion } from "framer-motion";
import { 
  ClipboardCheck, 
  BarChart3, 
  Layers, 
  Cpu 
} from "lucide-react";

const solutions = [
  {
    title: "Gia công Phần mềm",
    desc: "Xây dựng hệ thống phần mềm tùy chỉnh theo yêu cầu, tối ưu quy trình vận hành và nâng cao hiệu suất doanh nghiệp.",
    icon: Layers,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
  {
    title: "Mobile App Development",
    desc: "Phát triển ứng dụng di động đa nền tảng (iOS, Android) với trải nghiệm người dùng tinh tế và hiệu năng vượt trội.",
    icon: Cpu,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
  {
    title: "Giải pháp ERP & CRM",
    desc: "Hệ thống quản trị nguồn lực và quan hệ khách hàng chuyên sâu, giúp doanh nghiệp kiểm soát tốt mọi quy trình.",
    icon: ClipboardCheck,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
  {
    title: "AI & Blockchain",
    desc: "Ứng dụng trí tuệ nhân tạo và công nghệ chuỗi khối để tạo ra các giải pháp đột phá, bảo mật và minh bạch.",
    icon: Cpu,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
  {
    title: "Cloud & Infrastructure",
    desc: "Tư vấn và triển khai hạ tầng điện toán đám mây hiện đại, đảm bảo tính sẵn sàng cao và khả năng mở rộng linh hoạt.",
    icon: Layers,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
  {
    title: "Chuyển đổi số 4.0",
    desc: "Giải pháp toàn diện giúp doanh nghiệp bứt phá trong kỷ nguyên số thông qua tối ưu hóa quy trình và dữ liệu.",
    icon: BarChart3,
    color: "bg-primary/10 text-primary shadow-primary/10",
  },
];

export const SolutionsSection = () => {
  return (
    <section id="giai-phap" className="py-20 bg-background relative overflow-hidden">
      {/* Subtle organic background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-6 px-6 py-2 rounded-full bg-primary text-black text-[10px] md:text-xs font-black tracking-[0.3em] uppercase shadow-[0_10px_20px_-5px_rgba(212,175,55,0.4)] w-fit mx-auto"
          >
            Digital Ecosystem
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-foreground mb-6 leading-[1.1] tracking-tighter"
          >
            Giải pháp công nghệ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-primary/60 italic pr-2">
              đẳng cấp quốc tế
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground font-medium leading-relaxed"
          >
            MeU Solutions cung cấp hệ sinh thái giải pháp linh hoạt, giúp doanh nghiệp tối ưu hiệu suất và đạt được mục tiêu tăng trưởng đột phá.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, backgroundColor: "#D4AF37", borderColor: "#D4AF37" }}
              viewport={{ once: true }}
              transition={{ duration: 0.15, ease: "easeIn" }}
              className="group relative p-10 bg-white/40 backdrop-blur-xl rounded-[2.5rem] border border-slate-100 shadow-[0_15px_40px_-20px_rgba(0,0,0,0.1)] overflow-hidden will-change-transform"
            >
              {/* Geometric pattern on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300 pointer-events-none" 
                   style={{ background: "radial-gradient(circle at 2px 2px, #000 1px, transparent 0)", backgroundSize: "24px 24px" }} />
              
              <div className="relative z-10">
                <div className={`w-16 h-16 ${item.color.split(" ")[0]} rounded-[2rem] flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 group-hover:bg-white transition-all duration-300`}>
                  <item.icon size={32} className={`${item.color.split(" ")[1]} group-hover:text-black transition-colors`} />
                </div>
                <h3 className="text-xl font-black text-foreground mb-4 tracking-tight group-hover:text-black transition-all duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-bold group-hover:text-black/80 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
