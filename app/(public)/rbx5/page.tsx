"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Rbx5Page() {
  const [robux, setRobux] = useState(500);
  const [selectedPayment, setSelectedPayment] = useState("");
  const [showEwalletOptions, setShowEwalletOptions] = useState(false);
  const [showQrisOptions, setShowQrisOptions] = useState(false);
  const [showVaOptions, setShowVaOptions] = useState(false);
  const [showMinimarketOptions, setShowMinimarketOptions] = useState(false);

  const sliderRef = useRef<HTMLInputElement>(null);
  const [thumbLeft, setThumbLeft] = useState("0px");

  const robuxPrice = 14000; // Price per 100 Robux
  const calcPrice = (r: number) => (r / 100) * robuxPrice;

  useEffect(() => {
    const updateThumb = () => {
      const slider = sliderRef.current;
      if (!slider) return;

      const percent = (robux - 100) / (1000 - 100); // Min 100, Max 1000
      const sliderWidth = slider.offsetWidth;
      const thumbWidth = 24;
      const offset = percent * (sliderWidth - thumbWidth);
      setThumbLeft(`${offset}px`);
    };

    updateThumb();
    window.addEventListener("resize", updateThumb);
    return () => window.removeEventListener("resize", updateThumb);
  }, [robux]);

  const robuxOptions = [100, 200, 300, 400, 500, 600, 700, 800, 1000];

  const ArrowIcon = ({ open }: { open: boolean }) => (
    <span
      className={`transition-transform duration-300 ${
        open ? "rotate-180" : ""
      }`}
    >
      ⌄
    </span>
  );

  return (
    <div className="px-5 xl:px-0">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">🎮 ROBUX 5 HARI</h1>
        <p className="text-gray-300 text-lg">
          Dapatkan Robux dengan pengiriman dalam 5 hari kerja dengan harga
          terjangkau
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Robux Calculator */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Image
              src="/robux.png"
              alt="Robux"
              width={24}
              height={24}
              className="invert"
            />
            Kalkulator Robux
          </h2>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {robuxOptions.map((option) => (
              <button
                key={option}
                onClick={() => setRobux(option)}
                className={`p-3 rounded-lg border transition-colors ${
                  robux === option
                    ? "border-[#FF9C01] bg-[#FF9C01]/10 text-[#FF9C01]"
                    : "border-gray-600 text-white hover:border-gray-500"
                }`}
              >
                <div className="text-sm font-semibold">{option} R$</div>
                <div className="text-xs text-gray-400">
                  Rp {calcPrice(option).toLocaleString("id-ID")}
                </div>
              </button>
            ))}
          </div>

          {/* Custom Slider */}
          <div className="mb-6">
            <label className="block text-white text-sm font-medium mb-2">
              Atau pilih jumlah custom:
            </label>
            <div className="relative">
              <input
                ref={sliderRef}
                type="range"
                min="100"
                max="1000"
                step="50"
                value={robux}
                onChange={(e) => setRobux(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>100 R$</span>
              <span>1000 R$</span>
            </div>
          </div>

          {/* Selected Amount Display */}
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-white text-lg font-bold">
                  {robux.toLocaleString("id-ID")} Robux
                </div>
                <div className="text-gray-400 text-sm">
                  Akan dikirim dalam 1-5 hari kerja
                </div>
              </div>
              <div className="text-right">
                <div className="text-[#FF9C01] text-xl font-bold">
                  Rp {calcPrice(robux).toLocaleString("id-ID")}
                </div>
                <div className="text-gray-400 text-sm">
                  ({robuxPrice.toLocaleString("id-ID")}/100 R$)
                </div>
              </div>
            </div>
          </div>

          {/* Username Input */}
          <div className="mb-6">
            <label className="block text-white text-sm font-medium mb-2">
              Username Roblox:
            </label>
            <input
              type="text"
              placeholder="Masukkan username Roblox kamu"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#FF9C01]"
            />
            <p className="text-xs text-gray-400 mt-1">
              Pastikan username benar. Robux akan dikirim ke akun ini.
            </p>
          </div>
        </div>

        {/* Right Side - Payment Methods */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            💳 Metode Pembayaran
          </h2>

          <div className="space-y-4">
            {/* E-Wallet */}
            <div className="border border-gray-600 rounded-lg">
              <button
                onClick={() => setShowEwalletOptions(!showEwalletOptions)}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-gray-700 transition-colors rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src="/ewalet.png"
                    alt="E-Wallet"
                    width={24}
                    height={24}
                    className="invert"
                  />
                  <span className="font-medium">E-Wallet</span>
                </div>
                <ArrowIcon open={showEwalletOptions} />
              </button>
              {showEwalletOptions && (
                <div className="border-t border-gray-600 p-4 space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <Image src="/dana.png" alt="DANA" width={24} height={24} />
                    <span className="text-white">DANA</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <Image
                      src="/gopay.png"
                      alt="GoPay"
                      width={24}
                      height={24}
                    />
                    <span className="text-white">GoPay</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <Image
                      src="/shopepay.png"
                      alt="ShopeePay"
                      width={24}
                      height={24}
                    />
                    <span className="text-white">ShopeePay</span>
                  </button>
                </div>
              )}
            </div>

            {/* QRIS */}
            <div className="border border-gray-600 rounded-lg">
              <button
                onClick={() => setShowQrisOptions(!showQrisOptions)}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-gray-700 transition-colors rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src="/qr.png"
                    alt="QRIS"
                    width={24}
                    height={24}
                    className="invert"
                  />
                  <span className="font-medium">QRIS</span>
                </div>
                <ArrowIcon open={showQrisOptions} />
              </button>
              {showQrisOptions && (
                <div className="border-t border-gray-600 p-4">
                  <div className="text-white text-sm">
                    Scan QR Code untuk pembayaran instant
                  </div>
                </div>
              )}
            </div>

            {/* Virtual Account */}
            <div className="border border-gray-600 rounded-lg">
              <button
                onClick={() => setShowVaOptions(!showVaOptions)}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-gray-700 transition-colors rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src="/virtual.png"
                    alt="Virtual Account"
                    width={24}
                    height={24}
                    className="invert"
                  />
                  <span className="font-medium">Virtual Account</span>
                </div>
                <ArrowIcon open={showVaOptions} />
              </button>
              {showVaOptions && (
                <div className="border-t border-gray-600 p-4 space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">BCA Virtual Account</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">BNI Virtual Account</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">BRI Virtual Account</span>
                  </button>
                </div>
              )}
            </div>

            {/* Minimarket */}
            <div className="border border-gray-600 rounded-lg">
              <button
                onClick={() => setShowMinimarketOptions(!showMinimarketOptions)}
                className="w-full p-4 flex items-center justify-between text-white hover:bg-gray-700 transition-colors rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src="/minimarket.png"
                    alt="Minimarket"
                    width={24}
                    height={24}
                    className="invert"
                  />
                  <span className="font-medium">Minimarket</span>
                </div>
                <ArrowIcon open={showMinimarketOptions} />
              </button>
              {showMinimarketOptions && (
                <div className="border-t border-gray-600 p-4 space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Indomaret</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors">
                    <span className="text-white">Alfamart</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-white font-semibold mb-3">
              Ringkasan Pesanan:
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-300">{robux} Robux</span>
                <span className="text-white">
                  Rp {calcPrice(robux).toLocaleString("id-ID")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Biaya Admin</span>
                <span className="text-white">Gratis</span>
              </div>
              <hr className="border-gray-600" />
              <div className="flex justify-between font-semibold">
                <span className="text-white">Total</span>
                <span className="text-[#FF9C01]">
                  Rp {calcPrice(robux).toLocaleString("id-ID")}
                </span>
              </div>
            </div>
          </div>

          {/* Order Button */}
          <button className="w-full bg-[#FF9C01] hover:bg-[#FF9C01]/80 text-white font-bold py-4 px-6 rounded-lg mt-6 transition-colors">
            Beli Sekarang
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">⏰</span>
            </div>
            <h3 className="text-white font-semibold">Proses 1-5 Hari</h3>
          </div>
          <p className="text-gray-300 text-sm">
            Robux akan diproses dan dikirim ke akun kamu dalam waktu 1-5 hari
            kerja setelah pembayaran dikonfirmasi.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">🔒</span>
            </div>
            <h3 className="text-white font-semibold">100% Aman</h3>
          </div>
          <p className="text-gray-300 text-sm">
            Semua transaksi dilakukan dengan metode yang aman dan terpercaya.
            Akun kamu tidak akan terkena ban.
          </p>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">💬</span>
            </div>
            <h3 className="text-white font-semibold">Customer Support</h3>
          </div>
          <p className="text-gray-300 text-sm">
            Tim support kami siap membantu 24/7 untuk memastikan pengalaman
            terbaik dalam berbelanja.
          </p>
        </div>
      </div>
    </div>
  );
}
