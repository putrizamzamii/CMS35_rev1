"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation"; // Tambahkan useSearchParams di sini
import { createClient } from "@/utils/supabase/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function LoginPage() {
  // Ambil parameter 'status' dari URL
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Gagal Login: " + error.message);
    } else {
      router.push("/dashboard");
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/en/auth/callback`, 
      },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 md:p-10">
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row min-h-[700px]">
        
        {/* SISI KIRI: ILUSTRASI */}
        <div className="relative hidden w-full flex-col items-center justify-center bg-white p-12 md:flex md:w-1/2">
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
            <Image
              src="/auth-illustration.png" 
              alt="Login Illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* SISI KANAN: FORM LOGIN */}
        <div className="flex w-full flex-col justify-center bg-white p-8 md:w-1/2 md:p-20">
          
          {/* BAGIAN PESAN SUKSES (DI TAMBAHKAN DI SINI) */}
          {status === "success" && (
            <div className="mb-6 rounded-xl bg-green-50 p-4 text-sm text-green-700 border border-green-200 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-center">
                <svg className="mr-2 h-4 w-4 fill-current" viewBox="0 0 20 20">
                  <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm4.59 7.58l-5.46 5.46c-.18.18-.43.28-.69.28s-.51-.1-.69-.28l-2.73-2.73c-.38-.38-.38-1.01 0-1.39.38-.38 1.01-.38 1.39 0l2.04 2.04 4.77-4.77c.38-.38 1.01-.38 1.39 0 .38.38.38 1.01 0 1.39z"/>
                </svg>
                <p className="font-bold">Pendaftaran Berhasil!</p>
              </div>
              <p className="mt-1 ml-6 text-xs">Silakan masukkan email dan password untuk masuk ke akun Anda.</p>
            </div>
          )}

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-800">Login</h1>
            <p className="mt-2 text-sm text-gray-500">
              Enter your email and password to access your account
            </p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-gray-700">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="example123@gmail.com" 
                className="h-12 rounded-xl border-gray-200 bg-gray-50/50"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" title="password text-gray-700">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Input Password" 
                className="h-12 rounded-xl border-gray-200 bg-gray-50/50"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <label htmlFor="remember" className="text-sm font-medium text-gray-600">
                  Remember Me
                </label>
              </div>
              
              <Link 
                href="/forgot-password" 
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 rounded-xl bg-blue-600 text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              {loading ? "Process..." : "Login"}
            </Button>

            <Button 
              type="button"
              variant="outline" 
              onClick={handleGoogleLogin}
              className="w-full h-12 rounded-xl border-gray-200 bg-blue-50/50 text-gray-600 hover:bg-gray-100"
            >
              <img 
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
                className="mr-2 h-5 w-5" 
                alt="Google" 
              />
              Continue with Google
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Haven't joined yet? <Link href="/signup" className="font-bold text-blue-600 hover:underline">Sign Up</Link>
          </p>
        </div>

      </div>
    </div>
  );
}