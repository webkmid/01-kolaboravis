import { Phone, Mail, Instagram, MapPin, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 bg-[url(@/assets/images/background_footer.png)] bg-cover overflow-hidden flex flex-col items-center justify-center text-center border-t border-white/5"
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
            href="#contact"
            className="group flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 bg-[#0B112D]/50 backdrop-blur-md text-white font-medium hover:bg-white/5 hover:border-white/20 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] font-[Hanken_Grotesk]"
          >
            Let's Kolaborate
            <ArrowRight className="w-5 h-5 text-amber-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Social Icons Row */}
        <div className="flex justify-center gap-6 md:gap-8">
          <SocialIcon icon={Phone} href="tel:+1234567890" />
          <SocialIcon icon={Mail} href="mailto:hello@kolaboravis.com" />
          <SocialIcon icon={Instagram} href="https://instagram.com" />
          <SocialIcon icon={MapPin} href="#" />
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
