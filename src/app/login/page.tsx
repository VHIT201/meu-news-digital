"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Lock, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import useAuthStore from "@/stores/auth";
import { setCookie } from "@/utils/cookies";
import { usePostApiV10AuthLogin } from "@/api/endpoints/authentication";
import { PostApiV10AuthLogin200 } from "@/api/models/postApiV10AuthLogin200";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();
  const router = useRouter();
  const setStore = useAuthStore((s) => s.setStore);

  // Use Generated Hook for login
  const loginMutation = usePostApiV10AuthLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    loginMutation.mutate({
      data: { email, password }
    }, {
      onSuccess: (result: PostApiV10AuthLogin200) => {
        
        // @ts-expect-error: responseData is added by our custom instance/interceptor structure
        const accessToken = result?.responseData?.access_token;
        // @ts-expect-error: responseData is added by our custom instance/interceptor structure
        const refreshToken = result?.responseData?.refresh_token;
        // @ts-expect-error: responseData is added by our custom instance/interceptor structure
        const user = result?.responseData?.user;
        // @ts-expect-error: responseData is added by our custom instance/interceptor structure
        const session = result?.responseData?.session;

        if (accessToken) {
          setStore({
            token: accessToken,
            refreshToken: refreshToken || null,
            user: user || null,
            session: session || null,
            isSignedIn: true,
          });
          
          setCookie("accessToken", accessToken, 60 * 60 * 24 * 7);
          
          toast({
            title: "Đăng nhập thành công",
            description: `Chào mừng ${user?.first_name || ""} quay trở lại!`,
          });
          
          router.push("/admin/tickets");
        } else {
          toast({
            title: "Lỗi đăng nhập",
            // @ts-expect-error: result structure might vary from generated types
            description: result?.message || "Email hoặc mật khẩu không chính xác",
            variant: "destructive",
          });
        }
      },
      // @ts-expect-error: error structure can be complex with axios
      onError: (error: { response?: { data?: { message?: string } }; message: string }) => {
        console.log("Login error:", error?.response?.data || error);
        toast({
          title: "Lỗi đăng nhập",
          description: error?.response?.data?.message || error.message || "Đã có lỗi xảy ra, vui lòng thử lại sau.",
          variant: "destructive",
        });
      }
    });
  };

  const loading = loginMutation.isPending;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A192F] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-white tracking-tight">Admin Login</h1>
            <p className="text-slate-400 text-sm">Hệ thống quản lý</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-blue-500 rounded-xl h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Mật khẩu</label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-blue-500 focus:ring-blue-500 rounded-xl h-12"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Đăng nhập
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>

          <div className="pt-4 text-center">
            <p className="text-xs text-slate-500 italic">
              Vui lòng sử dụng tài khoản được cấp bởi MeU Solutions.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
