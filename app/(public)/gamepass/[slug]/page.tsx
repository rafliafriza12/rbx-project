"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function GamepassDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const [quantity, setQuantity] = useState(1);

  // Data untuk semua game gamepass
  const gamepassData: any = {
    "blox-fruits": {
      title: "Blox Fruits",
      image: "/gamepass1.png",
      description:
        "Game adventure terpopuler di Roblox dengan sistem devil fruit yang unik",
      creator: "Gamer Robot Inc.",
      players: "500K+ Active",
      rating: "4.8/5",
      packages: [
        {
          id: 1,
          name: "Fruit Notifier",
          price: 15000,
          originalPrice: 799,
          icon: "🔔",
          description: "Mendapatkan notifikasi saat fruit spawn di server",
          features: [
            "Notifikasi fruit spawn real-time",
            "Lokasi fruit yang tepat",
            "Tidak perlu berkeliling cari fruit",
            "Compatible dengan semua device",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "2x Mastery",
          price: 25000,
          originalPrice: 1299,
          icon: "⚡",
          description:
            "Double mastery untuk meningkatkan level skill lebih cepat",
          features: [
            "2x kecepatan mastery gain",
            "Applicable untuk semua fighting style",
            "Permanent upgrade",
            "Stack dengan 2x EXP weekend",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Fast Boats",
          price: 20000,
          originalPrice: 999,
          icon: "🚤",
          description:
            "Perahu dengan kecepatan maksimal untuk travel antar island",
          features: [
            "Kecepatan perahu maksimal",
            "Tidak ada cooldown",
            "Hemat waktu farming",
            "Access ke semua boat types",
          ],
          popular: false,
        },
      ],
    },
    "anime-last-stand": {
      title: "Anime Last Stand",
      image: "/gamepass2.png",
      description: "Tower defense game dengan karakter anime favorit",
      creator: "UltraTower Studios",
      players: "300K+ Active",
      rating: "4.6/5",
      packages: [
        {
          id: 1,
          name: "VIP Server",
          price: 18000,
          originalPrice: 999,
          icon: "👑",
          description: "Server pribadi untuk farming tanpa gangguan",
          features: [
            "Private server 24/7",
            "Unlimited player slots",
            "Custom settings",
            "Invite friends only",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "Auto Farm",
          price: 22000,
          originalPrice: 1199,
          icon: "🤖",
          description: "Otomatisasi farming untuk level dan currency",
          features: [
            "Auto click abilities",
            "Auto upgrade units",
            "AFK farming support",
            "Multiple stage support",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Premium Units",
          price: 30000,
          originalPrice: 1599,
          icon: "⭐",
          description: "Akses ke unit eksklusif dengan stats tinggi",
          features: [
            "5+ exclusive units",
            "Higher base damage",
            "Special abilities",
            "Unique animations",
          ],
          popular: false,
        },
      ],
    },
    "all-star-tower-defense-x": {
      title: "All Star Tower Defense X",
      image: "/gamepass3.png",
      description: "Strategic tower defense dengan hero dari berbagai anime",
      creator: "Top Down Games",
      players: "400K+ Active",
      rating: "4.7/5",
      packages: [
        {
          id: 1,
          name: "Unit Slot+",
          price: 16000,
          originalPrice: 899,
          icon: "📦",
          description: "Tambahan slot untuk menempatkan lebih banyak unit",
          features: [
            "+5 unit deployment slots",
            "Better team composition",
            "Higher DPS potential",
            "Competitive advantage",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "Auto Claim",
          price: 14000,
          originalPrice: 699,
          icon: "💰",
          description: "Otomatis mengklaim rewards dan currency",
          features: [
            "Auto claim coins",
            "Auto claim gems",
            "Auto collect drops",
            "Never miss rewards",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Skip Wave",
          price: 20000,
          originalPrice: 999,
          icon: "⚡",
          description: "Skip wave untuk farming lebih cepat",
          features: [
            "Instant wave completion",
            "Faster progression",
            "Time saving",
            "Efficient farming",
          ],
          popular: false,
        },
      ],
    },
    "the-strongest-battlegrounds": {
      title: "The Strongest Battlegrounds",
      image: "/gamepass4.png",
      description: "Fighting game dengan karakter dari One Punch Man",
      creator: "Strongest Developers",
      players: "600K+ Active",
      rating: "4.9/5",
      packages: [
        {
          id: 1,
          name: "Character Access",
          price: 25000,
          originalPrice: 1299,
          icon: "👊",
          description: "Unlock semua karakter premium",
          features: [
            "All premium characters",
            "Exclusive movesets",
            "Special combos",
            "Unique animations",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "Move Unlock",
          price: 18000,
          originalPrice: 899,
          icon: "🔥",
          description: "Unlock semua special moves dan abilities",
          features: [
            "All special moves",
            "Ultimate abilities",
            "Combo variations",
            "Advanced techniques",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Emotes Pack",
          price: 12000,
          originalPrice: 599,
          icon: "🎭",
          description: "Koleksi emote eksklusif dan taunt",
          features: [
            "20+ exclusive emotes",
            "Victory taunts",
            "Character-specific poses",
            "Show off your style",
          ],
          popular: false,
        },
      ],
    },
    "king-legacy": {
      title: "King Legacy",
      image: "/joki5.png",
      description:
        "Adventure game berlatar One Piece dengan sistem devil fruit",
      creator: "Venture Lagoons",
      players: "250K+ Active",
      rating: "4.5/5",
      packages: [
        {
          id: 1,
          name: "2x Drop Rate",
          price: 20000,
          originalPrice: 999,
          icon: "💎",
          description: "Double chance untuk mendapatkan item langka",
          features: [
            "2x fruit drop rate",
            "2x rare item chance",
            "Better loot quality",
            "Faster progression",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "Private Server",
          price: 15000,
          originalPrice: 799,
          icon: "🏝️",
          description: "Server pribadi untuk bermain dengan teman",
          features: [
            "Private island server",
            "Custom settings",
            "Invite only access",
            "No random players",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Fast Ship",
          price: 18000,
          originalPrice: 899,
          icon: "⛵",
          description: "Kapal dengan kecepatan maksimal",
          features: [
            "Maximum ship speed",
            "Faster island travel",
            "Time efficient",
            "Better exploration",
          ],
          popular: false,
        },
      ],
    },
    "anime-defenders": {
      title: "Anime Defenders",
      image: "/joki6.png",
      description: "Tower defense dengan karakter anime dari berbagai series",
      creator: "Anime Studios",
      players: "180K+ Active",
      rating: "4.4/5",
      packages: [
        {
          id: 1,
          name: "VIP Benefits",
          price: 17000,
          originalPrice: 899,
          icon: "👑",
          description: "Benefit eksklusif untuk member VIP",
          features: [
            "VIP spawn location",
            "Exclusive chat tag",
            "Special effects",
            "Priority support",
          ],
          popular: true,
        },
        {
          id: 2,
          name: "Auto Skip",
          price: 13000,
          originalPrice: 699,
          icon: "⚡",
          description: "Otomatis skip wave untuk farming cepat",
          features: [
            "Auto wave skip",
            "Faster farming",
            "AFK friendly",
            "Time efficient",
          ],
          popular: false,
        },
        {
          id: 3,
          name: "Unit Storage",
          price: 16000,
          originalPrice: 799,
          icon: "📦",
          description: "Storage tambahan untuk menyimpan unit",
          features: [
            "Expanded unit storage",
            "Better organization",
            "More collection space",
            "Easy management",
          ],
          popular: false,
        },
      ],
    },
  };

  const gameData = gamepassData[slug];

  if (!gameData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Game Tidak Ditemukan
          </h1>
          <p className="text-gray-400 mb-6">
            Game yang Anda cari tidak tersedia
          </p>
          <Link
            href="/gamepass"
            className="bg-[#FF9C01] text-black px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
          >
            Kembali ke Gamepass
          </Link>
        </div>
      </div>
    );
  }

  const handleBuyNow = (gamepass: any) => {
    router.push(
      `/gamepass-invoice?${new URLSearchParams({
        game: gameData.title,
        package: gamepass.name,
        price: (gamepass.price * quantity).toString(),
        gamepassId: gamepass.id.toString(),
        quantity: quantity.toString(),
      })}`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header Section */}
      <div className="pt-20 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#FF9C01]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/gamepass" className="hover:text-[#FF9C01]">
              Gamepass
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{gameData.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Game Info */}
            <div className="lg:w-1/3">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={gameData.image}
                    alt={gameData.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">
                  {gameData.title}
                </h1>
                <p className="text-gray-400 text-sm mb-4">
                  {gameData.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Creator:</span>
                    <span className="text-white">{gameData.creator}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Players:</span>
                    <span className="text-green-400">{gameData.players}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rating:</span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                      <span className="text-white">{gameData.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:w-2/3">
              <h2 className="text-3xl font-bold text-white mb-2">
                🎮 {gameData.title}{" "}
                <span className="text-[#FF9C01]">Game Pass</span>
              </h2>
              <p className="text-gray-300 mb-6">
                Tingkatkan pengalaman bermain {gameData.title} dengan game pass
                premium! Dapatkan keunggulan eksklusif dan nikmati fitur-fitur
                canggih.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 text-center">
                  <div className="text-lg font-bold text-[#FF9C01]">
                    {gameData.packages.length}+
                  </div>
                  <div className="text-gray-400 text-xs">Game Pass</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 text-center">
                  <div className="text-lg font-bold text-[#FF9C01]">Instan</div>
                  <div className="text-gray-400 text-xs">Delivery</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 text-center">
                  <div className="text-lg font-bold text-[#FF9C01]">24/7</div>
                  <div className="text-gray-400 text-xs">Support</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 text-center">
                  <div className="text-lg font-bold text-[#FF9C01]">100%</div>
                  <div className="text-gray-400 text-xs">Aman</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gamepass Packages */}
      <div className="px-6 pb-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Pilih Game Pass yang Kamu Inginkan
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameData.packages.map((gamepass: any) => (
              <div
                key={gamepass.id}
                className={`relative bg-gray-800 rounded-xl border transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                  gamepass.popular
                    ? "border-[#FF9C01] bg-gradient-to-br from-gray-800 to-orange-900/20"
                    : "border-gray-700 hover:border-[#FF9C01]"
                }`}
              >
                {/* Popular Badge */}
                {gamepass.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[#FF9C01] text-black px-3 py-1 rounded-full text-xs font-bold">
                      POPULER
                    </div>
                  </div>
                )}

                <div className="p-6">
                  {/* Icon & Title */}
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{gamepass.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {gamepass.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {gamepass.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-4">
                    <div className="text-2xl font-bold text-[#FF9C01] mb-1">
                      Rp {gamepass.price.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-400">
                      <span className="line-through">
                        Robux {gamepass.originalPrice}
                      </span>
                      <span className="ml-2 text-green-400">Hemat 40%</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <div className="text-sm font-semibold text-white mb-2">
                      Fitur:
                    </div>
                    <ul className="space-y-1">
                      {gamepass.features.map(
                        (feature: string, index: number) => (
                          <li
                            key={index}
                            className="text-gray-400 text-xs flex items-start gap-2"
                          >
                            <span className="text-green-400 text-sm">✓</span>
                            <span>{feature}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Quantity Selector */}
                  <div className="mb-4">
                    <label className="text-sm font-semibold text-white mb-2 block">
                      Quantity:
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 rounded-full bg-gray-700 text-white flex items-center justify-center hover:bg-gray-600"
                      >
                        -
                      </button>
                      <span className="text-white font-semibold w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-700 text-white flex items-center justify-center hover:bg-gray-600"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Buy Button */}
                  <button
                    onClick={() => handleBuyNow(gamepass)}
                    className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                      gamepass.popular
                        ? "bg-[#FF9C01] text-black hover:bg-orange-600"
                        : "bg-gradient-to-r from-[#FF9C01] to-orange-600 text-black hover:shadow-lg"
                    }`}
                  >
                    Beli Sekarang
                  </button>

                  {/* Additional Info */}
                  <div className="mt-3 text-center">
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                      <span className="text-green-400">●</span>
                      <span>Instan Delivery</span>
                      <span className="text-blue-400">●</span>
                      <span>Garansi 7 Hari</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Info Section */}
          <div className="mt-12 bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">
              ℹ️ Informasi Penting
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-white font-semibold mb-2">
                  Cara Pembelian:
                </h4>
                <ul className="space-y-1 text-gray-400">
                  <li>1. Pilih gamepass yang diinginkan</li>
                  <li>2. Masukkan Username Roblox</li>
                  <li>3. Lakukan pembayaran</li>
                  <li>4. Gamepass otomatis aktif</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">
                  Syarat & Ketentuan:
                </h4>
                <ul className="space-y-1 text-gray-400">
                  <li>• Username Roblox harus benar</li>
                  <li>• Account tidak boleh private</li>
                  <li>• Proses 5-15 menit setelah pembayaran</li>
                  <li>• Garansi jika gamepass tidak masuk</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
