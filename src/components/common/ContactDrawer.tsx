"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  // Prevent scrolling when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-[101] h-screen w-full max-w-md bg-white/95 backdrop-blur-2xl shadow-[-20px_0_50px_rgba(0,0,0,0.2)] border-l border-white/20 flex flex-col"
          >
            {/* Header */}
            <div className="p-8 flex items-center justify-between border-b border-slate-100">
              <div className="flex flex-col">
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter">
                  Kết nối cùng <span className="text-primary italic">Headline</span>
                </h3>
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">
                  Xây dựng giải pháp tương lai
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all transform hover:rotate-90"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              {/* Form Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare size={18} className="text-primary" />
                  <span className="text-sm font-black uppercase tracking-widest text-slate-900">Gửi lời nhắn</span>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Họ và tên</label>
                    <input 
                      type="text" 
                      placeholder="Nguyễn Văn A" 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-sm font-bold"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Số điện thoại / Email</label>
                    <input 
                      type="text" 
                      placeholder="0901 234 567" 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-sm font-bold"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Yêu cầu của bạn</label>
                    <textarea 
                      rows={4} 
                      placeholder="Bạn đang quan tâm đến giải pháp nào?" 
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-sm font-bold resize-none"
                    />
                  </div>

                  <Button className="w-full py-7 rounded-xl bg-slate-900 border-none hover:bg-primary text-white font-black text-sm tracking-[0.2em] uppercase shadow-lg shadow-slate-200 group transition-all">
                    Gửi yêu cầu <Send size={18} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </div>
              </div>

              {/* Contact Info Quick View */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Hotline 24/7</div>
                    <div className="text-sm font-black text-slate-900 tracking-tight group-hover:text-primary transition-colors duration-300">(+84) 284 1099 879</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Email hỗ trợ</div>
                    <div className="text-sm font-black text-slate-900 tracking-tight group-hover:text-primary transition-colors duration-300">contact@meu-solutions.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm border border-slate-100 group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Văn phòng chính</div>
                    <div className="text-sm font-black text-slate-900 tracking-tight leading-snug group-hover:text-primary transition-colors duration-300">Vincom Center, 72 Lê Thánh Tôn, Q.1, TP. HCM</div>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

