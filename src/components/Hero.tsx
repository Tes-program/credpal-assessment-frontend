import { images } from '../assets/image';
import Image from 'next/image';

export default function Hero() {
  return (
    <section 
      className="w-full min-h-134.5 flex flex-col items-center justify-center pt-25 pb-16"
      style={{ background: 'linear-gradient(134deg, #371B86 0%, #280689 100%)' }}
    >
      <div className="text-center max-w-230.5 mx-auto px-4">
        <p className="text-white text-lg tracking-wider mb-4">REQUEST DEMO</p>
        <h1 className="text-white text-[60px] font-semibold leading-[1.2] mb-4">
          We'd love to hear from you
        </h1>
        <p className="text-[#E0E0E0] text-lg mb-8">
          Contact us, and we will promptly respond with real-time solutions utilizing:
        </p>

        {/* Features */}
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {['Conventional AI', 'Hyper-connectivity', 'Advanced Analytics'].map((text) => (
            <div key={text} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#04FFFF] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#280689]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-white text-lg">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
