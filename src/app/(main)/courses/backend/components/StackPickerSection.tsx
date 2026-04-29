"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic";
import { stackMeta } from "../data";

const TiltedCard = dynamic(() => import("@/components/ui/TiltedCard"), { ssr: false });

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const stackLogos: Record<string, string> = {
  nodejs: `${DI}/nodejs/nodejs-plain-wordmark.svg`,
  dotnet: `${DI}/dotnetcore/dotnetcore-original.svg`,
};

const stackBg: Record<string, string> = {
  nodejs:
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23041508'/%3E%3Cstop offset='100%25' stop-color='%230A2616'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='500' height='300' fill='url(%23g)' rx='15'/%3E%3C/svg%3E`,
  dotnet:
    `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='300'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%230D0520'/%3E%3Cstop offset='100%25' stop-color='%231A0A35'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='500' height='300' fill='url(%23g)' rx='15'/%3E%3C/svg%3E`,
};

interface Props {
  onSelect: (stack: "nodejs" | "dotnet") => void;
}

export function StackPickerSection({ onSelect }: Props) {
  const stacks = [stackMeta.nodejs, stackMeta.dotnet];

  return (
    <section
      id="stack-picker"
      className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              Chọn lộ trình
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Node.js hay .NET?
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Mỗi stack đều dẫn đến cùng đích — một backend developer thực thụ.
            Chọn con đường phù hợp với bạn nhất.
          </p>
        </motion.div>

        {/* Stack Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {stacks.map((stack, i) => (
            <motion.div
              key={stack.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              {/* TiltedCard visual */}
              <div className={`rounded-[18px] border ${stack.borderClass} overflow-hidden`}>
                <TiltedCard
                  imageSrc={stackBg[stack.id]}
                  altText={stack.name}
                  captionText={stack.name}
                  containerHeight="300px"
                  containerWidth="100%"
                  imageHeight="300px"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.04}
                  showMobileWarning={false}
                  showTooltip
                  displayOverlayContent
                  overlayContent={
                    <div className="w-full h-[300px] flex flex-col items-center justify-center gap-4 px-8">
                      {/* Logo */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={stackLogos[stack.id]}
                        alt={stack.name}
                        className="w-24 h-24 object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.25)]"
                      />
                      {/* Name + tagline */}
                      <div className="text-center">
                        <h3 className={`text-2xl font-bold ${stack.textClass}`}>{stack.name}</h3>
                        <p className="text-white/60 text-sm mt-1 max-w-[280px] mx-auto leading-relaxed">
                          {stack.tagline}
                        </p>
                      </div>
                    </div>
                  }
                />
              </div>

              {/* Info panel */}
              <div
                className={`bg-white/[0.02] border ${stack.borderClass} rounded-[1.5rem] p-7 flex flex-col gap-6 cursor-pointer hover:bg-white/[0.04] transition-colors duration-300`}
                onClick={() => {
                  onSelect(stack.id as "nodejs" | "dotnet");
                  document.getElementById("course-detail")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {/* Strengths */}
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-3 font-semibold">
                    Ưu điểm
                  </p>
                  <ul className="space-y-2">
                    {stack.strengths.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <CheckCircle2 size={15} className={`${stack.textClass} mt-0.5 flex-shrink-0`} />
                        <span className="text-sm text-white/70">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suitable For */}
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-3 font-semibold">
                    Phù hợp với
                  </p>
                  <ul className="space-y-1.5">
                    {stack.suitableFor.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className={`text-sm leading-none mt-1 ${stack.textClass}`}>→</span>
                        <span className="text-sm text-white/60">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r ${stack.accentClass} text-white font-semibold text-sm transition-all duration-300 hover:shadow-lg mt-auto`}
                >
                  Xem chi tiết lộ trình {stack.name}
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
