import {
  aha,
  astra,
  blu,
  bolde,
  century,
  clickMedia,
  gococo,
  kemenkes,
  lockerwear,
  metamorphosys,
  olbas,
  ot,
  panama,
  predikt,
  snickers,
  sukiya,
  yuasa,
} from '@/assets/icons'
import Image from 'next/image'

export default function About() {
  const brands = [
    ot,
    yuasa,
    blu,
    sukiya,
    astra,
    kemenkes,
    aha,
    lockerwear,
    century,
    snickers,
    bolde,
    olbas,
    gococo,
    panama,
  ]

  const partners = [clickMedia, metamorphosys, predikt]

  return (
    <section
      className="py-20 px-6 border-b border-gray-100 bg-linear-to-t from-[#040928] to-[#1A2274]"
      id="about"
    >
      <div className="container mx-auto px-6 text-center max-w-3xl mb-24">
        <p className="text-blue-1 font-bold text-[16px] mb-3.5">About US</p>
        <h2 className="text-spark-orange-light text-3xl font-semibold">
          Who We Are
        </h2>
        <p className="mt-6 text-gray-300">
          For 3+ years and across 150+ brands in various industries, we've
          crafted visuals and creative solutions that elevate brand identity.
          Your ideas guide the vision; our expertise brings it to life.
        </p>
      </div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-2">Trusted By Leading Brands</h2>
          <p className="text-gray-500">
            We've partnered with industry leaders across multiple sectors
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, index) => (
            <Image
              priority
              src={brand}
              alt="Follow us on Twitter"
              key={index}
            />
          ))}
        </div>

        {/* Partners Section */}
        <div className="mt-16 p-10 bg-[#0B1046] rounded-2xl">
          <p className="text-center text-sm text-gray-400 mb-6 uppercase tracking-wider">
            Our Partners
          </p>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {partners.map((partners, index) => (
              <Image
                priority
                src={partners}
                alt="Follow us on Twitter"
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
