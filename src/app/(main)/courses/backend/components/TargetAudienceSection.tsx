"use client";

import { motion } from "framer-motion";
import MagicBento from "@/components/ui/MagicBento";
import { targetAudience } from "../data";

const bentoCards = targetAudience.map((item) => ({
  color: "#050D18",
  label: item.icon,
  title: item.title,
  description: item.description,
}));

export function TargetAudienceSection() {
  return (
    <section className="py-20 md:py-24 bg-[#0a111e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/8 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] h-[40%] bg-gradient-to-t from-amber-500/5 to-transparent rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Đối tượng học viên
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Chương trình này dành cho bạn?
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-base md:text-lg">
            Dù bạn xuất phát từ đâu, lộ trình đều được thiết kế để đưa bạn đến
            đích một cách hiệu quả nhất.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <MagicBento
            cards={bentoCards}
            glowColor="245, 158, 11"
            enableStars
            enableSpotlight
            enableBorderGlow
            enableMagnetism
            enableTilt
            clickEffect
            particleCount={10}
          />
        </motion.div>
      </div>
    </section>
  );
}
