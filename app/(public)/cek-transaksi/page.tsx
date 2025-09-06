"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Transaction {
  id: string;
  invoiceNumber: string;
  orderNumber: string;
  game: string;
  package: string;
  price: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  paymentMethod: string;
  orderDate: string;
  completedDate?: string;
  customerInfo: {
    name: string;
    email: string;
    userId: string;
  };
  progress: {
    percentage: number;
    description: string;
    estimatedCompletion: string;
  };
  notes?: string;
}

// Mock data untuk demo
const mockTransactions: Transaction[] = [
  {
    id: "TXN-12345678",
    invoiceNumber: "INV-12345678",
    orderNumber: "ORD-12345678",
    game: "Blox Fruits",
    package: "Rp. 300.000",
    price: 300000,
    status: "processing",
    paymentMethod: "DANA",
    orderDate: "2025-09-03",
    customerInfo: {
      name: "John Doe",
      email: "john@example.com",
      userId: "BloxMaster123",
    },
    progress: {
      percentage: 65,
      description: "Sedang farming level dan mengumpulkan fruit",
      estimatedCompletion: "2025-09-05",
    },
    notes: "Target level 2450, butuh Dragon Fruit",
  },
  {
    id: "TXN-87654321",
    invoiceNumber: "INV-87654321",
    orderNumber: "ORD-87654321",
    game: "Anime Last Stand",
    package: "Rp. 250.000",
    price: 250000,
    status: "completed",
    paymentMethod: "GoPay",
    orderDate: "2025-09-01",
    completedDate: "2025-09-03",
    customerInfo: {
      name: "Jane Smith",
      email: "jane@example.com",
      userId: "AnimeGirl456",
    },
    progress: {
      percentage: 100,
      description:
        "Semua target tercapai! Power level maksimal dan unit collection lengkap.",
      estimatedCompletion: "Selesai",
    },
  },
  {
    id: "TXN-11223344",
    invoiceNumber: "INV-11223344",
    orderNumber: "ORD-11223344",
    game: "The Strongest Battlegrounds",
    package: "Rp. 400.000",
    price: 400000,
    status: "pending",
    paymentMethod: "BCA Virtual Account",
    orderDate: "2025-09-05",
    customerInfo: {
      name: "Mike Johnson",
      email: "mike@example.com",
      userId: "FighterPro789",
    },
    progress: {
      percentage: 0,
      description: "Menunggu konfirmasi pembayaran",
      estimatedCompletion: "Menunggu pembayaran",
    },
    notes: "Target rank Hero, unlock semua character",
  },
];

