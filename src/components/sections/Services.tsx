import { Camera, Palette, Laptop, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Services() {
  // Kita gunakan format yang berbeda total
  // const WhatsappLink = "https://api.whatsapp.com/send?phone=6287830618151&text=Hi%20Kolaboravis%20%F0%9F%91%8B%0AI%27m%20interested%20in%20your%20creative%20services%20and%20would%20like%20to%20discuss%20a%20project.%0AThank%20you%20%F0%9F%99%8C";

  const ServiceLink = 'https://tinyurl.com/DISCOVERYKV '
  return (
    <section
      className="relative py-24 px-6 bg-[#050B20] overflow-hidden bg-[url(@/assets/images/background_expertise.png)] bg-cover"
      id="services"
    >
      {/* Background Gradients (Untuk efek ambience di belakang) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h3 className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-2 font-[Hanken_Grotesk]">
            OUR SERVICES
          </h3>
          <h2 className="text-5xl font-bold text-amber-500 mb-4 font-[Hanken_Grotesk]">
            Our Expertise
          </h2>
          <p className="text-gray-300 text-lg font-light font-[Hanken_Grotesk]">
            Transforming concepts into meaningful creative output.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Card 1: Visual Production */}
          <ServiceCard
            icon={Camera}
            title="Visual Production"
            desc="Photography and videography crafted to bring your brand story to life—whether it's catalog, thematic, or lifestyle content."
            price="4 Mio"
            tags={['Photography', 'Videography', 'Company Profile']}
            href={ServiceLink}
          />

          {/* Card 2: Brand Identity */}
          <ServiceCard
            icon={Palette}
            title="Brand Identity"
            desc="Strategic visual identity systems that define who you are and how your audience remembers you."
            price="5 Mio"
            tags={[
              'Brand & Visual Identity',
              'Creative Direction',
              'Brand Guidelines',
            ]}
            href={ServiceLink}
          />

          {/* Card 3: Digital Creative Execution */}
          <ServiceCard
            icon={Laptop}
            title="Digital Creative Execution"
            desc="Digital-first design solutions tailored for marketplaces, social media, and online brand presence."
            price="4.5 Mio"
            tags={['Social Media Design', 'Market Place', 'Digital Assets']}
            href={ServiceLink}
          />
        </div>

        {/* Bottom CTA Box */}
        <div className="w-full bg-[#111827]/60 backdrop-blur-md border border-white/10 rounded-[2rem] p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
          {/* Subtle Glow inside CTA */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-[Hanken_Grotesk]">
              Don't see what you need? Let's Kolaborate.
            </h3>
            <p className="text-gray-300 mb-8 font-[Hanken_Grotesk]">
              We're always ready to explore custom solutions tailored to your
              unique requirements.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition-all shadow-[0_4px_14px_0_rgba(245,158,11,0.39)] font-[Hanken_Grotesk]"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- Sub Component untuk Card ---

interface ServiceCardProps {
  icon: React.ElementType
  title: string
  desc: string
  price: string
  tags: string[]
  href: string
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  price,
  tags,
  href,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      target="_blank"
      className="
        flex flex-col h-full
        bg-[#131B2E]/60 backdrop-blur-md
        border border-white/5
        rounded-[2rem]
        p-8
        shadow-xl
        hover:border-blue-500/30
        hover:-translate-y-1
        transition-all duration-300
        group
        cursor-pointer
        font-[Hanken_Grotesk]
      "
    >
      {/* Icon Box */}
      <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-900/20">
        <Icon className="w-7 h-7 text-white" strokeWidth={2} />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-amber-500 mb-4 leading-tight font-[Hanken_Grotesk]">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow font-light font-[Hanken_Grotesk]">
        {desc}
      </p>

      {/* Price */}
      <div className="mb-6">
        <h4 className="text-xl font-bold text-amber-500">Start from {price}</h4>
      </div>

      {/* Tags */}
      <div>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mb-3 font-[Hanken_Grotesk]">
          SERVICES INCLUDE
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-4 py-1.5 bg-blue-600 text-white text-[11px] md:text-xs font-medium rounded-full shadow-sm font-[Hanken_Grotesk]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
