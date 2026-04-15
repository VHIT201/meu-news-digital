"use client";

import { motion } from "framer-motion";
import {
  Users2,
  Lightbulb,
  Handshake,
  CheckCircle2,
  Rocket,
  Shield,
  Code2,
  Smartphone,
  BarChart4,
} from "lucide-react";
import Image from "next/image";

const stats = [
  { label: "Năm thành lập", value: "8+", icon: Users2 },
  { label: "Nhân sự tài năng", value: "100+", icon: Lightbulb },
  { label: "Năm kinh nghiệm", value: "20+", icon: Rocket },
  { label: "Đối tác tiêu biểu", value: "100+", icon: Handshake },
];

const services = [
  {
    title: "Giải Pháp Quản Trị & Chuyển Đổi Số",
    icon: BarChart4,
    items: [
      "ERP và CRM cho doanh nghiệp",
      "Tối ưu hóa quy trình kinh doanh",
      "Quản lý nhân sự thông minh",
    ],
  },
  {
    title: "Xây Dựng Phần Mềm Cá Nhân",
    icon: Code2,
    items: [
      "Custom software development",
      "Hệ thống độ phức tạp cao",
      "Tích hợp công nghệ tiên tiến",
    ],
  },
  {
    title: "Kiểm Định Chất Lượng & AI",
    icon: Shield,
    items: [
      "QA và testing toàn diện",
      "AI integration services",
      "Machine learning solutions",
    ],
  },
  {
    title: "Ứng Dụng Di Động Đa Nền Tảng",
    icon: Smartphone,
    items: [
      "iOS & Android apps",
      "Cross-platform development",
      "Mobile optimization",
    ],
  },
];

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

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-14 md:pt-32 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              position: "absolute",
              top: "-35%",
              right: "-8%",
              width: "540px",
              height: "540px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(212,175,55,0.2) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.div
            animate={{
              position: "absolute",
              bottom: "-25%",
              left: "-8%",
              width: "460px",
              height: "460px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-primary"
                />
                <span className="text-sm font-semibold text-primary tracking-wide uppercase">
                  Giới thiệu
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground leading-tight tracking-tight mb-5">
                Về MeU Solutions
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-7">
                Với sự tin tưởng của hơn 100 khách hàng doanh nghiệp, chúng tôi
                mang đến giải pháp công nghệ phù hợp và hiệu quả vượt trội để
                đồng hành cùng tăng trưởng bền vững.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Chất lượng sản phẩm vượt trội",
                  "Áp dụng hệ thống quản lý dự án hiện đại",
                  "Dịch vụ khách hàng chuyên nghiệp",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-foreground/90"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-base md:text-lg">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href="https://drive.google.com/file/d/1xJKBScjJvcgw8bPGt-DYoFr1v8gDRkjt/view?usp=drivesdk"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 text-black font-bold hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Hồ sơ năng lực
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-primary/40 text-foreground font-bold hover:bg-primary/10 transition-colors"
                >
                  Liên hệ tư vấn
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/25 via-blue-500/20 to-transparent blur-2xl" />
              <div className="relative rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1400&auto=format&fit=crop"
                  alt="Đội ngũ MeU Solutions"
                  width={1200}
                  height={800}
                  className="w-full h-[320px] md:h-[420px] object-cover"
                  priority
                />
                <div className="p-6 md:p-8">
                  <p className="text-sm uppercase tracking-[0.16em] text-primary font-semibold mb-2">
                    Tầm nhìn phát triển
                  </p>
                  <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                    Chúng tôi không chỉ xây dựng phần mềm, mà còn kiến tạo hệ
                    sinh thái số giúp doanh nghiệp vận hành linh hoạt và tăng
                    trưởng dài hạn.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-12 px-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="relative overflow-hidden p-7 md:p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/10 text-center"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/40 to-transparent" />
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 mb-4 mx-auto">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-3xl font-black text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20 md:py-24 overflow-hidden">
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
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Dịch Vụ Đáng Tin Cậy
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cung cấp và phát triển các giải pháp công nghệ toàn diện cho doanh
              nghiệp
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative overflow-hidden p-8 rounded-2xl bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl border border-white/10"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/35 to-transparent" />
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {service.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-20 md:py-24 px-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-gradient-to-l from-primary/20 to-transparent blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Đội Ngũ Lãnh Đạo
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-10 rounded-3xl bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 border border-primary/30 backdrop-blur-xl"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Được dẫn dắt bởi đội ngũ chuyên gia giàu kinh nghiệm, chúng tôi
              không ngừng khai phá và ứng dụng các công nghệ tiên tiến nhất như
              AI, Cloud Computing, hay Big Data. Điều này cho phép chúng tôi
              thiết kế và triển khai các giải pháp phần mềm tùy chỉnh, không chỉ
              giải quyết triệt để các vấn đề phức tạp mà còn mở ra những cơ hội
              tăng trưởng mới, mang lại giá trị bền vững và thúc đẩy sự phát
              triển lâu dài cho đối tác doanh nghiệp.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Sự phát triển vững mạnh của MeU Solutions hôm nay là kết quả của
              tầm nhìn chiến lược và sự dẫn dắt tận tâm từ đội ngũ lãnh đạo giàu
              kinh nghiệm. Chúng tôi trân trọng từng nỗ lực, sự sáng tạo và tinh
              thần trách nhiệm của họ – những con người đã và đang đặt nền móng
              vững chắc cho MeU Solutions ngay từ những ngày đầu thành lập.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="relative py-20 md:py-24 px-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Văn Hóa & Đội Ngũ
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl p-8 md:p-10 bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <p className="text-xl text-muted-foreground leading-relaxed mb-6 italic">
              &quot;Chúng tôi tuyển cộng sự tài năng và chúng tôi dừng hợp tác
              vì thái độ.&quot;
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-bold text-primary mb-4">
                  Giá Trị Con Người
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  MeU Solutions đánh giá cao con người cũng như giải pháp sáng
                  tạo. Chúng tôi tin rằng con người là tài sản quý giá nhất của
                  công ty.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary mb-4">
                  Linh Hồn Của Giải Pháp
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  Đội đội ở MeU Solutions là linh hồn của mọi giải pháp thông
                  minh. Chúng tôi đầu tư vào sự phát triển và đào tạo liên tục.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-14 md:py-16 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center rounded-3xl p-8 md:p-12 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 border border-primary/30 backdrop-blur-xl"
          >
            <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
              Cùng Nhau Xây Dựng Tương Lai
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Bạn muốn trở thành một phần của chúng tôi? Hoặc có dự án cần giải
              pháp công nghệ? Hãy liên hệ với chúng tôi hôm nay.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(212, 175, 55, 0.4)",
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="group relative px-10 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-black font-black text-lg shadow-[0_15px_30px_-10px_rgba(212,175,55,0.3)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-200" />
                <span className="relative z-10">Liên Hệ Với Chúng Tôi</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
