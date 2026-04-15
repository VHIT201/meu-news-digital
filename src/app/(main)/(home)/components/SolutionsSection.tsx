"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, BarChart4, Zap, Cloud, Cpu } from "lucide-react";

const solutions = [
  {
    title: "Custom Software Development",
    desc: "Xây dựng phần mềm tùy chỉnh độc lập, tối ưu hóa quy trình kinh doanh và tăng năng suất toán bộ.",
    icon: Code2,
    gradient: "from-blue-500 via-blue-400 to-cyan-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Mobile App Solutions",
    desc: "Phát triển ứng dụng iOS & Android hiệu năng cao với giao diện người dùng theo xu hướng.",
    icon: Smartphone,
    gradient: "from-purple-500 via-pink-400 to-rose-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Business Intelligence",
    desc: "Phân tích dữ liệu nâng cao, tạo dashboard trực quan và insight hành động cho quyết định.",
    icon: BarChart4,
    gradient: "from-emerald-500 via-teal-400 to-cyan-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Digital Transformation",
    desc: "Chuyển đổi số toàn diện cho doanh nghiệp, công nghệ hóa quy trình và tối ưu tài chính.",
    icon: Zap,
    gradient: "from-orange-500 via-amber-400 to-yellow-400",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Cloud Infrastructure",
    desc: "Triển khai điện toán đám mây, đảm bảo khả năng sẵn sàng cao và mở rộng linh hoạt.",
    icon: Cloud,
    gradient: "from-indigo-500 via-purple-400 to-pink-400",
    bgColor: "bg-indigo-500/10",
  },
  {
    title: "AI & Automation",
    desc: "Tích hợp AI, machine learning, tự động hóa quy trình và nâng cao trí tuệ kinh doanh.",
    icon: Cpu,
    gradient: "from-rose-500 via-red-400 to-orange-400",
    bgColor: "bg-rose-500/10",
  },
];

export const SolutionsSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="giai-phap"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-background via-background/95 to-background"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            position: "absolute",
            top: "-50%",
            right: "-10%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.div
          animate={{
            position: "absolute",
            bottom: "-30%",
            left: "-5%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 max-w-4xl mx-auto"
        >
          {/* Eyebrow Text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 backdrop-blur-md">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-primary"
              />
              <span className="text-sm font-semibold text-primary tracking-wide uppercase">
                Giải Pháp Công Nghệ Hàng Đầu
              </span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6"
          >
            <h2 
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 tracking-normal font-montserrat"
              style={{ lineHeight: 1.3 }}
            >
              Trao quyền cho{" "}
              <motion.span
                initial={{ backgroundPosition: "200% center" }}
                whileInView={{ backgroundPosition: "0% center" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                style={{ backgroundSize: "200% auto" }}
              >
                doanh nghiệp toàn bộ
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground font-medium max-w-3xl mx-auto leading-relaxed">
              Đẩy mạnh tăng trưởng với công nghệ tiên tiến, từ khởi động đến quy
              mô lớn. Giải pháp đã được phát triển cho những tổ chức hiện đại.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
          >
            {[
              { number: "200+", label: "Dự án hoàn thành" },
              { number: "50+", label: "Chuyên gia" },
              { number: "15+", label: "Năm kinh nghiệm" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Solutions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

              <div className="relative h-full p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-200 overflow-hidden">
                {/* Gradient overlay on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-200 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, rgb(var(--color-${index})) 0%, transparent 100%)`,
                  }}
                />

                {/* Animated accent line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + index * 0.04, duration: 0.45 }}
                  className="absolute top-0 left-0 h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent rounded-full"
                />

                <div className="relative z-20">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.16 }}
                    className={`w-14 h-14 rounded-xl ${solution.bgColor} flex items-center justify-center mb-4 group-hover:shadow-lg transition-all duration-200`}
                  >
                    <solution.icon
                      className={`w-7 h-7 text-transparent bg-clip-text bg-gradient-to-br ${solution.gradient}`}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-200">
                    {solution.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 group-hover:text-muted-foreground/80 transition-colors duration-200">
                    {solution.desc}
                  </p>

                  {/* CTA Arrow */}
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm opacity-70 group-hover:opacity-100 transition-opacity duration-150">
                    <span>Tìm hiểu thêm</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <button className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-black font-bold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 group">
            Bắt đầu dự án của bạn
            <motion.svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: 4 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </motion.svg>
          </button>
          <p className="mt-6 text-muted-foreground text-sm">
            Khám phá cách công nghệ có thể chuyển đổi doanh nghiệp của bạn
          </p>
        </motion.div>
      </div>
    </section>
  );
};
