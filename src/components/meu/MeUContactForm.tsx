"use client";

import React, { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function MeUContactForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    phone_number: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.full_name || !formData.phone_number || !formData.message) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng điền đầy đủ các trường bắt buộc (*)",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "https://giangvien.org/ceovcci-backend";
      const response = await fetch(`${baseUrl}/api/v1.0/ticket`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website: "tintucso",
          full_name: formData.full_name,
          phone_number: formData.phone_number,
          email: formData.email,
          message: formData.message,
          status: "New",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Gửi yêu cầu thất bại");
      }

      setSubmitted(true);
      toast({
        title: "Gửi thành công!",
        description: "Chúng tôi sẽ liên hệ với bạn sớm nhất có thể.",
      });

      // Reset form
      setFormData({
        full_name: "",
        phone_number: "",
        email: "",
        message: "",
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Đã có lỗi xảy ra, vui lòng thử lại sau.";
      toast({
        title: "Lỗi",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white/5 border border-white/10 p-10 md:p-16 rounded-3xl text-center space-y-6 backdrop-blur-md animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/30">
          <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-3xl font-bold text-white">Cảm ơn bạn!</h3>
        <p className="text-gray-400 text-lg leading-relaxed">
          Yêu cầu của bạn đã được gửi thành công. <br />
          Đội ngũ của chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-blue-400 hover:text-blue-300 font-medium transition-colors pt-4 flex items-center justify-center gap-2 mx-auto"
        >
          <svg className="w-4 h-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          Gửi yêu cầu mới
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl space-y-6 backdrop-blur-sm">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">
            Họ và tên <span className="text-blue-500">*</span>
          </label>
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            placeholder="Nguyễn Văn A"
            required
            disabled={loading}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none disabled:opacity-50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300">
            Số điện thoại <span className="text-blue-500">*</span>
          </label>
          <input
            type="text"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            placeholder="0901 234 567"
            required
            disabled={loading}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none disabled:opacity-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="name@company.com"
          disabled={loading}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none disabled:opacity-50"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">
          Câu hỏi hoặc yêu cầu <span className="text-blue-500">*</span>
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tôi muốn tìm hiểu thêm về các giải pháp số hoá của MeU..."
          required
          disabled={loading}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none outline-none disabled:opacity-50"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors outline-none disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            Đang gửi...
            <Loader2 className="w-5 h-5 animate-spin" />
          </>
        ) : (
          <>
            Gửi yêu cầu
            <Send className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}
