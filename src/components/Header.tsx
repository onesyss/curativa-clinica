'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Instagram, Phone, MapPin } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Início', href: '#home' },
    { name: 'Serviços', href: '#services' },
    { name: 'Quem Somos', href: '#about' },
    { name: 'Vídeos', href: '#videos' },
    { name: 'Contato', href: '#contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              {/* Logo Curativa - Frasco estilizado */}
              <div className="w-16 h-20 relative">
                {/* Frasco base */}
                <div className="absolute bottom-0 left-0 w-12 h-16 bg-brand-taupe rounded-b-lg"></div>
                {/* Boca do frasco */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-4 bg-brand-taupe rounded-t-lg"></div>
                {/* Letra C estilizada */}
                <div className="absolute bottom-2 left-2 w-8 h-12 border-4 border-brand-beige rounded-l-full"></div>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-brand-taupe">Curativa</h1>
              <p className="text-sm text-brand-taupe/70">Clínica de Estética</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Contact Info & Social */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="https://www.instagram.com/curativa_clinicaa/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
            >
              <Instagram size={20} />
              <span className="text-sm font-medium">@curativa_clinicaa</span>
            </a>
            <a
              href="tel:+5591999999999"
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Phone size={18} />
              <span className="text-sm">(91) 99999-9999</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-primary-600 font-medium py-2 transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-200 space-y-3">
                <a
                  href="https://www.instagram.com/curativa_clinicaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-primary-600"
                >
                  <Instagram size={20} />
                  <span>@curativa_clinicaa</span>
                </a>
                <a
                  href="tel:+5591999999999"
                  className="flex items-center space-x-2 text-gray-600"
                >
                  <Phone size={18} />
                  <span>(91) 99999-9999</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
