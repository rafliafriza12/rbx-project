"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

interface OrderData {
  game: string;
  package: {
    name: string;
    price: number;
    icon: string;
  };
  userId: string;
  password: string;
  notes: string;
  estimatedDays: string;
  features: string[];
}

function InvoiceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Generate invoice number
  const invoiceNumber = `INV-${Date.now().toString().slice(-8)}`;
  const orderDate = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    // Get order data from URL params or localStorage
    const gameParam = searchParams.get("game");
    const packageParam = searchParams.get("package");
    const priceParam = searchParams.get("price");
    const userIdParam = searchParams.get("userId");
    const notesParam = searchParams.get("notes");

    if (gameParam && packageParam && priceParam) {
      setOrderData({
        game: gameParam,
        package: {
          name: packageParam,
          price: parseInt(priceParam),
          icon: "/robux.png",
        },
        userId: userIdParam || "",
        password: "***hidden***",
        notes: notesParam || "",
        estimatedDays: "1-3 Hari",
        features: getGameFeatures(gameParam),
      });
    }
  }, [searchParams]);

  const getGameFeatures = (game: string): string[] => {
    const features: { [key: string]: string[] } = {
      "Blox Fruits": [
        "Level Max",
        "Fruit Collection",
        "Quest Complete",
        "PvP Ready",
      ],
      "Anime Last Stand": [
        "Power Level Up",
        "Unit Collection",
        "Event Clear",
        "Ranking Up",
      ],
      "All Star Tower Defense X": [
        "Unit Farming",
        "Stage Clear",
        "Ranking Up",
        "Collection Complete",
      ],
      "The Strongest Battlegrounds": [
        "Rank Push",
        "Character Unlock",
        "Skill Mastery",
        "Combat Ready",
      ],
      "King Legacy": [
        "Level Grinding",
        "Devil Fruit Hunt",
        "PvP Rank",
        "Quest Complete",
      ],
      "Anime Defenders": [
        "Unit Upgrade",
        "Event Completion",
        "Gem Farming",
        "Defense Mastery",
      ],
    };
    return (
      features[game] || [
        "Service Complete",
        "Account Safe",
        "Fast Delivery",
        "24/7 Support",
      ]
    );
  };

  const paymentMethods = [
    { id: "dana", name: "DANA", icon: "/dana.png", fee: 0 },
    { id: "ovo", name: "OVO", icon: "/ovo.png", fee: 0 },
    { id: "gopay", name: "GoPay", icon: "/gopay.png", fee: 0 },
    { id: "shopee", name: "ShopeePay", icon: "/shopepay.png", fee: 0 },
    { id: "bca", name: "BCA Virtual Account", icon: "/virtual.png", fee: 2500 },
    {
      id: "mandiri",
      name: "Mandiri Virtual Account",
      icon: "/virtual.png",
      fee: 2500,
    },
    { id: "bni", name: "BNI Virtual Account", icon: "/virtual.png", fee: 2500 },
    { id: "alfamart", name: "Alfamart", icon: "/minimarket.png", fee: 3000 },
  ];

  const selectedPaymentMethod = paymentMethods.find(
    (method) => method.id === paymentMethod
  );
  const subtotal = orderData?.package.price || 0;
  const adminFee = selectedPaymentMethod?.fee || 0;
  const total = subtotal + adminFee;

  const handleCreateOrder = async () => {
    if (
      !orderData ||
      !paymentMethod ||
      !customerInfo.name ||
      !customerInfo.email
    ) {
      alert("Mohon lengkapi semua data yang diperlukan");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to payment page or show payment instructions
      alert(
        `Invoice berhasil dibuat!\nNomor Invoice: ${invoiceNumber}\nSilakan lakukan pembayaran sesuai instruksi yang akan dikirim ke email Anda.`
      );
      router.push("/payment-success");
    }, 2000);
  };

  if (!orderData) {
    return (
      <div className="min-h-screen  flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF9C01] mx-auto mb-4"></div>
          <p className="text-white">Memuat data pesanan...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="px-6 xl:px-0">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-[#FF9C01]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/joki" className="hover:text-[#FF9C01]">
              Joki
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Invoice</span>
          </nav>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">
              📄 Invoice Pemesanan
            </h1>
            <p className="text-gray-400">
              Konfirmasi detail pesanan dan lakukan pembayaran
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 xl:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Invoice Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Invoice Header */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">
                    VeinStore
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Professional Gaming Services
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Invoice #</div>
                  <div className="font-mono text-white font-semibold">
                    {invoiceNumber}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{orderDate}</div>
                </div>
              </div>

              {/* Order Details */}
              <div className="border-t border-gray-700 pt-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Detail Pesanan
                </h3>
                <div className="bg-gray-750 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-[#FF9C01] rounded-lg flex items-center justify-center">
                      <span className="text-black font-bold text-lg">🎮</span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">
                        {orderData.game}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Jasa Joki Gaming Premium
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Package:</span>
                      <span className="text-white ml-2">
                        {orderData.package.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">User ID:</span>
                      <span className="text-white ml-2">
                        {orderData.userId}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Estimasi:</span>
                      <span className="text-white ml-2">
                        {orderData.estimatedDays}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Status:</span>
                      <span className="text-yellow-400 ml-2">
                        Menunggu Pembayaran
                      </span>
                    </div>
                  </div>

                  {orderData.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <span className="text-gray-400 text-sm">Catatan:</span>
                      <p className="text-white text-sm mt-1">
                        {orderData.notes}
                      </p>
                    </div>
                  )}
                </div>

                {/* Features Included */}
                <div className="mb-4">
                  <h4 className="text-white font-semibold mb-2">
                    Yang Akan Anda Dapatkan:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {orderData.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="text-green-400">✓</span>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">
                Informasi Pemesan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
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
                    placeholder="Masukkan nama lengkap"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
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
                    placeholder="email@example.com"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    No. Telepon
                  </label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) =>
                      setCustomerInfo({
                        ...customerInfo,
                        phone: e.target.value,
                      })
                    }
                    placeholder="08xxxxxxxxxx"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    WhatsApp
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
                    placeholder="08xxxxxxxxxx"
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-[#FF9C01] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4">
                Metode Pembayaran
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      paymentMethod === method.id
                        ? "border-[#FF9C01] bg-[#FF9C01]/10"
                        : "border-gray-600 bg-gray-700 hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={method.icon}
                        alt={method.name}
                        width={32}
                        height={32}
                        className="object-contain"
                      />
                      <div className="text-left">
                        <div className="text-white font-medium text-sm">
                          {method.name}
                        </div>
                        {method.fee > 0 && (
                          <div className="text-gray-400 text-xs">
                            Fee: +Rp {method.fee.toLocaleString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-32">
              <h3 className="text-lg font-semibold text-white mb-4">
                Ringkasan Pesanan
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">
                    Rp {subtotal.toLocaleString()}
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
                <div className="border-t border-gray-700 pt-3">
                  <div className="flex justify-between">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-[#FF9C01] font-bold text-lg">
                      Rp {total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCreateOrder}
                disabled={
                  isLoading ||
                  !paymentMethod ||
                  !customerInfo.name ||
                  !customerInfo.email
                }
                className={`w-full py-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                  isLoading ||
                  !paymentMethod ||
                  !customerInfo.name ||
                  !customerInfo.email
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
                        • Proses joki dimulai setelah pembayaran dikonfirmasi
                      </li>
                      <li>• Progress dapat dipantau melalui WhatsApp</li>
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

export default function InvoicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-white">Loading...</div>
        </div>
      }
    >
      <InvoiceContent />
    </Suspense>
  );
}
