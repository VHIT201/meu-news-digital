"use client";

import { motion } from "framer-motion";
import FlowingMenu from "@/components/ui/FlowingMenu";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const courseItems = [
  {
    link: "#stack-picker",
    text: "Node.js — Cơ Bản",
    image: `${DI}/nodejs/nodejs-plain-wordmark.svg`,
  },
  {
    link: "#stack-picker",
    text: "Node.js — Nâng Cao",
    image: `${DI}/nestjs/nestjs-original-wordmark.svg`,
  },
  {
    link: "#stack-picker",
    text: ".NET — Cơ Bản",
    image: `${DI}/dotnetcore/dotnetcore-original.svg`,
  },
  {
    link: "#stack-picker",
    text: ".NET — Nâng Cao",
    image: `${DI}/csharp/csharp-original.svg`,
  },
];

export function CourseMenuSection() {
  return (
    <section className="relative overflow-hidden bg-[#040B16]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="text-center pt-16 pb-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-3">
          <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
            4 Khóa học
          </span>
        </div>
        <p className="text-white/40 text-sm">
          Di chuyển chuột để khám phá từng lộ trình
        </p>
      </motion.div>

      {/* FlowingMenu */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: "600px", position: "relative" }}
      >
        <FlowingMenu
          items={courseItems}
          speed={18}
          textColor="#ffffff"
          bgColor="#040B16"
          marqueeBgColor="#F59E0B"
          marqueeTextColor="#040B16"
          borderColor="rgba(255,255,255,0.08)"
        />
      </motion.div>
    </section>
  );
}
