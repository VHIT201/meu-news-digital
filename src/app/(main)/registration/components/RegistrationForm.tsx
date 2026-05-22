"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

const formSchema = z.object({
  companyName: z.string().min(1, "Vui lòng nhập tên công ty/doanh nghiệp").max(200),
  companyAddress: z.string().min(1, "Vui lòng nhập địa chỉ doanh nghiệp").max(500),
  taxCode: z.string().max(50).optional(),
  industry: z.string().min(1, "Vui lòng nhập lĩnh vực hoạt động").max(200),
  fullName: z.string().min(1, "Vui lòng nhập họ tên người liên hệ").max(100),
  position: z.string().min(1, "Vui lòng nhập chức vụ").max(100),
  mobile: z.string().min(1, "Vui lòng nhập số điện thoại").max(20),
  email: z.string().email("Email không hợp lệ").max(255),
  goals: z.array(z.string()).min(1, "Vui lòng chọn ít nhất 1 mục tiêu"),
  featuresFocus: z.array(z.string()).min(1, "Vui lòng chọn ít nhất 1 tính năng"),
  commitRules: z.boolean().refine(val => val === true, "Bạn cần đồng ý với điều khoản này"),
  message: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof formSchema>;

const goalOptions = [
  "Xây dựng trang tin tức nội bộ cho doanh nghiệp",
  "Xây dựng trang báo điện tử / tạp chí số chuyên nghiệp",
  "Tích hợp cổng thông tin truyền thông thương hiệu",
  "Tối ưu hóa SEO và tăng trải nghiệm đọc của người dùng",
];

const featureOptions = [
  "Hệ quản trị nội dung CMS tối ưu SEO",
  "Giao diện thiết kế cao cấp, responsive",
  "Tích hợp AI hỗ trợ viết bài / dịch thuật",
  "Phân tích lưu lượng truy cập thời gian thực",
  "Cấu trúc Microservices sẵn sàng mở rộng",
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-xl font-bold text-gray-900 border-b border-gray-200 pb-3 mb-6 mt-10 first:mt-0">
    {children}
  </h4>
);

const CheckboxGroup = ({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string[];
  onChange: (val: string[]) => void;
}) => (
  <div className="space-y-4">
    {options.map((option) => (
      <label key={option} className="flex items-start gap-4 cursor-pointer group p-2 -ml-2 rounded-xl hover:bg-gray-50 transition-colors">
        <Checkbox
          checked={value.includes(option)}
          onCheckedChange={(checked) => {
            onChange(
              checked ? [...value, option] : value.filter((v) => v !== option)
            );
          }}
          className="mt-0.5 w-5 h-5 rounded-md"
        />
        <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors leading-relaxed pt-0.5">
          {option}
        </span>
      </label>
    ))}
  </div>
);

export const RegistrationForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      companyAddress: "",
      taxCode: "",
      industry: "",
      fullName: "",
      position: "",
      mobile: "",
      email: "",
      goals: [],
      featuresFocus: [],
      commitRules: false,
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      // simulate delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Form Data:", data);
      
      setSubmitted(true);
      toast({
        title: "Đăng ký thành công!",
        description: "Yêu cầu tư vấn của bạn đã được ghi nhận.",
      });
    } catch {
      toast({
        title: "Đăng ký thất bại",
        description: "Có lỗi xảy ra, vui lòng thử lại sau.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-12 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 w-full"
      >
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} className="text-green-500" />
        </div>
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Đăng Ký Thành Công!</h3>
        <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl mx-auto">
          Cảm ơn bạn đã đăng ký tư vấn giải pháp tin tức số từ MeU Solutions.
          <br />
          Đội ngũ chuyên gia của chúng tôi sẽ liên hệ lại với bạn trong vòng 24 giờ làm việc.
        </p>
        <div className="flex items-center justify-center gap-4">
            <Button onClick={() => { setSubmitted(false); form.reset(); }} variant="outline" className="rounded-2xl px-6 py-6 font-semibold">
            Đăng ký thêm
            </Button>
            <Link href="/">
                <Button className="rounded-2xl px-6 py-6 font-semibold bg-yellow-500 text-gray-900 hover:bg-yellow-400">
                Về trang chủ
                </Button>
            </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-6 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
        >
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Company Info */}
                <SectionTitle>Thông Tin Doanh Nghiệp</SectionTitle>

                <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="companyName" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Tên doanh nghiệp *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Nhập tên doanh nghiệp" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="taxCode" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Mã số thuế (nếu có)</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Nhập MST" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                </div>

                <FormField control={form.control} name="companyAddress" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Địa chỉ doanh nghiệp *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Nhập địa chỉ trụ sở chính" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
                )} />

                <FormField control={form.control} name="industry" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Lĩnh vực hoạt động *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Ví dụ: Truyền thông, Bán lẻ, Giáo dục..." {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
                )} />

                {/* Personal Info */}
                <SectionTitle>Thông Tin Liên Hệ</SectionTitle>

                <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Họ tên người liên hệ *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Nhập họ và tên đầy đủ" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="position" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Chức vụ hiện tại *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="Tổng Giám Đốc, Giám Đốc, Quản lý..." {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                <FormField control={form.control} name="mobile" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Số điện thoại *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" placeholder="0xxx xxx xxx" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Email liên hệ *</FormLabel>
                    <FormControl><Input className="h-12 rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500" type="email" placeholder="email@example.com" {...field} /></FormControl>
                    <FormMessage />
                    </FormItem>
                )} />
                </div>

                {/* Goals & Features */}
                <SectionTitle>Nhu Cầu Giải Pháp</SectionTitle>

                <FormField control={form.control} name="goals" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-gray-900 font-semibold mb-3 block">Mục tiêu triển khai website tin tức của bạn *</FormLabel>
                    <FormControl>
                    <CheckboxGroup options={goalOptions} value={field.value} onChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )} />

                <FormField control={form.control} name="featuresFocus" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-gray-900 font-semibold mb-3 block">Những tính năng bạn đặc biệt quan tâm *</FormLabel>
                    <FormControl>
                    <CheckboxGroup options={featureOptions} value={field.value} onChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )} />

                <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-gray-900 font-semibold">Yêu cầu chi tiết hoặc câu hỏi khác</FormLabel>
                    <FormControl><Textarea className="rounded-xl bg-gray-50 border-transparent focus-visible:ring-yellow-500 resize-none p-4" placeholder="Nhập thêm chi tiết về quy mô lượng truy cập mong muốn, ngân sách hoặc yêu cầu cụ thể..." rows={4} {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
                )} />

                {/* Final commitments */}
                <SectionTitle>Cam Kết Bảo Mật & Xác Nhận</SectionTitle>

                <FormField control={form.control} name="commitRules" render={({ field }) => (
                <FormItem>
                    <label className="flex items-start gap-4 cursor-pointer p-5 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                    <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} className="mt-1 w-5 h-5 rounded" />
                    </FormControl>
                    <span className="text-sm text-gray-700 leading-relaxed font-medium pt-0.5">
                      Tôi cam kết các thông tin cung cấp ở trên là chính xác và đồng ý nhận thông tin tư vấn giải pháp từ MeU Solutions. *
                    </span>
                    </label>
                    <FormMessage />
                </FormItem>
                )} />

                <div className="pt-6 border-t border-gray-100">
                    <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-2xl bg-yellow-500 text-gray-900 font-bold text-lg hover:bg-yellow-400 transition-all shadow-[0_8px_30px_rgb(234,179,8,0.2)] hover:shadow-[0_8px_30px_rgb(234,179,8,0.3)] flex items-center gap-3"
                    >
                    {isSubmitting ? (
                        <><Loader2 size={24} className="animate-spin" /> Đang gửi yêu cầu...</>
                    ) : (
                        <><Send size={22} /> Gửi yêu cầu tư vấn</>
                    )}
                    </Button>
                </div>
            </form>
            </Form>
        </motion.div>
    </div>
  );
};
