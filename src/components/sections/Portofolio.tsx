import Link from 'next/link'
import { FileText } from 'lucide-react'
import { hannaglow, lockerwear, thechicken } from '@/assets/images'

interface WorkCardProps {
  title: string
  desc: string
  bgImage: string
  tags: string[]
}

function WorkCard({ title, desc, bgImage, tags }: WorkCardProps) {
  return (
    <div className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] cursor-pointer shadow-2xl">
      {/* Background Image with Zoom Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />

      {/* Content Container */}
      <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col justify-end h-full">
        <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-200 mb-6 leading-relaxed opacity-90 font-light">
          {desc}
        </p>

        {/* Tags / Pills */}
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-xs font-medium text-white tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#050B20]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h3 className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-3 font-[Hanken_Grotesk]">
            OUR WORK
          </h3>
          <h2 className="text-5xl font-bold text-amber-500 mb-6 font-[Hanken_Grotesk]">
            Selected Works
          </h2>
          <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto font-[Hanken_Grotesk]">
            A glimpse into the visuals and creative solutions we've crafted over
            the years.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Card 1: Lockerwear */}
          <WorkCard
            title="Lockerwear"
            desc="Capturing the essence of the sport, dynamics, and details of the element."
            bgImage={lockerwear.src}
            tags={['Lifestyle Photoshoot', 'Sportswear']}
          />

          {/* Card 2: Hanna Glow */}
          <WorkCard
            title="Hanna Glow"
            desc="Elegant beauty brand identity and packaging design for premium skincare line."
            bgImage={hannaglow.src}
            tags={['Packaging Design', 'Beauty Products']}
          />

          {/* Card 3: The Chicken Rice Shop */}
          <WorkCard
            title="The Chicken Rice Shop"
            desc="Elevating food and beverages photo to a heights never before."
            bgImage={thechicken.src}
            tags={['Menu Photoshoot', 'Food & Beverages']}
          />
        </div>

        {/* Bottom Button CTA */}
<div className="flex justify-center">
  <a
    href="https://drive.google.com/uc?export=download&id=11XkKZBUePpnLtiXrjwlh-xrQvKjEseoJ"
    download
    className="
      inline-flex items-center gap-2
      px-8 py-3.5
      bg-amber-500 text-white
      font-semibold
      rounded-full
      hover:bg-amber-400
      transition-all
      shadow-[0_4px_14px_0_rgba(245,158,11,0.39)]
      font-[Hanken_Grotesk]
    "
  >
    <FileText className="w-5 h-5" />
    <span>View Full Portfolio</span>
  </a>
</div>
      </div>
    </section>
  )
}
