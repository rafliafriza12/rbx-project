'use client'
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from 'next/navigation'
import './globals.css'



export default function HomePage() {
  const games = [
    {
      title: "Strongest battleground",
      image: "/stonges.png",
    },
    {
      title: "Anime Last Stand",
      image: "/anime_last.png",
    },
    {
      title: "All Star Tower Defense",
      image: "/all_star.png",
    },
  ];

  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  


  return (
    <div className="bg-gradient-to-br from-[#f9d6db] via-[#f5b8c6] to-white min-h-screen font-sans text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between px-6 py-4 items-center relative">
        <Image
          src="/logo.png"
          alt="RID Logo"
          width={100}
          height={40}
          className="object-contain"
        />

       
        <nav className="space-x-6 font-medium hidden md:flex">
          <Link href="/" className="text-red-500 hover:text-red-600">Home</Link>
          <Link href="/rbx5" className="hover:text-red-600">Robux 5 Hari</Link>
          <Link href="#" className="hover:text-red-600">Robux Instan</Link>
          <Link href="/gamepass" className="hover:text-red-600">Gamepass</Link>
          <Link href="/joki" className="hover:text-red-600">Jasa Joki</Link>
        </nav>

       
        <div className="space-x-4 hidden md:flex">
  <button
    onClick={() => router.push('/login')}
    className="bg-[#CE3535] text-white px-4 py-1 rounded-lg font-semibold
               transition duration-300 transform hover:scale-105 hover:shadow-lg hover:bg-[#b32f2f]"
  >
    Sign up
  </button>

  <button
  onClick={() => router.push('/register')}
  className="border border-black text-black px-4 py-1 rounded-lg font-semibold
             transition duration-300 transform hover:scale-105 hover:shadow-lg
             hover:bg-black hover:text-white"
>
  Login
</button>
</div>


        
        <button
          className="md:hidden text-black focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        
<div
  className={`absolute top-full left-0 w-full z-50 md:hidden px-6 py-4 
              transform transition-all duration-300 ease-in-out
              ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}
              bg-[rgba(255,255,255,0.6)] backdrop-blur-md shadow-lg rounded-b-xl`}
>
  <Link href="/" className="text-red-500 block text-black font-medium py-2 hover:text-red-600">Home</Link>
  <Link href="/rbx5" className="block text-black font-medium py-2 hover:text-red-600">Robux 5 Hari</Link>
  <Link href="#" className="block text-black font-medium py-2 hover:text-red-600">Robux Instan</Link>
  <Link href="/gamepass" className="block text-black font-medium py-2 hover:text-red-600">Gamepass</Link>
  <Link href="/joki" className="block text-black font-medium py-2 hover:text-red-600">Jasa Joki</Link>

  <div className="flex flex-col gap-2 pt-4">
  <button
    onClick={() => router.push('/login')}
    className="bg-[#CE3535] text-white py-2 rounded-lg font-semibold 
               hover:bg-[#b32f2f] transition duration-300 transform hover:scale-105"
  >
    Sign up
  </button>
  <button
    onClick={() => router.push('/register')}
    className="border border-black text-black py-2 rounded-lg font-semibold 
               hover:bg-black hover:text-white transition duration-300 transform hover:scale-105"
  >
    Login
  </button>
</div>
</div>

      </header>

      {/* Hero Section */}
     <section className="flex flex-col md:flex-row items-center justify-between px-4 md:px-20 py-12">
  {/* Kiri: Judul & Deskripsi */}
  <div className="w-full md:w-[55%] space-y-6 text-center md:text-left">
    <h1 className="text-3xl md:text-5xl font-extrabold leading-snug">
      Wujudkan Impianmu di Roblox <br />
      dengan Robux dari <span className="text-red-600">RobuxID</span>
    </h1>
    <p className="text-sm md:text-lg text-gray-700 leading-relaxed">
      RobuxID hadir untuk mewujudkan semua impian Roblox-mu! Dengan harga kompetitif dan proses super cepat,
      kamu bisa langsung pamer item favorit atau menjelajahi dunia baru tanpa hambatan. Jadikan pengalaman
      Roblox-mu lebih epic!
    </p>
    <button className="bg-red-500 hover:bg-red-600 text-white px-6 md:px-8 py-3 rounded-full font-semibold shadow text-sm md:text-lg">
      DAPATKAN ROBUX HARI INI!
    </button>
  </div>

  {/* Kanan: Gambar & Info */}
  <div className="relative mt-10 md:mt-0 w-full md:w-[40%] justify-center hidden md:flex">
  <Image
    src="/char1.png"
    alt="Roblox Character"
    width={440}
    height={330}
    className="drop-shadow-xl"
  />

  <div className="absolute bottom-[-20px] -right-[-100px] bg-[#f6c3ca] px-4 py-3 rounded-xl rotate-[-17deg] shadow text-sm text-center font-semibold max-w-[140px] w-full">
    99999+ R$ <br /> Stok Tersedia
  </div>

 
  <div className="absolute bottom-[-20px] -left-[2px] bg-[#f6c3ca] px-4 py-3 rounded-xl rotate-[17deg] shadow text-sm text-center font-semibold max-w-[140px] w-full">
    99999+ <br /> Total Terjual
  </div>
</div>
</section>




      {/* Pembelian Robux */}
      <section className="px-6 md:px-16 py-40 flex justify-center">
  <div className="relative w-full max-w-4xl">
    
    <div className="absolute top-2 left-2 w-full h-full rounded-3xl bg-[#935656] z-0"></div>

   
    <div className="relative z-10 bg-[#b76b6b] text-white rounded-3xl shadow-xl p-6 md:p-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Pembelian Robux</h2>

      <div className="flex flex-col md:flex-row gap-6">
        
        <div className="bg-[#e5b7b7] p-4 rounded-xl flex-1 shadow-md">
          <p className="text-sm mb-2 text-white">Pilih atau masukkan jumlah Robux yang Anda inginkan.</p>

          <div className="flex items-center bg-black px-4 py-2 rounded-full">
            <input
              type="number"
              placeholder="0"
              className="bg-transparent text-white w-full outline-none placeholder-white text-lg"
            />
            <span className="ml-2 text-white font-bold">R$</span>
          </div>

          <div className="mt-4 flex justify-between items-center text-white">
            <p className="text-sm font-semibold">TOTAL HARGA:</p>
            <p className="text-lg font-bold">Rp. 140000</p>
          </div>

          <button className="mt-4 w-[270px] bg-[#e23b3b] hover:bg-[#d12a2a] py-2 rounded-lg font-bold text-white text-sm tracking-wide flex items-center justify-center gap-2 shadow-md mx-auto">
            <Image src="/cart.png" alt="Cart Icon" width={20} height={20} />
            <span>BELI SEKARANG</span>
          </button>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 text-sm text-white">
          <div className="bg-[#e5b7b7] p-5 rounded-xl shadow-md text-left">
            <div className="flex items-center gap-2 mb-3">
              <Image src="/stk.png" alt="stok" width={24} height={24} />
              <p className="font-medium text-sm text-white">TOTAL STOCK</p>
            </div>
            <p className="font-extrabold text-xl text-white">99999 R$</p>
          </div>

          <div className="bg-[#e5b7b7] p-5 rounded-xl shadow-md text-left">
            <div className="flex items-center gap-2 mb-3">
              <Image src="/tjl.png" alt="terjual" width={24} height={24} />
              <p className="font-medium text-sm text-white">PESANAN TERJUAL</p>
            </div>
            <p className="font-extrabold text-xl text-white">99999++</p>
          </div>

          <div className="bg-[#e5b7b7] p-5 rounded-xl shadow-md text-left">
            <div className="flex items-center gap-2 mb-3">
              <Image src="/ord.png" alt="order" width={24} height={24} />
              <p className="font-medium text-sm text-white">TOTAL ORDER</p>
            </div>
            <p className="font-extrabold text-xl text-white">1234</p>
          </div>

          <div className="bg-[#e5b7b7] p-5 rounded-xl shadow-md text-left">
            <div className="flex items-center gap-2 mb-3">
              <Image src="/rux.png" alt="harga robux" width={24} height={24} />
              <p className="font-medium text-sm text-white">HARGA ROBUX</p>
            </div>
            <p className="font-extrabold text-xl text-white">
              Rp.1300 <span className="text-sm font-semibold">/ 100R$</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>



      {/* Game Tersedia */}
      <section className="py-16 text-center text-gray-800">
  <h2 className="text-4xl font-extrabold mb-4">GAME TERSEDIA</h2>
  <p className="text-lg max-w-xl mx-auto mb-12">
    Sudah lama mengidamkan Game Pass itu? Atau ingin punya avatar paling kece di antara teman-temanmu?{' '}
    <span className="text-red-500 font-semibold">RobuxID</span> hadir untuk mewujudkan semua impian Roblox-mu!
  </p>

  <div className="flex flex-wrap justify-center gap-25">
    {games.map((game, index) => (
      <button
        key={index}
        onClick={() => router.push(`/gamepass/${game.title.toLowerCase().replace(/ /g, '-')}`)}
        className="relative w-[230px] h-[310px] focus:outline-none active:scale-95 transition duration-300 transform hover:scale-105"
      >
        
        <div className="absolute top-1.5 left-2 w-full h-full bg-[#a45d5d] rounded-3xl"></div>

        
        <div className="relative w-full h-full bg-[#c18585] rounded-3xl overflow-hidden z-10">
          <img
            src={game.image}
            alt={game.title}
            className="w-full h-[230px] object-cover rounded-t-3xl"
          />
          <div className="px-4 py-4 text-white text-xl font-bold">
            {game.title}
          </div>
        </div>
      </button>
    ))}
  </div>
</section>

     
      <section className="relative py-20 px-4 md:px-20">
        <div className="absolute top-0 right-0 hidden md:block">
  <Image
    src="/char2.png"
    width={300}
    height={300}
    alt="Character"
    className="object-contain"
  />
</div>


        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            KENAPA PILIH <span className="text-red-500">RobuxID?</span>
          </h2>
          <p className="text-gray-700 mt-2 max-w-2xl mx-auto">
            Keamanan akun dan data Anda adalah prioritas kami! Dengan proses
            pembelian yang transparan dan anti-ribet. Nikmati game Roblox tanpa
            cemas, karena kami siap melayani Anda 24/7.
          </p>
        </div>

        {/* keunggulan */}
        <div className="bg-[#ad6a6a] rounded-[30px] shadow-lg backdrop-blur-md p-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
           
            <div className="space-y-4 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-5">Proses Instan</h3>
              <Image
                src="/rocket.png"
                width={120}
                height={120}
                alt="Proses Instan"
              />
              <p className="text-sm text-white/90 mt-1">
                Item masuk ke akunmu dalam hitungan detik setelah pembayaran berhasil.
              </p>
            </div>

           
            <div className="space-y-4 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-5">Pelayanan Terbaik</h3>
              <Image
                src="/jempol.png"
                width={120}
                height={120}
                alt="Pelayanan Terbaik"
              />
              <p className="text-sm text-white/90 mt-1">
                Tim support kami siap membantu 24/7 jika Anda mengalami kendala.
              </p>
            </div>

           
            <div className="space-y-4 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-5">Aman & Terpercaya</h3>
              <Image
                src="/gembok.png"
                width={120}
                height={120}
                alt="Aman & Terpercaya"
              />
              <p className="text-sm text-white/90 mt-6">
                Setiap transaksi dijamin aman dengan enkripsi dan privasi yang terjaga.
              </p>
            </div>

            
            <div className="space-y-4 flex flex-col items-center">
              <h3 className="text-lg font-bold mb-5">Pembayaran Lengkap</h3>
              <Image
                src="/card.png"
                width={120}
                height={120}
                alt="Pembayaran Lengkap"
              />
              <p className="text-sm text-white/90 mt-2">
                Tersedia berbagai metode pembayaran, dari e-wallet, transfer bank, hingga pulsa.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="px-6 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="md:w-1/2">
          <Image
            src="/char3.png"
            alt="RobuxID CTA"
            width={400}
            height={300}
            className="mx-auto"
          />
        </div>
        <div className="md:w-1/2 space-y-4 text-center md:text-left">
          <h2 className="text-2xl font-bold">
            <span className="text-red-600">RobuxID</span> : Robux Cepat, Harga Bersahabat.
          </h2>
          <p className="text-sm md:text-base">
            Butuh Robux? Langsung ke RobuxID! Layanan tercepat, termudah, dan termurah untuk semua kebutuhan Robux-mu.
            Tingkatkan pengalaman bermainmu di Roblox tanpa menunggu lama.
          </p>
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold shadow">
            DAPATKAN ROBUX HARI INI!
          </button>
        </div>
      </section>

      {/* Bantuan Section */}
      <section className="px-6 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-bold">
            Mengalami kesulitan <br />
            <span className="text-red-600">saat membeli Robux?</span>
          </h2>
          <p className="text-sm md:text-base text-gray-700">
            Tim dukungan kami siap membantu Anda melalui server Discord atau pesan pribadi di Instagram! Anda juga bisa mengikuti panduan melalui tautan berikut.
          </p>
          <div className="flex gap-4 items-center flex-wrap">
            <Image src="/wa.png" alt="WhatsApp" width={32} height={32} />
            <Image src="/discord.png" alt="Discord" width={32} height={32} />
            <Image src="/ig.png" alt="Instagram" width={32} height={32} />
            <button className="bg-red-500 text-white px-4 py-1 rounded-full font-semibold">PANDUAN</button>
          </div>
        </div>
        <div className="relative w-[300px] h-[330px] mx-auto">
  {/* Gambar karakter */}
  <Image
    src="/char4.png"
    alt="Help Character"
    width={300}
    height={330}
    className="object-contain"
  />


  <Image
    src="/td1.png"
    alt="Question Left"
    width={120}
    height={120}
    className="absolute top-0 left-1 animate-bounce-slow"
  />

  
  <Image
    src="/td2.png"
    alt="Question Right"
    width={120}
    height={120}
    className="absolute top-0 right-1 animate-bounce-reverse"
  />
</div>

      </section>

      

      {/* Footer */}
      <footer className="bg-black text-white px-6 md:px-16 py-10 mt-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Image
              src="/logo.png"
              alt="RID Logo"
              width={80}
              height={80}
              className="mb-2"
            />
            <p className="text-sm text-gray-400 pl-[4px]"> 
              RobuxID, kami mengutamakan kecepatan, keamanan, dan harga yang bersahabat. Beli Robux tanpa khawatir,
              nikmati pengiriman kilat, dan pilih metode pembayaran favorit Anda. Pengalaman bermain Roblox terbaik,
              dimulai dari sini!
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Menu</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/rbx5">Robux 5 Hari</Link></li>
              <li><Link href="#">Robux Instant</Link></li>
              <li><Link href="/gamepass">Gamepass</Link></li>
              <li><Link href="/joki">Jasa Joki</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Dukungan</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link href="#">FAQ</Link></li>
              <li><Link href="#">Kontak</Link></li>
              <li><Link href="#">Cara Beli</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Legalitas</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link href="#">Kebijakan Privasi</Link></li>
              <li><Link href="#">Syarat & Ketentuan</Link></li>
              <li><Link href="#">Affiliate</Link></li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <Image src="/wa.png" alt="wa" width={24} height={24} />
              <Image src="/ig.png" alt="ig" width={24} height={24} />
              <Image src="/discord.png" alt="discord" width={24} height={24} />
            </div>
          </div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-10">© 2025 RobuxID</p>
      </footer>
    </div>

  );
}