export default function CekTransaksiPage() {
  const [searchId, setSearchId] = useState("");
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    if (!searchId.trim()) {
      alert("Mohon masukkan ID Invoice atau ID Transaksi");
      return;
    }

    setLoading(true);
    setNotFound(false);
    setTransaction(null);

    // Simulate API call
    setTimeout(() => {
      const found = mockTransactions.find(
        (txn) =>
          txn.id.toLowerCase() === searchId.toLowerCase() ||
          txn.invoiceNumber.toLowerCase() === searchId.toLowerCase() ||
          txn.orderNumber.toLowerCase() === searchId.toLowerCase()
      );

      setLoading(false);
      if (found) {
        setTransaction(found);
      } else {
        setNotFound(true);
      }
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-400 bg-yellow-400/20";
      case "processing":
        return "text-blue-400 bg-blue-400/20";
      case "completed":
        return "text-green-400 bg-green-400/20";
      case "cancelled":
        return "text-red-400 bg-red-400/20";
      default:
        return "text-gray-400 bg-gray-400/20";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Menunggu Pembayaran";
      case "processing":
        return "Sedang Diproses";
      case "completed":
        return "Selesai";
      case "cancelled":
        return "Dibatalkan";
      default:
        return status;
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage === 0) return "bg-gray-600";
    if (percentage < 50) return "bg-yellow-500";
    if (percentage < 100) return "bg-blue-500";
    return "bg-green-500";
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-6 xl:px-0">
        <nav className="text-sm text-gray-400 mb-6">
          <Link href="/" className="hover:text-[#FF9C01]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white">Cek Transaksi</span>
        </nav>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            🔍 Cek Status Transaksi
          </h1>
          <p className="text-gray-400">
            Masukkan ID Invoice atau ID Transaksi untuk melihat status pesanan
            Anda
          </p>
        </div>
      </div>

      <div className="px-6 xl:px-0">
        {/* Search Form */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Masukkan ID Invoice (INV-xxxxxxxx) atau ID Transaksi (TXN-xxxxxxxx)"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                loading
                  ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                  : "bg-[#FF9C01] text-black hover:bg-orange-600 transform hover:scale-105"
              }`}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                  Mencari...
                </div>
              ) : (
                "Cek Status"
              )}
            </button>
          </div>

          {/* Sample IDs */}
          <div className="mt-4 p-4 bg-blue-600/20 rounded-lg">
            <p className="text-blue-300 text-sm mb-2">
              💡 <strong>Contoh ID untuk testing:</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button
                onClick={() => setSearchId("TXN-12345678")}
                className="text-left text-blue-400 hover:text-blue-300 font-mono"
              >
                TXN-12345678 (Processing)
              </button>
              <button
                onClick={() => setSearchId("INV-87654321")}
                className="text-left text-green-400 hover:text-green-300 font-mono"
              >
                INV-87654321 (Completed)
              </button>
              <button
                onClick={() => setSearchId("ORD-11223344")}
                className="text-left text-yellow-400 hover:text-yellow-300 font-mono"
              >
                ORD-11223344 (Pending)
              </button>
            </div>
          </div>
        </div>

        {/* Not Found Message */}
        {notFound && (
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-400 text-2xl">❌</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Transaksi Tidak Ditemukan
            </h3>
            <p className="text-gray-400 mb-4">
              ID yang Anda masukkan tidak ditemukan dalam sistem kami.
            </p>
            <div className="text-sm text-gray-400">
              <p>
                Pastikan ID yang dimasukkan benar atau hubungi customer service:
              </p>
              <div className="flex justify-center gap-4 mt-2">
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
        )}

        {/* Transaction Details */}
        {transaction && (
          <div className="space-y-6">
            {/* Transaction Header */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {transaction.game}
                  </h2>
                  <p className="text-gray-400">Jasa Joki Gaming Premium</p>
                </div>
                <div className="text-right">
                  <div
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                      transaction.status
                    )}`}
                  >
                    {getStatusText(transaction.status)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    ID Transaksi
                  </h4>
                  <p className="font-mono text-[#FF9C01] text-sm">
                    {transaction.id}
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Invoice</h4>
                  <p className="font-mono text-[#FF9C01] text-sm">
                    {transaction.invoiceNumber}
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Order</h4>
                  <p className="font-mono text-[#FF9C01] text-sm">
                    {transaction.orderNumber}
                  </p>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">
                📊 Progress Joki
              </h3>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-white font-semibold">
                    {transaction.progress.percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(
                      transaction.progress.percentage
                    )}`}
                    style={{ width: `${transaction.progress.percentage}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-gray-700 rounded-lg p-4">
                <p className="text-white text-sm mb-2">
                  {transaction.progress.description}
                </p>
                <div className="text-xs text-gray-400">
                  Estimasi selesai:{" "}
                  <span className="text-[#FF9C01]">
                    {transaction.progress.estimatedCompletion}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Order Info */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">
                  📦 Detail Pesanan
                </h3>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Package</span>
                    <span className="text-white font-semibold">
                      {transaction.package}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total</span>
                    <span className="text-[#FF9C01] font-bold">
                      Rp {transaction.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Pembayaran</span>
                    <span className="text-white">
                      {transaction.paymentMethod}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tanggal Order</span>
                    <span className="text-white">
                      {new Date(transaction.orderDate).toLocaleDateString(
                        "id-ID"
                      )}
                    </span>
                  </div>
                  {transaction.completedDate && (
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tanggal Selesai</span>
                      <span className="text-green-400">
                        {new Date(transaction.completedDate).toLocaleDateString(
                          "id-ID"
                        )}
                      </span>
                    </div>
                  )}
                </div>

                {transaction.notes && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <h4 className="text-white font-semibold mb-2">Catatan</h4>
                    <p className="text-gray-300 text-sm">{transaction.notes}</p>
                  </div>
                )}
              </div>

              {/* Customer Info */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">
                  👤 Info Pelanggan
                </h3>

                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400 text-sm">Nama</span>
                    <p className="text-white">
                      {transaction.customerInfo.name}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Email</span>
                    <p className="text-white">
                      {transaction.customerInfo.email}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">User ID Game</span>
                    <p className="text-[#FF9C01] font-mono">
                      {transaction.customerInfo.userId}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2">
                  {transaction.status === "pending" && (
                    <button className="w-full bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors">
                      Bayar Sekarang
                    </button>
                  )}

                  <button className="w-full border border-gray-600 text-white py-2 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
                    Hubungi Support
                  </button>

                  {transaction.status === "completed" && (
                    <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                      Beri Rating
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">
                📅 Timeline Pesanan
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-white font-semibold">Pesanan Dibuat</p>
                    <p className="text-gray-400 text-sm">
                      {new Date(transaction.orderDate).toLocaleDateString(
                        "id-ID"
                      )}
                    </p>
                  </div>
                </div>

                {transaction.status !== "pending" && (
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-white font-semibold">
                        Pembayaran Dikonfirmasi
                      </p>
                      <p className="text-gray-400 text-sm">
                        Proses joki dimulai
                      </p>
                    </div>
                  </div>
                )}

                {transaction.status === "processing" && (
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 animate-pulse"></div>
                    <div>
                      <p className="text-white font-semibold">
                        Sedang Diproses
                      </p>
                      <p className="text-gray-400 text-sm">
                        {transaction.progress.description}
                      </p>
                    </div>
                  </div>
                )}

                {transaction.status === "completed" && (
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                    <div>
                      <p className="text-white font-semibold">
                        Pesanan Selesai
                      </p>
                      <p className="text-gray-400 text-sm">
                        {transaction.completedDate &&
                          new Date(
                            transaction.completedDate
                          ).toLocaleDateString("id-ID")}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
