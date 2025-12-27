import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroImage from '@/assets/hero-masonry.png'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[url(@/assets/images/background_hero.png)] bg-cover overflow-hidden font-[Hanken_Grotesk]">
      {/* Background Glow (Hanya di belakang teks kiri) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />

      {/* Main Layout: Split Screen 50/50 Full Width */}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full min-h-screen">
        {/* --- LEFT SIDE: Content --- */}
        <div className="relative z-10 flex flex-col justify-center px-6 lg:pl-20 xl:pl-32 pt-32 lg:pt-0 pb-12 order-2">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Your Ideas. <br />
            <span className="text-gray-400">Our Vision.</span> <br />
            <span className="text-amber-500">One Collaboration.</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-lg mb-10 leading-relaxed">
            A creative studio that helps brands think deeper and visualize
            better. Transforming concepts into reality.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="px-8 py-4 bg-amber-500 text-black font-bold rounded-full hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.4)]"
            >
              Let's Kolaborate{' '}
              <ArrowRight className="inline-block w-5 h-5 ml-1" />
            </Link>
            <Link
              href="#work"
              className="px-8 py-4 border border-white/10 bg-white/5 backdrop-blur-sm text-white font-medium rounded-full hover:bg-white/10 transition-all"
            >
              See Our Work
            </Link>
          </div>
        </div>

        {/* RIGHT CONTENT - Gambar naik ke atas (Negative Margin) */}
        <div className="relative z-10 order-1 lg:order-2 flex justify-end">
          <div className="relative w-[120%] -mt-4 lg:-mt-12 xl:-mt-20">
            <Image
              src={HeroImage}
              alt="Portfolio Masonry"
              className="w-full h-auto object-contain drop-shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
              priority
              width={1440}
              height={702}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
