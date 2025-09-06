"use client";
import Image from "next/image";
import Link from "next/link";
import { scrollIntoSection } from "@/utils/helper";

export default function JokiPage() {
  const jokiServices = [
    {
      title: "Blox Fruits",
      image: "/joki1.png",
      description: "Jasa Joki Level Max, Fruit, dan Quest",
      price: "Mulai dari Rp 25.000",
    },
    {
      title: "Anime Last Stand",
      image: "/joki2.png",
      description: "Power Level, Unit Collection, Event Clear",
      price: "Mulai dari Rp 20.000",
    },
    {
      title: "All Star Tower Defense X",
      image: "/joki3.png",
      description: "Unit Farming, Stage Clear, Ranking Up",
      price: "Mulai dari Rp 30.000",
    },
    {
      title: "The Strongest Battlegrounds",
      image: "/joki4.png",
      description: "Rank Push, Character Unlock, Skill Mastery",
      price: "Mulai dari Rp 35.000",
    },
    {
      title: "King Legacy",
      image: "/joki5.png",
      description: "Level Grinding, Devil Fruit Hunt, PvP Rank",
      price: "Mulai dari Rp 40.000",
    },
    {
      title: "Anime Defenders",
      image: "/joki6.png",
      description: "Unit Upgrade, Event Completion, Gem Farming",
      price: "Mulai dari Rp 25.000",
    },
  ];

  const features = [
    {
      icon: "⚡",
      title: "Fast & Reliable",
      description: "Layanan joki tercepat dengan hasil terpercaya",
    },
    {
      icon: "🔒",
      title: "Account Safety",
      description: "Akun aman 100% dengan sistem keamanan terjamin",
    },
    {
      icon: "💎",
      title: "Professional Service",
      description: "Tim joki berpengalaman dan profesional",
    },
    {
      icon: "🎯",
      title: "Target Guaranteed",
      description: "Garansi mencapai target yang diinginkan",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="px-6 xl:px-0">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🎮 <span className="text-[#FF9C01]">JASA JOKI</span> GAMING
            </h1>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Ingin naik level cepat, mendapatkan item limited, dan
              menyelesaikan quest dengan mudah? Solusinya ada di{" "}
              <span className="text-[#FF9C01] font-semibold">XXX</span>! Tinggal
              bayar dan duduk manis, semua target akan tercapai dengan cepat dan
              aman.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#FF9C01]">1000+</div>
              <div className="text-gray-400 text-sm">Order Selesai</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#FF9C01]">24/7</div>
              <div className="text-gray-400 text-sm">Support Online</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#FF9C01]">100%</div>
              <div className="text-gray-400 text-sm">Account Safe</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-[#FF9C01]">50+</div>
              <div className="text-gray-400 text-sm">Game Supported</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="layanan-joki" className="px-6 xl:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              🏆 LAYANAN JOKI TERPOPULER
            </h2>
            <p className="text-gray-400">
              Pilih game favorit kamu dan biarkan kami handle sisanya!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jokiServices.map((service, index) => (
              <Link
                key={index}
                href={`/joki/${service.title.toLowerCase().replace(/ /g, "-")}`}
                className="group bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-[#FF9C01]/30"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-[#FF9C01] text-black text-xs font-bold px-2 py-1 rounded-full">
                      HOT
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF9C01] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FF9C01] font-semibold">
                      {service.price}
                    </span>
                    <div className="flex items-center text-gray-400 group-hover:text-[#FF9C01] transition-colors">
                      <span className="text-sm mr-1">Order Now</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 xl:px-0 mt-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              ⭐ MENGAPA PILIH XXX?
            </h2>
            <p className="text-gray-400">
              Komitmen kami untuk memberikan layanan joki terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 xl:px-0 mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-[#FF9C01] to-orange-600 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Siap Untuk Naik Level? 🚀
            </h2>
            <p className="text-black/80 text-lg mb-8">
              Gabung dengan ribuan gamer lainnya yang sudah merasakan layanan
              joki premium kami
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollIntoSection("layanan-joki", 150)}
                className="bg-black cursor-pointer text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors transform hover:scale-105"
              >
                Pesan Sekarang
              </button>
              <Link
                href="/contact"
                className="border-2 border-black text-black px-8 py-4 rounded-lg font-semibold hover:bg-black hover:text-white transition-colors transform hover:scale-105"
              >
                Konsultasi Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
