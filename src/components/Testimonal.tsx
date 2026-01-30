import { images } from '@/assets/image';
import Image from 'next/image';

export default function Testimonial() {
  return (
    <section className="w-full py-20">
      <div className="max-w-257.5 mx-auto px-4 text-center">
        {/* CredPal Logo */}
        <div className="flex justify-center mb-8">
          <Image
            src={images.credpalLogo}
            alt="CredPal"
            width={202}
            height={46}
            className="object-contain"
          />
        </div>

        {/* Quote */}
        <p className="text-xl text-[#101010] leading-loose mb-8">
          To improve their operations, CredPal turned to Enif. By using Enif's AI and automation capabilities, CredPal was able to efficiently handle a high volume of customer inquiries, improve customer satisfaction, and drive growth for their business.{' '}
          <span className="font-bold text-2xl">
            With Enif's help, CredPal was able to increase conversions
          </span>{' '}
          while reducing cost and stay ahead of the competition by proactively addressing customer needs based on data-driven insights
        </p>

        {/* Author */}
        <div className="flex items-center justify-center gap-4">
          <Image
            src={images.credpalAvatar}
            alt="CredPal Representative"
            width={64}
            height={64}
            className="rounded-full object-cover"
          />
          <div className="text-left">
            <p className="font-semibold text-xl text-black">Credpal</p>
            <p className="text-lg text-black">Head of Operations</p>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          <div className="w-3 h-3 rounded-full bg-[#280689]" />
          <div className="w-3 h-3 rounded-full bg-[#E0E0E0]" />
          <div className="w-3 h-3 rounded-full bg-[#E0E0E0]" />
        </div>
      </div>
    </section>
  );
}