"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PaymentSuccessPage() {
  const [orderNumber] = useState(`ORD-${Date.now().toString().slice(-8)}`);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Success Message */}
        <h1 className="text-2xl font-bold text-white mb-4">
          🎉 Pesanan Berhasil Dibuat!
        </h1>

        <p className="text-gray-300 mb-6">
          Terima kasih! Pesanan joki Anda telah berhasil dibuat dan menunggu
          pembayaran.
        </p>

        {/* Order Details */}
        <div className="bg-gray-700 rounded-lg p-4 mb-6">
          <div className="text-sm text-gray-400 mb-1">Nomor Pesanan</div>
          <div className="font-mono text-[#FF9C01] font-bold text-lg">
            {orderNumber}
          </div>
        </div>

        {/* Next Steps */}
        <div className="text-left mb-6">
          <h3 className="text-white font-semibold mb-3">
            Langkah Selanjutnya:
          </h3>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              <span>Instruksi pembayaran dikirim ke email Anda</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-400">⏳</span>
              <span>Lakukan pembayaran dalam 24 jam</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-400">📱</span>
              <span>Tim kami akan menghubungi Anda via WhatsApp</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-purple-400">🎮</span>
              <span>Proses joki dimulai setelah pembayaran konfirmasi</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/cek-transaksi"
            className="w-full bg-[#FF9C01] text-black py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors inline-block"
          >
            Cek Status Pesanan
          </Link>

          <Link
            href="/joki"
            className="w-full border border-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors inline-block"
          >
            Pesan Joki Lainnya
          </Link>
        </div>

        {/* Auto Redirect Info */}
        {countdown > 0 && (
          <p className="text-gray-400 text-xs mt-4">
            Otomatis kembali ke halaman utama dalam {countdown} detik...
          </p>
        )}

        {countdown === 0 && (
          <div className="mt-4">
            <Link href="/" className="text-[#FF9C01] text-sm hover:underline">
              Kembali ke Beranda
            </Link>
          </div>
        )}

        {/* Support Info */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <p className="text-gray-400 text-xs mb-2">Butuh bantuan?</p>
          <div className="flex justify-center gap-4 text-xs">
            <a
              href="https://wa.me/6281234567890"
              className="text-green-400 hover:underline"
            >
              📞 WhatsApp
            </a>
            <a
              href="mailto:support@veinstore.com"
              className="text-blue-400 hover:underline"
            >
              📧 Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
