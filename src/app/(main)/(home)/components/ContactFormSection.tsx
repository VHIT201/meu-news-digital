"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Loader2, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const ContactFormSection = () => {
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
      const baseUrl =
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://giangvien.org/ceovcci-backend";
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
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Đã có lỗi xảy ra. Vui lòng thử lại sau.";
      toast({
        title: "Lỗi",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="lien-he"
      className="py-24 relative bg-[#f6f5f0] overflow-hidden border-t border-slate-200/40"
    >
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-[#2f312c] tracking-tight mb-4">
            Sẵn sàng đồng hành cùng sự <br /> phát triển của bạn
          </h2>
          <p className="text-sm md:text-base text-[#7e8482] max-w-2xl mx-auto font-medium leading-relaxed">
            Vui lòng để lại thông tin hoặc liên hệ trực tiếp với chúng tôi qua
            các kênh dưới đây để được tư vấn giải pháp tốt nhất.
          </p>
        </div>

        {/* Unified Card Container */}
        <div className="w-full bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-slate-200/60 overflow-hidden relative z-10">
          <div className="grid md:grid-cols-12 h-full">
            {/* Left Column: Contact Info filling the left area */}
            <div className="md:col-span-5 bg-[#eeebe5] p-10 lg:p-14 flex flex-col justify-center space-y-8 text-left h-full">
              {[
                {
                  icon: <MapPin className="w-4 h-4 text-[#c5a040]" />,
                  title: "VP Đại diện",
                  desc: "Tầng 17 Vincom center, 72 đường Lê Thánh Tôn, P. Bến Nghé, Q.1, TP. HCM",
                },
                {
                  icon: <MapPin className="w-4 h-4 text-[#c5a040]" />,
                  title: "VP Phát triển",
                  desc: "03 Sông Thao, Phường 2, Quận Tân Bình, TP. HCM",
                },
                {
                  icon: <Phone className="w-4 h-4 text-[#c5a040]" />,
                  title: "Điện thoại",
                  desc: "(+84) 2841099879",
                },
                {
                  icon: <Mail className="w-4 h-4 text-[#c5a040]" />,
                  title: "Email",
                  desc: "contact@meu-solutions.com",
                },
              ].map((info, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-[0.8rem] bg-[#e4e2dd] text-[#c5a040] flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div className="space-y-1 mt-0.5">
                    <h4 className="text-[11px] font-medium text-[#2f312c]">
                      {info.title}
                    </h4>
                    <p className="text-[13px] text-[#2f312c] font-normal leading-relaxed break-words">
                      {info.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Form in pure white */}
            <div className="md:col-span-7 bg-white p-10 lg:p-14 flex flex-col justify-center text-left">
              {submitted ? (
                <div className="space-y-6 text-center py-12 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
                    <svg
                      className="w-10 h-10 text-emerald-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-[#2f312c]">
                    Cảm ơn bạn!
                  </h3>
                  <p className="text-[#7e8482] text-base leading-relaxed">
                    Yêu cầu của bạn đã được gửi thành công. <br />
                    Chúng tôi sẽ liên hệ lại sớm nhất.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-[#2f312c] hover:text-[#4e5e4e] font-bold transition-all pt-4 flex items-center justify-center gap-2 mx-auto uppercase tracking-wider text-xs"
                  >
                    Gửi yêu cầu khác
                    <ArrowRight className="w-4 h-4 text-[#2f312c]" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    {/* Họ và tên */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">
                        Họ và tên
                      </label>
                      <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="Jane"
                        required
                        disabled={loading}
                        className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                      />
                    </div>

                    {/* Số điện thoại */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">
                        Số điện thoại
                      </label>
                      <input
                        type="text"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        placeholder="09xxxxxxxx"
                        required
                        disabled={loading}
                        className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        disabled={loading}
                        className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                      />
                    </div>

                    {/* Câu hỏi hoặc yêu cầu */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#7e8482]">
                        Câu hỏi hoặc yêu cầu
                      </label>
                      <input
                        type="text"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="example"
                        required
                        disabled={loading}
                        className="w-full border-b border-[#e5e5e5] pb-2 text-[13px] font-medium text-[#2f312c] placeholder:text-[#a0a5a3] bg-transparent outline-none transition-all focus:border-[#4e5e4e] disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Submit Button slanted */}
                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-[#8fa492] hover:bg-[#7d9380] text-white font-bold text-[11px] tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)",
                      }}
                    >
                      {loading ? (
                        <>
                          Đang gửi...
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                        </>
                      ) : (
                        <>Gửi yêu cầu</>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
