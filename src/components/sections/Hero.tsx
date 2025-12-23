import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroImage from '@/assets/hero-masonry.png'

export default function HeroSection() {
  return (
    <section className="relative w-full bg-[url(@/assets/images/background_hero.png)] bg-cover overflow-hidden flex items-center justify-center">
      {/* Container dengan ukuran spesifik 1440x702. 
         Menggunakan min-h-[702px] agar tinggi konsisten dan max-w-[1440px].
      */}
      <div className="relative w-full max-w-[1440px] min-h-[702px] flex items-center px-6 lg:px-20 mx-auto">
        {/* Background Glows (Aura Biru) */}
        <div className="absolute top-[-5%] left-[-2%] w-[500px] h-[500px] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
          {/* LEFT CONTENT */}
          <div className="z-10 order-2 lg:order-1 pt-10 lg:pt-0">
            <h1 className="text-5xl md:text-[80px] font-bold leading-[0.95] tracking-tight text-white">
              Your Ideas.
              <br />
              Our Vision.
              <br />
              <span className="text-[#f48c06]">One Collaboration.</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-slate-400 font-light max-w-[420px] leading-relaxed">
              A creative studio that helps brands think deeper and visualize
              better.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="group flex items-center gap-2 bg-[#f48c06] hover:bg-[#ff9d0a] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-[0_10px_30px_rgba(244,140,6,0.3)]"
              >
                Let's Kolaborate
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                href="#work"
                className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold transition-all"
              >
                See Our Work
              </Link>
            </div>
          </div>

          {/* RIGHT CONTENT - Gambar naik ke atas (Negative Margin) */}
          <div className="relative z-10 order-1 lg:order-2 flex justify-end">
            <div className="relative w-full lg:w-[120%] -mt-20 lg:-mt-40 xl:-mt-52">
              <Image
                src={HeroImage}
                alt="Portfolio Masonry"
                width={1440}
                height={702}
                className="w-full h-auto object-contain drop-shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
