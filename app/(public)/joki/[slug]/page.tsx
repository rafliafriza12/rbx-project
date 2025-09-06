"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

// Data untuk semua game joki
const jokiGamesData = {
  "blox-fruits": {
    title: "Blox Fruits",
    image: "/joki1.png",
    description:
      "Jasa Joki Level Max, Fruit, dan Quest terlengkap untuk Blox Fruits",
    caraNinja: [
      "Masukkan User ID & Data",
      "Masukkan Password & Data",
      "Masukkan Data Aksesoris",
      "Ops",
    ],
    proJoki: [
      { name: "Rp. 500.000", price: 500000, icon: "/robux.png" },
      { name: "Rp. 400.000", price: 400000, icon: "/robux.png" },
      { name: "Rp. 300.000", price: 300000, icon: "/robux.png" },
      { name: "Rp. 200.000", price: 200000, icon: "/robux.png" },
      { name: "Rp. 100.000", price: 100000, icon: "/robux.png" },
      { name: "Rp. 50.000", price: 50000, icon: "/robux.png" },
    ],
    estimasi: [
      { time: "1 HARI", label: "INSTAN" },
      { time: "3-7 HARI", label: "NORMAL" },
      { time: "VIRTUAL ACCOUNT", label: "BANK" },
      { time: "EWALLET", label: "DIGITAL" },
    ],
    reviews: [
      {
        user: "GamerPro123",
        rating: 5,
        comment:
          "Joki sangat cepat dan profesional! Level max dalam 2 hari sesuai janji.",
        date: "2 hari yang lalu",
        verified: true,
      },
      {
        user: "BloxMaster",
        rating: 5,
        comment:
          "Akun aman, dapat fruit legendary yang diinginkan. Highly recommended!",
        date: "1 minggu yang lalu",
        verified: true,
      },
      {
        user: "FruitHunter",
        rating: 4,
        comment:
          "Pelayanan bagus, hanya saja agak lama dari estimasi. Overall puas!",
        date: "2 minggu yang lalu",
        verified: false,
      },
    ],
  },
  "anime-last-stand": {
    title: "Anime Last Stand",
    image: "/joki2.png",
    description:
      "Power Level, Unit Collection, Event Clear untuk Anime Last Stand",
    caraNinja: [
      "Masukkan User ID Game",
      "Masukkan Password Akun",
      "Pilih Target Level",
      "Konfirmasi Unit",
    ],
    proJoki: [
      { name: "Rp. 300.000", price: 300000, icon: "/koin.png" },
      { name: "Rp. 250.000", price: 250000, icon: "/koin.png" },
      { name: "Rp. 200.000", price: 200000, icon: "/koin.png" },
      { name: "Rp. 150.000", price: 150000, icon: "/koin.png" },
      { name: "Rp. 100.000", price: 100000, icon: "/koin.png" },
      { name: "Rp. 75.000", price: 75000, icon: "/koin.png" },
    ],
    estimasi: [
      { time: "1-2 HARI", label: "EXPRESS" },
      { time: "3-5 HARI", label: "NORMAL" },
      { time: "DANA/OVO", label: "E-WALLET" },
      { time: "TRANSFER BANK", label: "BANK" },
    ],
    reviews: [
      {
        user: "AnimeOtaku",
        rating: 5,
        comment: "Unit collection lengkap, event clear semua. Top service!",
        date: "3 hari yang lalu",
        verified: true,
      },
      {
        user: "LastStandPro",
        rating: 5,
        comment: "Power level naik drastis, worth it banget. Terima kasih!",
        date: "5 hari yang lalu",
        verified: true,
      },
    ],
  },
  "all-star-tower-defense-x": {
    title: "All Star Tower Defense X",
    image: "/joki3.png",
    description: "Unit Farming, Stage Clear, Ranking Up untuk ASTD X",
    caraNinja: [
      "Input Account Details",
      "Select Target Units",
      "Choose Stage Clear",
      "Set Ranking Goal",
    ],
    proJoki: [
      { name: "Rp. 400.000", price: 400000, icon: "/stk.png" },
      { name: "Rp. 350.000", price: 350000, icon: "/stk.png" },
      { name: "Rp. 300.000", price: 300000, icon: "/stk.png" },
      { name: "Rp. 250.000", price: 250000, icon: "/stk.png" },
      { name: "Rp. 200.000", price: 200000, icon: "/stk.png" },
      { name: "Rp. 150.000", price: 150000, icon: "/stk.png" },
    ],
    estimasi: [
      { time: "2-3 HARI", label: "FAST" },
      { time: "5-7 HARI", label: "STANDARD" },
      { time: "GOPAY/DANA", label: "DIGITAL" },
      { time: "BCA/MANDIRI", label: "BANK" },
    ],
    reviews: [
      {
        user: "TowerMaster",
        rating: 5,
        comment: "Unit farming perfect, semua stage clear. Excellent work!",
        date: "1 hari yang lalu",
        verified: true,
      },
    ],
  },
  "the-strongest-battlegrounds": {
    title: "The Strongest Battlegrounds",
    image: "/joki4.png",
    description: "Rank Push, Character Unlock, Skill Mastery untuk TSB",
    caraNinja: [
      "Enter Account Info",
      "Select Rank Target",
      "Choose Characters",
      "Set Skill Goals",
    ],
    proJoki: [
      { name: "Rp. 450.000", price: 450000, icon: "/money.png" },
      { name: "Rp. 400.000", price: 400000, icon: "/money.png" },
      { name: "Rp. 350.000", price: 350000, icon: "/money.png" },
      { name: "Rp. 300.000", price: 300000, icon: "/money.png" },
      { name: "Rp. 250.000", price: 250000, icon: "/money.png" },
      { name: "Rp. 200.000", price: 200000, icon: "/money.png" },
    ],
    estimasi: [
      { time: "1-3 HARI", label: "PREMIUM" },
      { time: "4-7 HARI", label: "REGULAR" },
      { time: "SHOPEE PAY", label: "E-PAY" },
      { time: "BANK ONLINE", label: "BANKING" },
    ],
    reviews: [
      {
        user: "BattleKing",
        rating: 5,
        comment: "Rank push berhasil, character unlock semua. Pro joki!",
        date: "4 hari yang lalu",
        verified: true,
      },
    ],
  },
  "king-legacy": {
    title: "King Legacy",
    image: "/joki5.png",
    description: "Level Grinding, Devil Fruit Hunt, PvP Rank untuk King Legacy",
    caraNinja: [
      "Submit Account Data",
      "Choose Level Target",
      "Select Devil Fruits",
      "PvP Ranking Goal",
    ],
    proJoki: [
      { name: "Rp. 500.000", price: 500000, icon: "/robux.png" },
      { name: "Rp. 450.000", price: 450000, icon: "/robux.png" },
      { name: "Rp. 400.000", price: 400000, icon: "/robux.png" },
      { name: "Rp. 350.000", price: 350000, icon: "/robux.png" },
      { name: "Rp. 300.000", price: 300000, icon: "/robux.png" },
      { name: "Rp. 250.000", price: 250000, icon: "/robux.png" },
    ],
    estimasi: [
      { time: "2-4 HARI", label: "TURBO" },
      { time: "5-10 HARI", label: "NORMAL" },
      { time: "OVO/DANA", label: "WALLET" },
      { time: "ATM TRANSFER", label: "BANK" },
    ],
    reviews: [
      {
        user: "PirateKing",
        rating: 5,
        comment: "Devil fruit hunting sukses, level max tercapai. Amazing!",
        date: "1 minggu yang lalu",
        verified: true,
      },
    ],
  },
  "anime-defenders": {
    title: "Anime Defenders",
    image: "/joki6.png",
    description:
      "Unit Upgrade, Event Completion, Gem Farming untuk Anime Defenders",
    caraNinja: [
      "Input Game Account",
      "Select Unit Upgrades",
      "Choose Events",
      "Set Gem Target",
    ],
    proJoki: [
      { name: "Rp. 350.000", price: 350000, icon: "/gembok.png" },
      { name: "Rp. 300.000", price: 300000, icon: "/gembok.png" },
      { name: "Rp. 250.000", price: 250000, icon: "/gembok.png" },
      { name: "Rp. 200.000", price: 200000, icon: "/gembok.png" },
      { name: "Rp. 150.000", price: 150000, icon: "/gembok.png" },
      { name: "Rp. 100.000", price: 100000, icon: "/gembok.png" },
    ],
    estimasi: [
      { time: "1-2 HARI", label: "SPEED" },
      { time: "3-6 HARI", label: "STANDARD" },
      { time: "GOPAY/DANA", label: "E-MONEY" },
      { time: "BANK TRANSFER", label: "BANKING" },
    ],
    reviews: [
      {
        user: "DefenderPro",
        rating: 5,
        comment: "Event completion perfect, gem farming maksimal. Satisfied!",
        date: "3 hari yang lalu",
        verified: true,
      },
    ],
  },
};

