import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Script from 'next/script'
// 1. Import font dari next/font/google
import { Hanken_Grotesk } from 'next/font/google'

// 2. Konfigurasi font
const hankenGrotesk = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  // Masukkan weights yang kamu pakai di Figma (misal: 400, 600 untuk semibold, 700)
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-hanken', // Ini akan menjadi CSS Variable
})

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
    <html lang="en" className={`scroll-smooth ${hankenGrotesk.variable}`}>
      <head>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '880666144547888');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>

      {/* 3. Tambahkan font-hanken ke body agar jadi font default */}
      <body className="bg-[#0A1233] text-white font-hanken">
        <Navbar />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  )
}