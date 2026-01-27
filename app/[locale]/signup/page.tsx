"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation"; // Tambahkan useParams
import { createClient } from "@/utils/supabase/client";

// Import UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function SignUpPage() {
  // 1. Inisialisasi Router, Params, dan Supabase
  const router = useRouter();
  const params = useParams();
  const supabase = createClient();
  const locale = params?.locale || "en";

  // 2. State untuk form dan loading
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    company: "",
    job: "",
    country: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  // Handle perubahan input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // 3. Fungsi Sign Up Email
  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullname,
          company: formData.company,
          job: formData.job,
          country: formData.country,
        },
        // Mengarahkan ke callback yang sudah kita buat sebelumnya
        emailRedirectTo: `${window.location.origin}/${locale}/auth/callback`,
      },
    });

    if (error) {
      alert(error.message); // Tetap gunakan alert hanya untuk error
    } else {
      // Kirim user ke halaman login sambil membawa pesan sukses di URL
      router.push(`/${locale}/login?status=success`);
    }
    setLoading(false);
  };

  // 4. Fungsi Google Login
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/${locale}/auth/callback`,
      },
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 md:p-10">
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-white shadow-xl md:flex-row">
        
        {/* KIRI: ILUSTRASI */}
        <div className="relative hidden w-full flex-col justify-center bg-[#1e40af] p-12 md:flex md:w-1/2">
          <h2 className="mb-6 text-4xl font-bold leading-tight text-white">
            Tingkatkan <span className="text-blue-300">performa konten Anda</span> dengan CMS35
          </h2>
          <div className="relative h-[400px] w-full">
            <Image
              src="/auth-illustration.png" 
              alt="Illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* KANAN: FORM */}
        <div className="flex w-full flex-col justify-center p-8 md:w-1/2 md:p-16">
          <h1 className="mb-8 text-center text-3xl font-bold text-slate-800">Sign Up</h1>
          
          <form onSubmit={handleEmailSignUp} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="fullname">Full name</Label>
              <Input id="fullname" placeholder="Input your name" required onChange={handleChange} />
            </div>

            <div className="space-y-1">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="example123@gmail.com" required onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="company">Company</Label>
                <Input id="company" placeholder="ex: cmlabs" onChange={handleChange} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="job">Job</Label>
                <Input id="job" placeholder="ex: CEO" onChange={handleChange} />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="country">Country</Label>
              <Input id="country" placeholder="ex: Indonesia" onChange={handleChange} />
            </div>

            <div className="space-y-1">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Input Password" required onChange={handleChange} />
            </div>

            <div className="flex items-start space-x-2 py-2">
              <Checkbox id="terms" required className="mt-1" />
              <Label htmlFor="terms" className="text-xs font-normal text-gray-500">
                I agree to CMS <Link href="#" className="text-blue-600 underline">Terms of Service</Link> and Privacy policy
              </Label>
            </div>

            <Button type="submit" disabled={loading} className="w-full rounded-xl bg-blue-600 py-6 text-lg font-semibold hover:bg-blue-700 transition-all">
              {loading ? "Registering..." : "Sign Up"}
            </Button>
          </form>

          <div className="relative my-6">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-gray-400">or</span>
          </div>

          <Button 
            type="button" 
            variant="outline" 
            onClick={handleGoogleLogin} 
            className="w-full rounded-xl py-6 text-gray-600 border-gray-200"
          >
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              className="mr-2 h-5 w-5" 
              alt="Google" 
            />
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account? <Link href="/login" className="font-semibold text-blue-600 hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}