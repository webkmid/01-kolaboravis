import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Kolaboravis – Creative Studio',
  description: 'Creative studio for branding and digital execution',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0A1233] text-white">
        <Navbar />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  )
}
