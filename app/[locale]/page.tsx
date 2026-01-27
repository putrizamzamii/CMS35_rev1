"use client";
import Navbar from "@/components/ui/Navbar";
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      
      {/* BAGIAN ATAS (BIRU) */}
      <div className="bg-[#1e40af] text-white"> 
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 md:px-16">
          <section className="flex flex-col md:flex-row items-center justify-between py-20 gap-12">
            <div className="flex-1 space-y-8 text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
                Kelola Artikel SEO dengan <br /> 
                <span>Lebih Cepat & Terstruktur</span>
              </h1>

              <p className="text-blue-100 text-lg max-w-lg mx-auto md:mx-0">
                Platform All-in-One untuk Penulis, Editor, & SEO Specialist.
              </p>
              
              <Button className="bg-black hover:bg-green-600 text-white px-10 py-7 rounded-full font-bold text-lg shadow-lg transition-all hover:scale-105">
                Mulai Menulis Gratis
              </Button>

              <div className="flex flex-wrap justify-center md:justify-start gap-12 pt-8">
                <div>
                  <h3 className="text-3xl font-bold italic">100.000+</h3>
                  <p className="text-blue-200 text-sm">Artikel Terpublikasi</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold italic">12.000+</h3>
                  <p className="text-blue-200 text-sm">Pengguna Aktif</p>
                </div>
              </div>
            </div>

            <div className="flex-1 relative">
              <div className="relative border-4 border-white/20 rounded-2xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-md">
                <img 
                  src="/dashboard-preview.png" 
                  alt="CMS Dashboard" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* BAGIAN BAWAH (PUTIH) */}
      <div className="bg-white text-slate-900">
        <main className="max-w-7xl mx-auto px-6 md:px-16">
          
          {/* Product Features */}
          <section className="py-24">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3 text-slate-800">
              <span className="w-2 h-10 bg-blue-600 rounded-full"></span>
              Product Features
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                title="Content Management"
                desc="Kelola, atur, dan publikasikan konten website dengan lebih cepat melalui CMS modern."
                borderColor="border-blue-100"
                image="/images/cms.png"
              />

              <FeatureCard
                title="SEO & Performance"
                desc="Struktur SEO-friendly untuk optimasi konten dan performa website yang cepat."
                borderColor="border-green-100"
                image="/images/seo2.png"
              />

              <FeatureCard
                title="Media Management"
                desc="Semua aset digital seperti gambar dan dokumen dapat dikelola dalam satu media library."
                borderColor="border-blue-100"
                image="/images/media management.png"
              />
            </div>
          </section>
        </main>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 py-12 bg-slate-50 text-slate-600">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white">
              C
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              cmlabs
            </span>
          </div>

          <p className="text-sm">
            Â© 2026 cmlabs Magang - Team 35 CMS Project.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-600 transition">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  title,
  desc,
  borderColor,
  image,
}: {
  title: string;
  desc: string;
  borderColor: string;
  image: string;
}) {
  return (
    <div
      className={`p-8 rounded-2xl bg-white border-2 ${borderColor} shadow-sm hover:shadow-md transition-all`}
    >
      {/* IMAGE BESAR */}
      <div className="w-full h-40 mb-6">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>

      <h3 className="text-xl font-bold mb-3 text-slate-800">
        {title}
      </h3>

      <p className="text-slate-500 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
