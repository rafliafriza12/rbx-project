"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function GamepassPage() {
  const games = [
    {
      title: "Blox Fruits",
      image: "/gamepass1.png",
      description: "Fruit Notifier, 2x Mastery, Fast Boats",
      price: "Mulai dari Rp 15.000",
    },
    {
      title: "Anime Last Stand",
      image: "/gamepass2.png",
      description: "VIP Server, Auto Farm, Premium Units",
      price: "Mulai dari Rp 12.000",
    },
    {
      title: "All Star Tower Defense X",
      image: "/gamepass3.png",
      description: "Unit Slot+, Auto Claim, Skip Wave",
      price: "Mulai dari Rp 18.000",
    },
    {
      title: "The Strongest Battlegrounds",
      image: "/gamepass4.png",
      description: "Character Access, Move Unlock, Emotes",
      price: "Mulai dari Rp 20.000",
    },
    {
      title: "King Legacy",
      image: "/joki5.png",
      description: "2x Drop Rate, Private Server, Fast Ship",
      price: "Mulai dari Rp 16.000",
    },
    {
      title: "Anime Defenders",
      image: "/joki6.png",
      description: "VIP Benefits, Auto Skip, Unit Storage",
      price: "Mulai dari Rp 14.000",
    },
  ];

  const features = [
    {
      icon: "🎮",
      title: "Game Pass Premium",
      description:
        "Koleksi lengkap game pass untuk berbagai game Roblox populer",
    },
    {
      icon: "⚡",
      title: "Instan Delivery",
      description: "Proses cepat dan otomatis, game pass langsung aktif",
    },
    {
      icon: "🛡️",
      title: "100% Aman",
      description: "Garansi keamanan akun dan transaksi terpercaya",
    },
    {
      icon: "💎",
      title: "Harga Terbaik",
      description: "Harga paling kompetitif dengan kualitas service premium",
    },
  ];

  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen ">
      {/* Header Section */}
      <div className="px-6 xl:px-0">
        <nav className="text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-[#FF9C01]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white">Gamepass</span>
        </nav>

        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            🎮 Premium <span className="text-[#FF9C01]">Game Pass</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-8">
            Unlock semua fitur premium di game Roblox favoritmu! Dapatkan game
            pass terbaik dengan harga terjangkau dan proses yang cepat & aman.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-2xl font-bold text-[#FF9C01]">50K+</div>
              <div className="text-gray-400 text-sm">Game Pass Terjual</div>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-2xl font-bold text-[#FF9C01]">24/7</div>
              <div className="text-gray-400 text-sm">Customer Support</div>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-2xl font-bold text-[#FF9C01]">98%</div>
              <div className="text-gray-400 text-sm">Success Rate</div>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <div className="text-2xl font-bold text-[#FF9C01]">15+</div>
              <div className="text-gray-400 text-sm">Game Supported</div>
            </div>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="px-6 xl:px-0 pt-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Pilih Game Favoritmu
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, index) => {
              const slug = game.title.toLowerCase().replace(/ /g, "-");
              return (
                <Link
                  key={game.title}
                  href={`/gamepass/${slug}`}
                  className="group relative bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-[#FF9C01] transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                >
                  {/* Game Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={game.image}
                      alt={game.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>

                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 bg-[#FF9C01] text-black px-3 py-1 rounded-full text-sm font-semibold">
                      {game.price}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF9C01] transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4">
                      {game.description}
                    </p>

                    {/* Features */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-green-400 text-xs">●</span>
                        <span className="text-green-400 text-xs">
                          Instan Delivery
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="text-gray-400 text-xs">4.9/5</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full mt-4 bg-gradient-to-r from-[#FF9C01] to-orange-600 text-black py-3 rounded-lg font-semibold transition-all duration-300 transform group-hover:shadow-lg">
                      Lihat Game Pass
                    </button>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#FF9C01]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-16 mt-14 bg-gray-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Kenapa Pilih <span className="text-[#FF9C01]">XXX</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 text-center hover:border-[#FF9C01] transition-all duration-300 transform hover:scale-105"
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
      </div>

      {/* CTA Section */}
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600">
            <h2 className="text-3xl font-bold text-white mb-4">
              Siap Upgrade Gaming Experience-mu?
            </h2>
            <p className="text-gray-300 mb-6">
              Jangan sia-siakan kesempatan untuk mendapatkan game pass premium
              dengan harga terbaik!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/cek-transaksi"
                className="bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                Cek Pesanan
              </Link>
              <Link
                href="https://wa.me/6281234567890"
                className="bg-[#FF9C01] text-black px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Konsultasi Gratis
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