export default function JokiDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const gameData = jokiGamesData[slug as keyof typeof jokiGamesData];

  const [selectedPackage, setSelectedPackage] = useState(0);
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [notes, setNotes] = useState("");
  const [showReviews, setShowReviews] = useState(false);

  if (!gameData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Game Tidak Ditemukan
          </h1>
          <Link href="/joki" className="text-[#FF9C01] hover:underline">
            Kembali ke Halaman Joki
          </Link>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    if (!userId || !password) {
      alert("Mohon lengkapi User ID dan Password terlebih dahulu");
      return;
    }

    // Redirect ke halaman invoice dengan parameter
    const params = new URLSearchParams({
      game: gameData.title,
      package: gameData.proJoki[selectedPackage].name,
      price: gameData.proJoki[selectedPackage].price.toString(),
      userId: userId,
      notes: notes || "",
    });

    router.push(`/invoice?${params.toString()}`);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
          i < rating ? "text-yellow-400" : "text-gray-600"
        }`}
      >
        ★
      </span>
    ));
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="px-6 xl:px-0">
        <div className="max-w-6xl mx-auto">
          <nav className="text-sm text-gray-400">
            <Link href="/" className="hover:text-[#FF9C01]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/joki" className="hover:text-[#FF9C01]">
              Joki
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{gameData.title}</span>
          </nav>
        </div>
      </div>

      <div className="px-6 xl:px-0">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Game Info */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="aspect-video relative rounded-lg overflow-hidden mb-4">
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

                {/* Rating Summary */}
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">{renderStars(5)}</div>
                    <span className="text-white font-semibold">4.8</span>
                    <span className="text-gray-400 text-sm">
                      ({gameData.reviews.length} ulasan)
                    </span>
                  </div>
                  <button
                    onClick={() => setShowReviews(!showReviews)}
                    className="text-[#FF9C01] text-sm hover:underline"
                  >
                    {showReviews ? "Sembunyikan" : "Lihat"} semua ulasan
                  </button>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="lg:col-span-2">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-bold text-white mb-6">
                  Form Pemesanan Joki
                </h2>

                {/* Cara Joki */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Cara Joki
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {gameData.caraNinja.map((cara, index) => (
                      <div key={index} className="bg-gray-700 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#FF9C01] text-black text-xs font-bold px-2 py-1 rounded">
                            {index + 1}
                          </span>
                          <span className="text-white text-sm">{cara}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* PRO Joki Packages */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Layanan
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {gameData.proJoki.map((pkg, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedPackage(index)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedPackage === index
                            ? "border-[#FF9C01] bg-[#FF9C01]/10"
                            : "border-gray-600 bg-gray-700 hover:border-gray-500"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Image
                            src={pkg.icon}
                            alt="Package Icon"
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                          <span className="text-white font-semibold text-sm">
                            {pkg.name}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input Fields */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      User ID / Username *
                    </label>
                    <input
                      type="text"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      placeholder="Masukkan User ID atau Username"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Password Akun *
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan Password Akun"
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Catatan Tambahan
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Target level, item yang diinginkan, atau catatan khusus lainnya..."
                      rows={4}
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Estimasi */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Info Pemesanan:
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {gameData.estimasi.map((est, index) => (
                      <div
                        key={index}
                        className="bg-gray-700 rounded-lg p-3 text-center"
                      >
                        <div className="text-[#FF9C01] font-semibold text-sm">
                          {est.time}
                        </div>
                        <div className="text-gray-400 text-xs">{est.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary & Button */}
                <div className="border-t border-gray-700 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-white font-semibold">
                        Total Pembayaran:
                      </div>
                      <div className="text-2xl font-bold text-[#FF9C01]">
                        {gameData.proJoki[selectedPackage].name}
                      </div>
                    </div>
                    <button
                      onClick={handleOrder}
                      disabled={!userId || !password}
                      className={`px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                        userId && password
                          ? "bg-[#FF9C01] text-black hover:bg-orange-600"
                          : "bg-gray-600 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      Pesan Sekarang
                    </button>
                  </div>
                  <p className="text-gray-400 text-xs">
                    * Pastikan semua data yang dimasukkan benar untuk
                    menghindari kesalahan dalam proses joki
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {showReviews && (
            <div className="mt-8 bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold text-white mb-6">
                Rating & Ulasan
              </h3>
              <div className="space-y-6">
                {gameData.reviews.map((review, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-700 pb-6 last:border-b-0"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[#FF9C01] rounded-full flex items-center justify-center">
                        <span className="text-black font-bold text-sm">
                          {review.user[0].toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-white font-semibold">
                            {review.user}
                          </span>
                          {review.verified && (
                            <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
                              Verified
                            </span>
                          )}
                          <span className="text-gray-400 text-sm">
                            {review.date}
                          </span>
                        </div>
                        <div className="flex mb-2">
                          {renderStars(review.rating)}
                        </div>
                        <p className="text-gray-300">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
