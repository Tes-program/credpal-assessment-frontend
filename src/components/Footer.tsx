import Link from 'next/link';

export default function Footer() {
  return (
    <footer 
      className="w-full py-20"
      style={{ background: 'linear-gradient(136deg, #371B86 0%, #280689 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-20">
        <div className="flex justify-between items-start mb-16">
          {/* Logo */}
          <div className="text-white font-bold text-2xl">
            <span className="text-[#04FFFF]">enif</span>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-xl mb-6">Solutions</h4>
            <div className="flex flex-col gap-4 text-[#E0E0E0]">
              <Link href="#">Conversational AI</Link>
              <Link href="#">Automation</Link>
              <Link href="#">Sales Pilot</Link>
              <Link href="#">Trust Guide</Link>
            </div>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-semibold text-xl mb-6">Industries</h4>
            <div className="flex flex-col gap-4 text-[#E0E0E0]">
              <Link href="#">Financial Technology</Link>
              <Link href="#">E-Commerce</Link>
              <Link href="#">Travel and Hospitality</Link>
              <Link href="#">Education</Link>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-6">
            <button className="px-6 py-3 bg-[#04FFFF] text-[#1B0655] rounded-full font-medium">
              Get Started
            </button>
            <button className="px-6 py-3 border-[1.5px] border-white text-white rounded-full">
              Request Demo
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 pt-8 flex justify-between items-center">
          <p className="text-[#E0E0E0]">© 2023 Enif</p>
          <div className="flex gap-4">
            {/* Social icons placeholder */}
            <div className="w-12 h-12 rounded-full bg-[#04FFFF] flex items-center justify-center">
              <span className="text-[#280689]">X</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-[#E0E0E0] flex items-center justify-center">
              <span className="text-[#280689]">in</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}