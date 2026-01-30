import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full h-25 flex items-center justify-between px-20 z-50">
      {/* Logo */}
      <div className="text-white font-bold text-2xl">
        <span className="text-[#04FFFF]">enif</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-8 text-white">
        <Link href="#" className="hover:text-[#04FFFF] transition">Conversational AI</Link>
        <Link href="#" className="hover:text-[#04FFFF] transition">Automation</Link>
        <Link href="#" className="hover:text-[#04FFFF] transition">Sales Pilot</Link>
        <Link href="#" className="hover:text-[#04FFFF] transition">Trust Guide</Link>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-4">
        <button className="px-6 py-3 border-[1.5px] border-white text-white rounded-full hover:bg-white/10 transition">
          Request Demo
        </button>
        <button className="px-6 py-3 bg-[#04FFFF] text-[#1B0655] rounded-full font-medium hover:bg-[#04FFFF]/90 transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}
