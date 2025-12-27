import Image from 'next/image'
import Link from 'next/link'
import Logo from '@/assets/logo.png'

export default function Navbar() {
  return (
    <nav className="fixed top-8 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4">
        <div
          className="
            flex items-center justify-between
            px-8 py-2.5
            rounded-full
            /* EFEK GLASSY & FROSTY */
            bg-white/[0.03]             /* Sangat transparan */
            backdrop-blur-[20px]        /* Membuat efek frosty/buram yang kuat */
            backdrop-saturate-[180%]    /* Membuat warna di belakang kaca lebih hidup */
            border border-white/[0.15]  /* Garis tepi tipis seperti pinggiran kaca */
            shadow-[0_8px_32px_rgba(0,0,0,0.37)] /* Depth agar terlihat melayang */
          "
        >
          {/* LEFT - LOGO */}
          <Link
            href="/"
            className="flex items-center transition-transform hover:scale-105"
          >
            <Image
              src={Logo}
              alt="Logo"
              width={38}
              height={38}
              priority
              className="drop-shadow-md"
            />
          </Link>

          {/* RIGHT - NAVIGATION & BUTTON */}
          <div className="flex items-center gap-10">
            <ul className="hidden md:flex items-center gap-8 text-[14px] font-medium text-white/80 font-[Hanken_Grotesk]">
              <li>
                <Link
                  href="#home"
                  className="hover:text-white transition-all duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="hover:text-white transition-all duration-300"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="hover:text-white transition-all duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#projects"
                  className="hover:text-white transition-all duration-300"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="hover:text-white transition-all duration-300"
                >
                  Testimonials
                </Link>
              </li>
            </ul>

            {/* CONTACT BUTTON - High Contrast */}
            <Link
              href="#contact"
              className="
              font-[Hanken_Grotesk]
                bg-[#f39200] hover:bg-[#ff9d0a]
                text-white text-[13px] font-bold uppercase tracking-wider
                px-7 py-3
                rounded-full
                transition-all duration-300
                shadow-[0_4px_15px_rgba(243,146,0,0.4)]
                active:scale-95
              "
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
