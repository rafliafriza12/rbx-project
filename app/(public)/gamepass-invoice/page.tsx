"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

interface GamepassOrderData {
  game: string;
  package: string;
  price: number;
  gamepassId: string;
  quantity: number;
}

function GamepassInvoiceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [orderData, setOrderData] = useState<GamepassOrderData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    robloxUsername: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Generate invoice number
  const invoiceNumber = `GP-${Date.now().toString().slice(-8)}`;
  const orderDate = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    // Get order data from URL params
    const gameParam = searchParams.get("game");
    const packageParam = searchParams.get("package");
    const priceParam = searchParams.get("price");
    const gamepassIdParam = searchParams.get("gamepassId");
    const quantityParam = searchParams.get("quantity");

    if (
      gameParam &&
      packageParam &&
      priceParam &&
      gamepassIdParam &&
      quantityParam
    ) {
      setOrderData({
        game: gameParam,
        package: packageParam,
        price: parseInt(priceParam),
        gamepassId: gamepassIdParam,
        quantity: parseInt(quantityParam),
      });
    }
  }, [searchParams]);

  const paymentMethods = [
    { id: "dana", name: "DANA", icon: "/dana.png", fee: 1000 },
    { id: "ovo", name: "OVO", icon: "/gopay.png", fee: 1000 },
    { id: "gopay", name: "GoPay", icon: "/gopay.png", fee: 1000 },
    { id: "shopee", name: "ShopeePay", icon: "/shopepay.png", fee: 1000 },
    { id: "bca", name: "BCA Virtual Account", icon: "/virtual.png", fee: 2000 },
    { id: "bni", name: "BNI Virtual Account", icon: "/virtual.png", fee: 2000 },
    { id: "bri", name: "BRI Virtual Account", icon: "/virtual.png", fee: 2000 },
    { id: "alfamart", name: "Alfamart", icon: "/minimarket.png", fee: 2500 },
  ];

  const selectedPaymentMethod = paymentMethods.find(
    (method) => method.id === paymentMethod
  );
  const adminFee = selectedPaymentMethod?.fee || 0;
  const totalPrice = orderData ? orderData.price + adminFee : 0;

  const handleCreateOrder = () => {
    if (
      !paymentMethod ||
      !customerInfo.name ||
      !customerInfo.email ||
      !customerInfo.robloxUsername
    ) {
      alert("Mohon lengkapi semua data yang diperlukan");
      return;
    }

    setIsLoading(true);

    // Simulate order creation
    setTimeout(() => {
      setIsLoading(false);
      router.push(`/payment-success?type=gamepass&invoice=${invoiceNumber}`);
    }, 2000);
  };

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF9C01] mx-auto mb-4"></div>
          <p className="text-white">Loading order data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen ">
        <div className="px-6 xl:px-0">
          {/* Header */}
          <nav className="text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#FF9C01]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/gamepass" className="hover:text-[#FF9C01]">
              Gamepass
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Invoice</span>
          </nav>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              🧾 Invoice Game Pass
            </h1>
            <p className="text-gray-400">
              Lengkapi data dan pilih metode pembayaran untuk menyelesaikan
              pesanan
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-32">
                <h3 className="text-lg font-bold text-white mb-4">
                  📋 Ringkasan Pesanan
                </h3>

                <div className="space-y-4">
                  <div className="border-b border-gray-700 pb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Invoice</span>
                      <span className="text-[#FF9C01] font-mono">
                        {invoiceNumber}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Tanggal</span>
                      <span className="text-white">{orderDate}</span>
                    </div>
                  </div>

                  <div className="border-b border-gray-700 pb-4">
                    <h4 className="text-white font-semibold mb-2">
                      {orderData.game}
                    </h4>
                    <p className="text-gray-400 text-sm mb-2">
                      {orderData.package}
                    </p>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Quantity</span>
                      <span className="text-white">{orderData.quantity}x</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="text-white">
                        Rp {orderData.price.toLocaleString()}
                      </span>
                    </div>
                    {adminFee > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Biaya Admin</span>
                        <span className="text-white">
                          Rp {adminFee.toLocaleString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-bold border-t border-gray-700 pt-2">
                      <span className="text-white">Total</span>
                      <span className="text-[#FF9C01]">
                        Rp {totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Information */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">
                  👤 Informasi Pelanggan
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          name: e.target.value,
                        })
                      }
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          email: e.target.value,
                        })
                      }
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      No. WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={customerInfo.whatsapp}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          whatsapp: e.target.value,
                        })
                      }
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Username Roblox *
                    </label>
                    <input
                      type="text"
                      value={customerInfo.robloxUsername}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          robloxUsername: e.target.value,
                        })
                      }
                      className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                      placeholder="RobloxUsername123"
                    />
                  </div>
                </div>

                <div className="mt-4 p-4 bg-blue-600/20 rounded-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-blue-400 text-sm">ℹ️</span>
                    <div className="text-blue-300 text-xs">
                      <strong>Penting:</strong> Pastikan username Roblox yang
                      dimasukkan benar dan account tidak di-private. Game pass
                      akan dikirim langsung ke account Roblox Anda.
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-bold text-white mb-4">
                  💳 Metode Pembayaran
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${
                        paymentMethod === method.id
                          ? "border-[#FF9C01] bg-orange-500/10"
                          : "border-gray-600 hover:border-gray-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                        <Image
                          src={method.icon}
                          alt={method.name}
                          width={24}
                          height={24}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm">
                          {method.name}
                        </div>
                        <div className="text-gray-400 text-xs">
                          +Rp {method.fee.toLocaleString()} biaya admin
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          paymentMethod === method.id
                            ? "border-[#FF9C01] bg-[#FF9C01]"
                            : "border-gray-500"
                        }`}
                      >
                        {paymentMethod === method.id && (
                          <div className="w-2 h-2 bg-black rounded-full mx-auto mt-0.5"></div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleCreateOrder}
                disabled={
                  isLoading ||
                  !paymentMethod ||
                  !customerInfo.name ||
                  !customerInfo.email ||
                  !customerInfo.robloxUsername
                }
                className={`w-full py-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  isLoading ||
                  !paymentMethod ||
                  !customerInfo.name ||
                  !customerInfo.email ||
                  !customerInfo.robloxUsername
                    ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                    : "bg-[#FF9C01] text-black hover:bg-orange-600"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                    Memproses...
                  </div>
                ) : (
                  "Buat Pesanan & Bayar"
                )}
              </button>

              <div className="mt-4 p-4 bg-blue-600/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <span className="text-blue-400 text-sm">ℹ️</span>
                  <div className="text-blue-300 text-xs">
                    <div className="font-semibold mb-1">Informasi Penting:</div>
                    <ul className="space-y-1">
                      <li>• Pembayaran harus selesai dalam 24 jam</li>
                      <li>
                        • Game pass akan aktif 5-15 menit setelah pembayaran
                        dikonfirmasi
                      </li>
                      <li>• Jika ada kendala, hubungi customer service kami</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Cek Transaksi Link */}
              <div className="mt-4 text-center">
                <p className="text-gray-400 text-sm mb-2">
                  Sudah pernah pesan sebelumnya?
                </p>
                <Link
                  href="/cek-transaksi"
                  className="text-[#FF9C01] hover:text-orange-400 text-sm font-semibold underline"
                >
                  🔍 Cek Status Transaksi Lama
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function GamepassInvoicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-white">Loading...</div>
        </div>
      }
    >
      <GamepassInvoiceContent />
    </Suspense>
  );
}
