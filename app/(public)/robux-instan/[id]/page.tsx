"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function RobuxInstanDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("");

  const robuxPackages = [
    { id: 1, amount: 400, price: 5000, discount: null },
    { id: 2, amount: 800, price: 10000, discount: null },
    { id: 3, amount: 1700, price: 20000, discount: "10%" },
    { id: 4, amount: 4500, price: 50000, discount: "15%" },
    { id: 5, amount: 10000, price: 100000, discount: "20%" },
    { id: 6, amount: 22500, price: 200000, discount: "25%" },
  ];

  const paymentMethods = [
    { id: "dana", name: "DANA", image: "/dana.png" },
    { id: "gopay", name: "GoPay", image: "/gopay.png" },
    { id: "shopee", name: "ShopeePay", image: "/shopepay.png" },
    { id: "bank", name: "Transfer Bank", image: "/virtual.png" },
    { id: "minimarket", name: "Minimarket", image: "/minimarket.png" },
  ];

  const packageData = robuxPackages.find(
    (pkg) => pkg.id === parseInt(params.id as string)
  );

  if (!packageData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-400 mb-4">
            Paket Tidak Ditemukan
          </h1>
          <Link href="/robux-instan">
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold">
              Kembali ke Robux Instan
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    if (!username.trim()) {
      alert("Silakan masukkan username Roblox!");
      return;
    }
    if (!selectedPayment) {
      alert("Silakan pilih metode pembayaran!");
      return;
    }

    // Redirect ke halaman invoice dengan data pesanan
    router.push(
      `/invoice?type=robux&package=${packageData.id}&username=${username}&payment=${selectedPayment}`
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/robux-instan"
            className="text-yellow-400 hover:underline"
          >
            Robux Instan
          </Link>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-white">
            {packageData.amount.toLocaleString()} Robux
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Package Info */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-center mb-6">
              {packageData.discount && (
                <div className="bg-red-500 text-white px-3 py-1 rounded text-sm font-bold mb-3 inline-block">
                  DISKON {packageData.discount}
                </div>
              )}
              <Image
                src="/robux.png"
                alt="Robux"
                width={120}
                height={120}
                className="mx-auto mb-4"
              />
              <h1 className="text-3xl font-bold text-yellow-400 mb-2">
                {packageData.amount.toLocaleString()} Robux
              </h1>
              <p className="text-4xl font-bold text-green-400">
                Rp {packageData.price.toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm mt-2">
                ~Rp {Math.round(packageData.price / packageData.amount)} per
                Robux
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image src="/rocket.png" alt="Fast" width={24} height={24} />
                <span className="text-green-400">Proses 1-5 menit</span>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/verify.png" alt="Safe" width={24} height={24} />
                <span className="text-blue-400">100% Aman & Terpercaya</span>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/jempol.png" alt="Support" width={24} height={24} />
                <span className="text-purple-400">Support 24/7</span>
              </div>
            </div>
          </div>

          {/* Order Form */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-2xl font-bold text-yellow-400 mb-6">
              Form Pemesanan
            </h2>

            {/* Username Input */}
            <div className="mb-6">
              <label className="block text-white font-bold mb-2">
                Username Roblox <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username Roblox"
                className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-yellow-400 focus:outline-none"
              />
              <p className="text-gray-400 text-sm mt-2">
                Pastikan username benar dan dapat menerima Robux
              </p>
            </div>

            {/* Payment Method */}
            <div className="mb-6">
              <label className="block text-white font-bold mb-3">
                Metode Pembayaran <span className="text-red-400">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`cursor-pointer p-3 rounded-lg border transition-all ${
                      selectedPayment === method.id
                        ? "border-yellow-400 bg-yellow-400 bg-opacity-10"
                        : "border-gray-600 hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={method.image}
                        alt={method.name}
                        width={30}
                        height={30}
                      />
                      <span className="text-white text-sm font-medium">
                        {method.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-700 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-yellow-400 mb-3">
                Ringkasan Pesanan
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-300">Paket:</span>
                  <span className="text-white">
                    {packageData.amount.toLocaleString()} Robux
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Username:</span>
                  <span className="text-white">{username || "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Pembayaran:</span>
                  <span className="text-white">
                    {selectedPayment
                      ? paymentMethods.find((p) => p.id === selectedPayment)
                          ?.name
                      : "-"}
                  </span>
                </div>
                <hr className="border-gray-600" />
                <div className="flex justify-between font-bold">
                  <span className="text-yellow-400">Total:</span>
                  <span className="text-green-400">
                    Rp {packageData.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Button */}
            <button
              onClick={handleOrder}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold py-4 px-6 rounded-lg hover:from-yellow-400 hover:to-orange-400 transition-all text-lg"
            >
              Pesan Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
