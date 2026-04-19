import { Phone, Mail, Instagram, MapPin, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface CTAProps {
  isContactPage?: boolean;
}

export default function CTA({ isContactPage = false }: CTAProps) {  
  const formLink = 'https://tinyurl.com/DISCOVERYKV'
  const WhatsappLink = "https://api.whatsapp.com/send?phone=6285128067905&text=Hi%20Kolaboravis%20%F0%9F%91%8B%0AI%27m%20interested%20in%20your%20creative%20services%20and%20would%20like%20to%20discuss%20a%20project.%0AThank%20you%20%F0%9F%99%8C";

  // Tentukan link berdasarkan kondisi
  const buttonLink = isContactPage 
    ? WhatsappLink 
    : WhatsappLink;


  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-[url(@/assets/images/background_footer.png)] bg-cover overflow-hidden flex flex-col items-center justify-center text-center border-t border-white/5 font-[Hanken_Grotesk]"
    >
      {/* --- Abstract Background Shapes (Recreating the angled framing) --- */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {/* Left Angled Shape */}
        <div className="absolute top-[-50%] left-[-20%] w-[60%] h-[200%] bg-blue-900/10 rotate-12 blur-3xl" />
        {/* Right Angled Shape */}
        <div className="absolute top-[-50%] right-[-20%] w-[60%] h-[200%] bg-blue-800/10 -rotate-12 blur-3xl" />

        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 blur-[100px] rounded-full" />
      </div>

      {/* --- Content --- */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight font-[Hanken_Grotesk]">
          Ready to Start Your <br />
          Next Project?
        </h2>
        <p className="text-gray-300 mb-12 text-lg font-light tracking-wide font-[Hanken_Grotesk]">
          Let's bring your idea to life and start something meaningful together.
        </p>

        {/* CTA Button (Glassmorphism Style) */}
        <div className="flex justify-center mb-16">
          <Link
            href={buttonLink}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 px-12 py-5 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition-all shadow-[0_4px_14px_0_rgba(245,158,11,0.39)]"
          >
            Let's Kolaborate
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Social Icons Row */}
        <div className="flex justify-center gap-6 md:gap-8">
          <SocialIcon
            icon={Phone}
            href="https://api.whatsapp.com/send?phone=6285128067905&text=Hi%20Kolaboravis%20%F0%9F%91%8B%0AI%27m%20interested%20in%20your%20creative%20services%20and%20would%20like%20to%20discuss%20a%20project.%0AThank%20you%20%F0%9F%99%8C"
          />
          <SocialIcon
            icon={Mail}
            href="mailto:workwith.kolaboravis@gmail.com"
          />
          <SocialIcon
            icon={Instagram}
            href="https://www.instagram.com/kolaboravis/"
          />
          {/* <SocialIcon icon={MapPin} href="#" /> */}
        </div>
      </div>

      {/* Footer Copyright (Optional, placed at very bottom) */}
      <div className="absolute bottom-6 w-full text-center">
        <p className="text-white/20 text-xs font-[Hanken_Grotesk]">
          &copy; {new Date().getFullYear()} Kolaboravis Studio.
        </p>
      </div>
    </section>
  )
}

// --- Helper Component for Icons ---
function SocialIcon({
  icon: Icon,
  href,
}: {
  icon: React.ElementType
  href: string
}) {
  return (
    <a
      href={href}
      className="w-14 h-14 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center group hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300 shadow-lg relative overflow-hidden"
      target="_blank"
    >
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <Icon
        className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform duration-300"
        strokeWidth={1.5}
      />
    </a>
  )
}
