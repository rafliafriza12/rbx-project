"use client";
import Image from "next/image";
import Link from "next/link";
const AppFooter: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 mt-16">
      {/* Main footer content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <div className="inline-block  p-4 rounded-full mb-4">
            <Image
              src="/logo.png"
              alt="VeinStore Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
          <div className="text-2xl font-bold text-white tracking-wider">
            WWW.XXXXX.ID
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          {/* Games */}
          <div>
            <h3 className="text-white font-bold mb-4">Games</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  Mobile Legends
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Free Fire
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  PUBG Mobile
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Genshin Impact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Valorant
                </Link>
              </li>
            </ul>
          </div>

          {/* E-Sports */}
          <div>
            <h3 className="text-white font-bold mb-4">E-Sports</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  Tournament
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Live Streaming
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Team
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  News
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/cek-transaksi" className="hover:text-white">
                  Cek Transaksi
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Live Chat
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">About</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="#" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-bold mb-4">Social Media</h3>
            <div className="flex flex-col space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-xs">WhatsApp</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-400 text-xs">Instagram</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-400 text-xs">YouTube</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-gray-700 py-4">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 xxxx. All rights reserved. | Powered by xxxx Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
