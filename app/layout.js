import '../styles/globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Chatbot from '../components/Chatbot'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
  title: 'Queen of Sheba',
  description: 'Authentic Ethiopian Cuisine in Oklahoma City',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-pagebg text-white antialiased">
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <Chatbot />
        <Analytics />
      </body>
    </html>
  )
}
