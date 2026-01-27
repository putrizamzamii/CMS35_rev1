"use client";
// 1. Ganti import Link yang lama dengan ini (penting untuk i18n)
import { Link } from "@/i18n/routing"; 
import Image from "next/image";
import { Button } from "./button";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 bg-[#0f1115] sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* Klik logo untuk kembali ke Home */}
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <Image
              src="https://cmlabs-co.s3.ap-southeast-1.amazonaws.com/email/new-logo-default.png"
              alt="cmlabs Logo"
              width={35}
              height={35}
              className="rounded-sm"
            />
            <span className="text-xl font-bold text-white tracking-tight">cmlabs</span>
          </div>
        </Link>
      </div>

      {/* ... bagian menu lainnya ... */}

      <div className="flex items-center gap-4">
        {/* 2. Bungkus Button Login dengan Link */}
        <Link href="/login">
          <Button variant="ghost" className="text-white bg-[#2563eb] hover:bg-blue-700 rounded-full px-6">
            Login
          </Button>
        </Link>

        {/* 3. Bungkus Button Sign Up dengan Link */}
        <Link href="/signup">
          <Button className="bg-[#3f42dd] hover:bg-indigo-700 text-white rounded-full px-6">
            Sign Up
          </Button>
        </Link>
      </div>
    </nav>
  );
}