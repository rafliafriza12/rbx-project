"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const heroSlides = [
    {
      title: "ROBLOX GAMEPASS & JOKI",
      subtitle: "Platform Gaming Terpercaya #1 di Indonesia",
      description:
        "Dapatkan Robux, Gamepass, dan Joki untuk semua game favorit mu dengan harga terbaik dan proses tercepat!",
      cta: "Mulai Belanja",
      ctaLink: "/gamepass",
      image: "/banner.webp",
    },
    {
      title: "JOKI PROFESSIONAL",
      subtitle: "Rank Up dengan Aman & Terpercaya",
      description:
        "Tim joki berpengalaman siap membantu kamu mencapai rank impian dengan garansi keamanan akun 100%",
      cta: "Lihat Joki",
      ctaLink: "/joki",
      image: "/banner2.png",
    },
  ];

  const stats = [
    { number: "50K+", label: "Customer Terpuaskan", icon: "👥" },
    { number: "98%", label: "Tingkat Kepuasan", icon: "⭐" },
    { number: "24/7", label: "Customer Support", icon: "🕐" },
    { number: "5 Menit", label: "Proses Tercepat", icon: "⚡" },
  ];

  const services = [
    {
      title: "ROBLOX GAMEPASS",
      description:
        "Beli gamepass untuk semua game Roblox favorit dengan harga termurah dan proses instan",
      icon: "🎮",
      features: [
        "Proses 5-15 menit",
        "Harga termurah",
        "Garansi 7 hari",
        "Support 24/7",
      ],
      link: "/gamepass",
      image: "/gamepass1.png",
    },
    {
      title: "JOKI PROFESSIONAL",
      description:
        "Layanan joki untuk berbagai game dengan jaminan keamanan akun dan hasil memuaskan",
      icon: "🏆",
      features: [
        "Joki berpengalaman",
        "Akun aman 100%",
        "Progress real-time",
        "Garansi hasil",
      ],
      link: "/joki",
      image: "/joki1.png",
    },
    {
      title: "TOP UP GAME",
      description:
        "Top up untuk berbagai game populer dengan harga kompetitif dan bonus menarik",
      icon: "💎",
      features: [
        "Harga terbaik",
        "Proses instan",
        "Bonus setiap pembelian",
        "Payment lengkap",
      ],
      link: "/rbx5",
      image: "/robux.png",
    },
  ];

  const games = [
    {
      name: "Blox Fruits",
      category: "ROBLOX",
      players: "15M+",
      image: "/char1.png",
    },
    {
      name: "Anime Last Stand",
      category: "ROBLOX",
      players: "8M+",
      image: "/char2.png",
    },
    {
      name: "King Legacy",
      category: "ROBLOX",
      players: "12M+",
      image: "/char3.png",
    },
    {
      name: "All Star TD",
      category: "ROBLOX",
      players: "6M+",
      image: "/char4.png",
    },
    {
      name: "Free Fire",
      category: "MOBILE",
      players: "1B+",
      image: "/game1.png",
    },
    {
      name: "Mobile Legends",
      category: "MOBILE",
      players: "900M+",
      image: "/game2.png",
    },
  ];

  const testimonials = [
    {
      name: "Ahmad R.",
      rating: 5,
      comment:
        "Pelayanan sangat cepat dan terpercaya! Gamepass langsung masuk dalam 5 menit.",
      game: "Blox Fruits",
    },
    {
      name: "Sari K.",
      rating: 5,
      comment:
        "Joki ML nya professional banget, dari Epic ke Legend cuma 2 hari!",
      game: "Mobile Legends",
    },
    {
      name: "Rio D.",
      rating: 5,
      comment:
        "Harga paling murah se-Indonesia, customer service ramah dan responsive.",
      game: "Free Fire",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-transparent z-10"></div>
        <div className="relative h-[400px] flex items-center">
          <Image
            src={heroSlides[currentSlide].image}
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20  px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl text-[#FF9C01] font-semibold mb-4">
                {heroSlides[currentSlide].subtitle}
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                {heroSlides[currentSlide].description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={heroSlides[currentSlide].ctaLink}
                  className="bg-[#FF9C01] hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl text-center"
                >
                  {heroSlides[currentSlide].cta}
                </Link>
                <Link
                  href="/cek-transaksi"
                  className="border-2 border-[#FF9C01] text-[#FF9C01] hover:bg-[#FF9C01] hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 text-center"
                >
                  Cek Transaksi
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-[#FF9C01]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-[#FF9C01] mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Layanan Unggulan Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              VeinStore menyediakan berbagai layanan gaming terpercaya dengan
              kualitas terbaik dan harga termurah
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-800/60 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-700/60 transition-all duration-300 group border border-gray-700/50"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-gray-300"
                    >
                      <span className="text-green-400 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.link}
                  className="inline-block bg-[#FF9C01] hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Lihat Layanan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Games Section */}
      <div className="py-20 bg-gray-800/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Game Populer
            </h2>
            <p className="text-xl text-gray-300">
              Temukan berbagai game favorit dengan layanan terlengkap
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {games.map((game, index) => (
              <div
                key={index}
                className="bg-gray-800/60 rounded-xl p-4 hover:bg-gray-700/60 transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-square bg-gradient-to-br from-[#FF9C01]/20 to-orange-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={game.image}
                    alt={game.name}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">
                  {game.name}
                </h3>
                <p className="text-[#FF9C01] text-xs font-medium mb-1">
                  {game.category}
                </p>
                <p className="text-gray-400 text-xs">{game.players} players</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-xl text-gray-300">
              Testimoni dari ribuan customer yang telah mempercayai VeinStore
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50"
              >
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 text-xl">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-300 mb-4 italic">
                  "{testimonial.comment}"
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white font-semibold">
                      {testimonial.name}
                    </p>
                    <p className="text-[#FF9C01] text-sm">{testimonial.game}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-[#FF9C01]/10 to-orange-600/10 border-t border-gray-700/50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Siap Mulai Gaming Experience Terbaik?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Bergabung dengan ribuan gamer yang telah merasakan pelayanan terbaik
            VeinStore. Dapatkan Robux, Gamepass, dan layanan joki dengan harga
            termurah!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/gamepass"
              className="bg-[#FF9C01] hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Beli Gamepass Sekarang
            </Link>
            <Link
              href="/joki"
              className="border-2 border-[#FF9C01] text-[#FF9C01] hover:bg-[#FF9C01] hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Lihat Layanan Joki
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
