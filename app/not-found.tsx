import Link from "next/link";
import PublicLayout from "./(public)/layout";

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-5xl font-bold text-red-500 mb-4">404</h1>
        <p className="text-xl mb-6">Halaman tidak ditemukan.</p>
        <Link href="/">
          <span className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition cursor-pointer">
            Kembali ke Beranda
          </span>
        </Link>
      </div>
    </PublicLayout>
  );
}
