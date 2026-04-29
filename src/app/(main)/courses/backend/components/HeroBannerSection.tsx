"use client";

import { motion } from "framer-motion";
import { ArrowRight, Server, Code2, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

const Prism = dynamic(() => import("@/components/ui/Prism"), { ssr: false });

export function HeroBannerSection() {

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#040B16]">
      {/* Prism background */}
      <div className="absolute inset-0 z-0 overflow-hidden h-[90vh]">
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={1}
          suspendWhenOffscreen
        />
      </div>

      {/* Top fade overlay */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#040B16] to-transparent pointer-events-none z-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-xs font-semibold tracking-wider text-white/80 uppercase">
              Chương trình đào tạo Backend
            </span>
            <ChevronRight size={14} className="text-white/40" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[5rem] font-bold text-white leading-[1.1] mb-6 tracking-tight"
          >
            Lộ Trình Backend
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              Toàn Diện
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Từ{" "}
            <span className="text-white/90 font-medium">zero đến có việc</span>{" "}
            — 2 lộ trình chuyên biệt cho{" "}
            <span className="text-green-400 font-medium">Node.js</span> và{" "}
            <span className="text-violet-400 font-medium">.NET</span>, phù hợp
            mọi đối tượng học viên.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-8 mb-14"
          >
            {[
              { label: "Khóa học", value: "4" },
              { label: "Module / khóa", value: "12" },
              { label: "Tháng học", value: "3–6" },
              { label: "Stack hỗ trợ", value: "2" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                document.getElementById("stack-picker")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-green-400 to-emerald-600 text-neutral-950 font-bold text-base overflow-hidden transition-all shadow-[0_0_40px_rgba(74,222,128,0.15)] hover:shadow-[0_0_60px_rgba(74,222,128,0.3)]"
            >
              <Code2 size={18} />
              <span>Xem lộ trình Node.js</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                document.getElementById("stack-picker")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-400 to-purple-600 text-white font-bold text-base overflow-hidden transition-all shadow-[0_0_40px_rgba(167,139,250,0.15)] hover:shadow-[0_0_60px_rgba(167,139,250,0.3)]"
            >
              <Server size={18} />
              <span>Xem lộ trình .NET</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#040B16] pointer-events-none" />
    </section>
  );
}
