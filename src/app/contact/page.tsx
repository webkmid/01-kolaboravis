// src/app/contact/page.tsx
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Portfolio from '@/components/sections/Portofolio'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'

export default function ContactPage() {
  return (
    // Menggunakan className yang sama persis dengan page utama agar styling konsisten
    <main className="min-h-screen bg-[#020617] selection:bg-amber-500 selection:text-black">
      {/* Kita memanggil semua komponen yang sama dengan landing page utama.
          Ini memastikan user merasa tetap berada di website yang sama (duplicate feel).
      */}
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />

      {/* BAGIAN PENTING:
          Kita memanggil komponen CTA dengan prop isContactPage={true}.
          Ini akan memicu logika di dalam CTA.tsx untuk mengubah link dari Form ke WhatsApp.
      */}
      <CTA isContactPage={true} />
    </main>
  )
}