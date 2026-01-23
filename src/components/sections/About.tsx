import {
  aha,
  astra,
  blu,
  bolde,
  CameraAlt,
  century,
  clickMedia,
  gococo,
  kemenkes,
  lockerwear,
  metamorphosys,
  MilitaryTech,
  olbas,
  ot,
  panama,
  PeopleAlt,
  snickers,
  sukiya,
  Xander,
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

  const partners = [clickMedia, metamorphosys, Xander]

  return (
    <section
      className="py-20 px-6  bg-linear-to-t from-[#040928] to-[#1A2274]"
      id="about"
    >
      <div className="container mx-auto px-6 text-center max-w-3xl mb-24">
        <p className="text-blue-1 font-bold text-[16px] mb-3.5 font-[Hanken_Grotesk]">
          ABOUT US
        </p>
        <h2 className="text-spark-orange-light text-3xl font-semibold font-[Hanken_Grotesk]">
          Who We Are
        </h2>
        <p className="mt-6 text-gray-300 font-[Hanken_Grotesk]">
          For 3+ years and across 150+ brands in various industries, we've
          crafted visuals and creative solutions that elevate brand identity.
          Your ideas guide the vision; our expertise brings it to life.
        </p>
      </div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-2 text-blue-1 font-[Hanken_Grotesk]">
            Trusted By Leading Brands
          </h2>
          <p className="text-gray-500 font-[Hanken_Grotesk]">
            We've partnered with industry leaders across multiple sectors
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500 justify-center items-center justify-items-center">
          {brands.map((brand, index) => (
            <Image
              priority
              src={brand}
              alt="Follow us on Twitter"
              key={index}
              className="justify-center"
            />
          ))}
        </div>

        {/* Partners Section */}
        <div className="mt-24 p-10 bg-[#080d3f] rounded-2xl">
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
                className="w-35"
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-t border-white/5 pt-16 my-14">
          {/* Item 1 */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-[#0061FF] rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
              <Image priority src={MilitaryTech} alt="medal" />
            </div>
            <h3 className="text-5xl font-bold text-amber-500 mb-2">150+</h3>
            <p className="text-white font-bold text-lg leading-tight font-[Hanken_Grotesk]">
              Brands Served
            </p>
            <p className="text-gray-400 text-sm mt-1 font-[Hanken_Grotesk]">
              Across multiple industries worldwide
            </p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-[#0061FF] rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
              <Image priority src={CameraAlt} alt="camera" />
            </div>
            <h3 className="text-5xl font-bold text-amber-500 mb-2 font-[Hanken_Grotesk]">
              3+
            </h3>
            <p className="text-white font-bold text-lg leading-tight font-[Hanken_Grotesk]">
              Years Experience
            </p>
            <p className="text-gray-400 text-sm mt-1 font-[Hanken_Grotesk]">
              Delivering creative excellence
            </p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-[#0061FF] rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
              <Image priority src={PeopleAlt} alt="people" />
            </div>
            <h3 className="text-5xl font-bold text-amber-500 mb-2 font-[Hanken_Grotesk]">
              350+
            </h3>
            <p className="text-white font-bold text-lg leading-tight font-[Hanken_Grotesk]">
              Projects Completed
            </p>
            <p className="text-gray-400 text-sm mt-1 font-[Hanken_Grotesk]">
              Collaborating for success
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
