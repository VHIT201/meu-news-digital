"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/configs/courses-data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const CourseFAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 md:py-28 bg-[#040B16] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 mb-6">
            <HelpCircle size={13} className="text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-[0.2em]">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Câu Hỏi{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Thường Gặp
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Những thắc mắc phổ biến nhất từ học viên trước khi đăng ký.
          </p>
        </motion.div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`border rounded-xl overflow-hidden transition-colors duration-300 ${
                openIndex === i
                  ? "border-amber-500/30 bg-amber-500/5"
                  : "border-white/8 bg-white/[0.02] hover:border-white/14"
              }`}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span
                  className={`font-semibold text-sm md:text-base transition-colors duration-300 ${
                    openIndex === i ? "text-white" : "text-white/70"
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={17}
                  className={`flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180 text-amber-400" : "text-white/30"
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-white/60 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-center mt-12 p-8 bg-white/[0.02] border border-white/8 rounded-2xl"
        >
          <p className="text-white font-semibold mb-2">Còn câu hỏi khác?</p>
          <p className="text-white/50 text-sm mb-5">
            Liên hệ ngay để được tư vấn miễn phí bởi đội ngũ chuyên môn
          </p>
          <Link
            href="#registration"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-colors duration-200"
          >
            Nhắn tin tư vấn ngay
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
