import { User } from 'lucide-react'

interface TestimonialProps {
  headline: string
  body: string
  name: string
  role: string
}

function TestimonialCard({ headline, body, name, role }: TestimonialProps) {
  return (
    <div className="flex flex-col h-full p-8 rounded-[2.5rem] bg-[#1e2345]/60 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all shadow-xl">
      {/* Headline Quote */}
      <h3 className="text-2xl font-bold text-white mb-6 leading-tight font-[Hanken_Grotesk]">
        "{headline}"
      </h3>

      {/* Body Text */}
      <p className="text-gray-300 text-sm leading-relaxed mb-10 flex-grow font-light font-[Hanken_Grotesk]">
        {body}
      </p>

      {/* User Profile */}
      <div className="flex items-center gap-4 mt-auto">
        {/* Avatar Icon */}
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
          <User className="w-6 h-6 text-white" fill="currentColor" />
        </div>

        {/* Name & Role */}
        <div>
          <h4 className="font-bold text-white text-base font-[Hanken_Grotesk]">
            {name}
          </h4>
          <p className="text-xs text-gray-400 font-[Hanken_Grotesk]">{role}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#050B20]" id="testimonials">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h3 className="text-blue-600 text-sm font-bold uppercase tracking-widest mb-3 font-[Hanken_Grotesk]">
            TESTIMONIALS
          </h3>
          <h2 className="text-5xl font-bold text-amber-500 mb-4 font-[Hanken_Grotesk]">
            What Clients Say
          </h2>
          <p className="text-gray-300 text-lg font-light max-w-lg mx-auto font-[Hanken_Grotesk]">
            Don't just take our word for it - hear from the brands we've helped
            transform
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TestimonialCard
            headline="Kolaboravis didn’t just design for us, they grew with us."
            body="From our early days, Kolaboravis helped shape a consistent and mature visual identity. They felt more like a long-term creative partner than just an agency."
            name="Gregory"
            role="CEO of Lockerwear Sports"
          />
         <TestimonialCard
            headline="They completely elevated how our brand looks and feels."
            body="Our visuals used to feel ordinary and unfocused. Kolaboravis brought clarity and refinement that made the brand stand out with confidence."
            name="Jessica"
            role="Owner of Eatinq"
          />
          <TestimonialCard
            headline="What we imagined is exactly what they delivered."
            body="Kolaboravis translated our ideas into real, well-executed production. The process was smooth, professional, and the results met our expectations."
            name="Leonardo Andre"
            role="CEO & Founder 1ClickMedia"
          />

        </div>
      </div>
    </section>
  )
}
