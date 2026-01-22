import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroImage from '@/assets/hero-masonry.png'

export default function Hero() {
  return (
    <section className="relative w-full bg-[url(@/assets/images/background_hero.png)] bg-cover bg-center overflow-hidden min-h-[600px] lg:min-h-[702px] flex items-stretch font-[Hanken_Grotesk]">
      {/* Container Utama */}
      <div className="relative w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center px-6 lg:px-0">
        {/* Background Glow */}
        <div className="absolute top-[-5%] left-[-2%] w-[500px] h-[500px] rounded-full bg-blue-900/20 blur-[120px] pointer-events-none z-0" />

        <div className="grid grid-cols-1 lg:grid-cols-2 w-full h-full items-center">
          {/* IMAGE CONTENT: Muncul pertama di HP (order-1) */}
          <div className="relative lg:absolute lg:top-0 lg:right-0 lg:bottom-0 z-10 w-full lg:w-[50%] h-[350px] md:h-[500px] lg:h-full overflow-hidden order-1 lg:order-2">
            <div className="relative w-full h-full">
              <Image
                src={HeroImage}
                alt="Portfolio Masonry"
                fill
                className="object-cover lg:object-left-top drop-shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
                priority
              />
            </div>
          </div>

          {/* TEXT CONTENT: Muncul kedua di HP (order-2) */}
          <div className="z-20 py-12 lg:py-20 lg:pl-20 pr-6 lg:pr-0 order-2 lg:order-1">
            <h1 className="text-5xl md:text-7xl lg:text-[65px] font-bold leading-[1] lg:leading-[0.95] tracking-tight text-white">
              Your Ideas.
              <br />
              Our Vision.
              <br />
              <span className="text-[#f48c06]">One Collaboration.</span>
            </h1>

            <p className="mt-8 text-lg text-white md:text-xl text-slate-400 font-light max-w-[420px] leading-relaxed">
              A creative studio that helps brands think deeper and visualize
              better.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {/* Menggunakan tag <a> standar untuk stabilitas internal link */}
              <a
                href="#contact"
                className="group flex items-center gap-2 bg-[#f48c06] hover:bg-[#ff9d0a] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-[0_10px_30px_rgba(244,140,6,0.3)]"
              >
                Let's Kolaborate
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>

              <Link
                href="#projects"
                className="bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold transition-all"
              >
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
