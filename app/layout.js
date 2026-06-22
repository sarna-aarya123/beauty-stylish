import { Playfair_Display, Lato } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
})

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-lato',
  weight: ['300', '400', '700'],
})

export const metadata = {
  title: 'Beauty Stylish | Natural Makeup Studio — Naperville, IL',
  description:
    'Beauty Stylish by Donya Askari — natural makeup studio in downtown Naperville, IL. Soft contour, highlight, and natural lashes. 5.0 stars on Booksy.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable}`}>{children}</body>
    </html>
  )
}
