"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation"; 
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleResetPassword = async (e?: React.FormEvent) => {
  if (e) e.preventDefault();
  setLoading(true);
  
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });

  if (error) {
    if (error.status === 429) {
      alert("Please wait a moment before requesting another email.");
    } else {
      alert(error.message);
    }
  } else {
    setIsSent(true);
  }
  setLoading(false);
};
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 md:p-10">
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row min-h-[700px]">
        
        {/* SISI KIRI: ILUSTRASI */}
        <div className="relative hidden w-full flex-col items-center justify-center bg-white p-12 md:flex md:w-1/2 text-left">
          <div className="mb-10 self-start px-4">
            <h2 className="text-4xl font-bold leading-tight text-slate-800">
              Tingkatkan <span className="text-slate-900">performa</span>
            </h2>
            <h2 className="text-4xl font-bold leading-tight text-slate-800">
              konten <span className="text-blue-600">Anda dengan</span>
            </h2>
            <h2 className="text-4xl font-bold leading-tight text-blue-600">
             CMS35
            </h2>
          </div>
          <div className="relative h-[450px] w-full">
            <Image src="/auth-illustration.png" alt="Illustration" fill className="object-contain" priority />
          </div>
        </div>

        {/* SISI KANAN: KONTEN DINAMIS */}
        <div className="flex w-full flex-col justify-center bg-white p-8 md:w-1/2 md:p-20 text-center">
          {!isSent ? (
            /* TAMPILAN 1: FORM INPUT EMAIL */
            <>
              <h1 className="text-3xl font-bold text-slate-800">Forgot Password</h1>
              <p className="mt-4 text-sm text-gray-500 max-w-sm mx-auto">
                No worries! Enter your email address below, and we'll send you a link to reset your password.
              </p>
              
              <form onSubmit={handleResetPassword} className="mt-8 space-y-6 text-left">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email</Label>
                  <Input 
                    id="email" type="email" placeholder="Enter your email address" 
                    className="h-12 rounded-xl border-gray-200 bg-gray-50/50"
                    value={email} onChange={(e) => setEmail(e.target.value)} required
                  />
                </div>

                <Button 
                  type="submit" disabled={loading}
                  className="w-full h-12 rounded-xl bg-blue-600 text-lg font-semibold hover:bg-blue-700"
                >
                  {loading ? "Sending..." : "Reset password"}
                </Button>
              </form>
            </>
          ) : (
            /* TAMPILAN 2: CHECK YOUR EMAIL */
            <>
              <h1 className="text-3xl font-bold text-slate-800">Check your email</h1>
              <p className="mt-4 text-sm text-gray-500 max-w-sm mx-auto">
                We sent a password reset link to <span className="font-semibold text-slate-800">{email}</span>. 
                Please check your inbox and follow the instructions.
              </p>
              
              <Button 
                onClick={() => window.open("https://mail.google.com", "_blank")}
                className="mt-8 w-full h-12 rounded-xl bg-blue-600 text-lg font-semibold hover:bg-blue-700"
              >
                Open Gmail
              </Button>

              <p className="mt-6 text-sm text-gray-500">
                Don't receive the email?{" "}
                <button 
                  type="button"
                  onClick={() => handleResetPassword()} 
                  className="font-bold text-blue-600 hover:underline"
                >
                  Click here to resend
                </button>
              </p>
            </>
          )}

          {/* NAVIGASI BACK TO LOGIN */}
          <div className="mt-8">
            <button 
              type="button"
              onClick={() => router.push("/login")} 
              className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to log in
            </button>
          </div>
        </div> {/* Penutup div Sisi Kanan */}

      </div> {/* Penutup div Max-w-6xl */}
    </div> 
  );
}