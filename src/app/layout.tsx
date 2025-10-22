import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Curativa Clínica - Estética e Bem-Estar',
  description: 'Clínica de estética especializada em tratamentos faciais, corporais e bem-estar. Transforme sua beleza natural com nossos procedimentos modernos e seguros.',
  keywords: 'estética, clínica, beleza, tratamentos faciais, corporais, bem-estar',
  authors: [{ name: 'Curativa Clínica' }],
  openGraph: {
    title: 'Curativa Clínica - Estética e Bem-Estar',
    description: 'Transforme sua beleza natural com nossos procedimentos modernos e seguros.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
