"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

const AppHeader: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [activePath, setActivePath] = useState(() => {
    if (pathname === "/") return "home";
    if (pathname === "/rbx5") return "robux5";
    if (pathname === "/robux-instan") return "robux-instan";
    if (pathname === "/gamepass") return "gamepass";
    if (pathname === "/joki") return "joki";
    if (pathname === "/cek-transaksi") return "cek-transaksi";
    if (pathname === "/leaderboard") return "leaderboard";
    return "";
  });

  useEffect(() => {
    if (pathname === "/") setActivePath("home");
    else if (pathname === "/rbx5") setActivePath("robux5");
    else if (pathname === "/robux-instan") setActivePath("robux-instan");
    else if (pathname === "/gamepass") setActivePath("gamepass");
    else if (pathname === "/joki") setActivePath("joki");
    else if (pathname === "/cek-transaksi") setActivePath("cek-transaksi");
    else if (pathname === "/leaderboard") setActivePath("leaderboard");
    else setActivePath("");
  }, [pathname]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="bg-gray-800/50  backdrop-blur-[4px] border-b border-gray-700 sticky z-[100] top-0 text-white">
      {/* Main navigation */}
      <div className="flex flex-col gap-3 items-center px-6 xl:px-0 py-3 max-w-6xl mx-auto">
        <div className="flex items-center gap-8 w-full">
          <Image
            src="/logo.png"
            alt="VeinStore Logo"
            width={40}
            height={40}
            className="object-contain"
          />

          <div className="hidden md:flex items-center bg-gray-700 rounded-lg px-3 py-2 w-full">
            <svg
              className="w-4 h-4 text-gray-400 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Cari Game, Item, atau Kategori..."
              className="bg-transparent text-white placeholder-gray-400 w-full focus:outline-none"
            />
          </div>

          {/* Right Menu */}
          <div className="flex h-full items-center gap-5">
            <Link
              href="/id-id/sign-in"
              className="relative inline-flex h-full items-center gap-2 text-sm font-medium"
            >
              <div className="relative size-5">
                <svg
                  className="w-full h-full fill-white"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <span className="text-white text-sm font-medium">Masuk</span>
            </Link>
            <Link
              href="/sign-up"
              className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg text-white text-sm font-medium transition-colors"
            >
              Daftar
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative z-50 p-2 rounded-lg hover:bg-gray-700/50 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out ${
                    isMenuOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out mt-1 ${
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ease-in-out mt-1 ${
                    isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Left menu for mobile and desktop */}
        <div className="hidden sm:flex h-10 items-center gap-8 w-full">
          {/* Left Menu */}
          <div className="flex w-full h-full justify-center items-center gap-8">
            <Link
              href="/"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "home"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  className="w-full h-full"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* House roof */}
                  <path
                    d="M3 12l9-9 9 9"
                    stroke={activePath === "home" ? "#FF9C01" : "white"}
                    fill="none"
                  />
                  {/* House body */}
                  <path
                    d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"
                    stroke={activePath === "home" ? "#FF9C01" : "white"}
                    fill="none"
                  />
                  {/* Door */}
                  <path
                    d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"
                    stroke={activePath === "home" ? "#FF9C01" : "white"}
                    fill="none"
                  />
                  {/* Chimney */}
                  <rect
                    x="15"
                    y="5"
                    width="2"
                    height="4"
                    stroke={activePath === "home" ? "#FF9C01" : "white"}
                    fill="none"
                  />
                </svg>
              </div>
              <span
                className={
                  activePath === "home" ? `text-[#FF9C01]` : `text-white `
                }
              >
                Beranda
              </span>
            </Link>
            <Link
              href="/rbx5"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "robux5"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_52">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_52)">
                    <g
                      transform="matrix(1,0,0,1,365.85,160.38)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux5"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-105.15,151.61c56.18,-17.34 110.24,-74.58 98.03,-145.66"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,256,256)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux5"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M18.983,173.862c99.98,-33.9 183.98,-145.82 183.98,-173.86c0,-20.51 -11.11,-27.23 -28.19,-16.59c-84.91,47.39 -183.32,127.13 -184.78,166.89c-.85,23.66 6.83,32.78 28.99,23.56z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,200.96,256)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux5"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-167.96,105.62c37.93,-18.21 100.63,-65.68 167.96,-105.62c11.83,-7.01 23.13,-3.34 23.15,15.84 .12,103.89 -140.3,161.82 -172.32,103.84 -11.65,-21.06 -32.7,-19.41 -18.79,-14.06z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,230.02,366.25)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux5"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-127.32,-186.25c40.99,0 113.64,29.8 151.38,74.83 11.46,13.7 17.28,20.42 18.78,26.83 4.95,21.12 -8.93,32.32 -24.89,25.35 -28.63,-12.5 -86.52,-32.61 -127.48,-32.87 -57.35,-0.36 -73.71,9.62 -83.83,24.52 -12.05,17.75 -30.97,20.19 -35.99,3.73 -4.54,-14.89 6.97,-36.3 20.74,-50.71 26.88,-28.13 63.32,-43.49 102.6,-41.85 -7.01,-9.86 -14.74,-19.06 -21.31,-29.83z"
                      />
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "robux5" ? `text-[#FF9C01]` : `text-white `
                }
              >
                Robux 5 Hari
              </span>
            </Link>

            <Link
              href="/robux-instan"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "robux-instan"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_62">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_62)">
                    <g
                      transform="matrix(1,0,0,1,256,256)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux-instan"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-128,0c0,-70.69 57.31,-128 128,-128c70.69,0 128,57.31 128,128c0,70.69 -57.31,128 -128,128c-70.69,0 -128,-57.31 -128,-128z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,197.96,271.45)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux-instan"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M1.45,-116.16c15.07,50.2 46.4,90.27 75.6,91.15"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,256,235.84)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "robux-instan"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-59.2,-122.34c-18.51,37.58 -25.11,90.85 0,122.34c25.11,31.49 41.69,31.49 59.2,0c17.51,-31.49 18.51,-84.76 0,-122.34c-18.51,-37.58 -41.69,-37.58 -59.2,0z"
                      />
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "robux-instan"
                    ? `text-[#FF9C01]`
                    : `text-white `
                }
              >
                Robux Instan
              </span>
            </Link>

            <Link
              href="/gamepass"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "gamepass"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_72">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_72)">
                    <g
                      transform="matrix(1,0,0,1,256,297.74)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "gamepass"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-214.26,-65.74c32.54,-11.56 72.14,-21.84 128,-21.84c55.86,0 95.46,10.28 128,21.84c42.72,15.17 58.26,39.99 58.26,65.74c0,25.75 -15.54,50.57 -58.26,65.74c-32.54,11.56 -72.14,21.84 -128,21.84c-55.86,0 -95.46,-10.28 -128,-21.84c-42.72,-15.17 -58.26,-39.99 -58.26,-65.74c0,-25.75 15.54,-50.57 58.26,-65.74z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,256,218.26)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "gamepass"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-214.26,-145.22c32.54,-11.56 72.14,-21.84 128,-21.84c55.86,0 95.46,10.28 128,21.84c42.72,15.17 58.26,39.99 58.26,65.74c0,25.75 -15.54,50.57 -58.26,65.74c-32.54,11.56 -72.14,21.84 -128,21.84c-55.86,0 -95.46,-10.28 -128,-21.84c-42.72,-15.17 -58.26,-39.99 -58.26,-65.74c0,-25.75 15.54,-50.57 58.26,-65.74z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,197.74,297.74)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "gamepass"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-156,65.74c0,-25.75 15.54,-50.57 58.26,-65.74"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,197.74,218.26)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "gamepass"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-156,145.22c0,-25.75 15.54,-50.57 58.26,-65.74"
                      />
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "gamepass" ? `text-[#FF9C01]` : `text-white `
                }
              >
                Gamepass
              </span>
            </Link>

            <Link
              href="/joki"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "joki"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_82">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_82)">
                    <g
                      transform="matrix(1,0,0,1,169.6,267.65)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "joki" ? "#FF9C01" : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-92.61,-4.17c-.01,36.45 18.29,69.89 47.43,98.9c16.17,16.1 33.97,30.49 53.18,42.86l7.17,4.61c2.67,1.71 5.84,2.63 9.08,2.63h.95c3.24,0 6.41,-.92 9.08,-2.63l7.17,-4.61c19.21,-12.37 37.01,-26.76 53.18,-42.86c29.14,-29.01 47.44,-62.45 47.43,-98.9c0,-50.3 -40.79,-91.08 -91.08,-91.08c-18.07,0 -34.85,5.25 -48.95,14.3c-14.1,-9.05 -30.88,-14.3 -48.95,-14.3c-50.29,0 -91.08,40.78 -91.08,91.08z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,128,171.85)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "joki" ? "#FF9C01" : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-46.29,75.95c14.1,-9.05 30.88,-14.3 48.95,-14.3c18.07,0 34.85,5.25 48.95,14.3"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,326.51,130.68)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "joki" ? "#FF9C01" : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-66.05,97.29c0,17.02 13.8,30.82 30.82,30.82c4.98,0 9.7,-1.18 13.86,-3.28l60.83,-30.54c19.49,-9.79 21.35,-35.16 3.73,-47.26l-17.97,-12.35c-12.68,-8.72 -29.58,-8.72 -42.26,0l-35.94,24.7c-8.21,5.65 -13.07,15.02 -13.07,24.91z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,182.51,130.68)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "joki" ? "#FF9C01" : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M69.05,97.29c0,17.02 -13.8,30.82 -30.82,30.82c-4.98,0 -9.7,-1.18 -13.86,-3.28l-60.83,-30.54c-19.49,-9.79 -21.35,-35.16 -3.73,-47.26l17.97,-12.35c12.68,-8.72 29.58,-8.72 42.26,0l35.94,24.7c8.21,5.65 13.07,15.02 13.07,24.91z"
                      />
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "joki" ? `text-[#FF9C01]` : `text-white `
                }
              >
                Jasa Joki
              </span>
            </Link>

            <Link
              href="/cek-transaksi"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "cek-transaksi"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_92">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_92)">
                    <g
                      transform="matrix(1,0,0,1,256,256)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "cek-transaksi"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-224,-192c0,-17.67 14.33,-32 32,-32l384,0c17.67,0 32,14.33 32,32l0,128c0,17.67 -14.33,32 -32,32l-384,0c-17.67,0 -32,-14.33 -32,-32l0,-128z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,256,304)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "cek-transaksi"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-224,-80c0,-17.67 14.33,-32 32,-32l384,0c17.67,0 32,14.33 32,32l0,128c0,17.67 -14.33,32 -32,32l-384,0c-17.67,0 -32,-14.33 -32,-32l0,-128z"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,180,160)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "cek-transaksi"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M0,-16l-16,16l16,16"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,332,160)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "cek-transaksi"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M0,-16l16,16l-16,16"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,256,208)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "cek-transaksi"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M-64,0l128,0"
                      />
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "cek-transaksi"
                    ? `text-[#FF9C01]`
                    : `text-white `
                }
              >
                Cek Transaksi
              </span>
            </Link>

            <Link
              href="/leaderboard"
              className={`group relative inline-flex h-full items-center gap-2 text-sm font-medium ${
                activePath === "leaderboard"
                  ? "border-b border-[#FF9C01]"
                  : "hover:border-b hover:border-[#FF9C01]"
              }`}
            >
              <div className="relative size-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512"
                  width={24}
                  height={24}
                  preserveAspectRatio="xMidYMid meet"
                  className="w-full h-full"
                >
                  <defs>
                    <clipPath id="__lottie_element_43">
                      <rect width="512" height="512" x="0" y="0" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#__lottie_element_43)">
                    <g
                      transform="matrix(1,0,0,1,188.168,366.474)"
                      opacity="0.4"
                      style={{ display: "block" }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fillOpacity="0"
                        stroke={
                          activePath === "leaderboard"
                            ? "#FF9C01"
                            : "rgb(255,255,255)"
                        }
                        strokeOpacity="1"
                        strokeWidth="32"
                        d="M43.371,-47.026c2.395,17.486 6.448,47.248 8.724,66.222 .801,6.679 1.383,12.022 1.594,15.022 1.41,16.77 -7.495,30.927 -21.837,36.386 -14.551,5.648 -33.149,.602 -42.448,-12.537 -4.442,-5.854 -7.473,-12.933 -9.694,-20.009 -6.578,-20.909 -14.606,-48.637 -22.141,-73.834 -4.044,-13.525 -7.946,-26.609 -11.404,-38.116"
                      />
                    </g>

                    <g
                      transform="matrix(1,0,0,1,0,0)"
                      opacity="1"
                      style={{ display: "block" }}
                    >
                      <g opacity="1" transform="matrix(1,0,0,1,256,256)">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fillOpacity="0"
                          stroke={
                            activePath === "leaderboard"
                              ? "#FF9C01"
                              : "rgb(255,255,255)"
                          }
                          strokeOpacity="1"
                          strokeWidth="32"
                          d="M-145.608,32.973c47.866,8.531 121.844,26.133 203.71,61.399 34.374,14.801 72.753,-9.694 72.796,-47.12l.207,-159.248c.082,-57.373 -38.255,-82.126 -72.691,-67.247 -82.012,35.059 -156.094,52.494 -203.981,60.88 -30.949,5.419 -46.372,32.424 -46.413,63.85l-.021,23.435c-.041,31.488 15.381,58.473 46.392,63.779z"
                        />
                      </g>

                      <g
                        opacity="0.4"
                        transform="matrix(1,0,0,1,417.46,213.666)"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fillOpacity="0"
                          stroke={
                            activePath === "leaderboard"
                              ? "#FF9C01"
                              : "rgb(255,255,255)"
                          }
                          strokeOpacity="1"
                          strokeWidth="32"
                          d="M-30.544,71c83.335,-16.666 80.835,-127.083 .023,-142.999"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
              <span
                className={
                  activePath === "leaderboard"
                    ? `text-[#FF9C01]`
                    : `text-white `
                }
              >
                Leaderboard
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-80 bg-gray-900/95 backdrop-blur-lg border-l border-gray-700/50 z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="VeinStore Logo"
                width={32}
                height={32}
                className="object-contain"
              />
              <span className="text-xl font-bold text-white">VeinStore</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Search */}
          <div className="p-6 border-b border-gray-700/50">
            <div className="flex items-center bg-gray-800/60 rounded-lg px-4 py-3">
              <svg
                className="w-5 h-5 text-gray-400 mr-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Cari Game, Item..."
                className="bg-transparent text-white placeholder-gray-400 w-full focus:outline-none"
              />
            </div>
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex flex-col p-6 space-y-1">
            <Link
              href="/"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "home"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 12l9-9 9 9" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
                <path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6" />
              </svg>
              <span className="font-medium">Beranda</span>
              {activePath === "home" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/rbx5"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "robux5"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="font-medium">Robux 5 Hari</span>
              {activePath === "robux5" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/robux-instan"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "robux-instan"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <span className="font-medium">Robux Instan</span>
              {activePath === "robux-instan" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/gamepass"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "gamepass"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                <circle cx="12" cy="12" r="4" />
              </svg>
              <span className="font-medium">Gamepass</span>
              <span className="ml-auto px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                Hot
              </span>
              {activePath === "gamepass" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/joki"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "joki"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <span className="font-medium">Jasa Joki</span>
              {activePath === "joki" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/cek-transaksi"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "cek-transaksi"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" />
                <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" />
                <path d="M13 12h3l2-2-2-2h-3" />
                <path d="M11 12H8l-2-2 2-2h3" />
              </svg>
              <span className="font-medium">Cek Transaksi</span>
              {activePath === "cek-transaksi" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>

            <Link
              href="/leaderboard"
              className={`group flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 ${
                activePath === "leaderboard"
                  ? "bg-[#FF9C01]/10 border-l-4 border-[#FF9C01] text-[#FF9C01]"
                  : "text-white hover:bg-gray-700/50 hover:text-[#FF9C01]"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M16 16v-4h-4v4h4z" />
                <path d="M20 20v-8h-4v8h4z" />
                <path d="M12 12V4H8v8h4z" />
              </svg>
              <span className="font-medium">Leaderboard</span>
              {activePath === "leaderboard" && (
                <div className="ml-auto w-2 h-2 bg-[#FF9C01] rounded-full"></div>
              )}
            </Link>
          </div>

          {/* Mobile Menu Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-700/50">
            <div className="flex flex-col gap-3">
              <Link
                href="/id-id/sign-in"
                className="flex items-center justify-center gap-2 bg-gray-700/50 hover:bg-gray-600/50 px-4 py-3 rounded-lg text-white font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                Masuk
              </Link>
              <Link
                href="/sign-up"
                className="flex items-center justify-center bg-[#FF9C01] hover:bg-orange-600 px-4 py-3 rounded-lg text-white font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Daftar Sekarang
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700/30">
              <p className="text-center text-gray-400 text-sm">
                © 2025 VeinStore
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
