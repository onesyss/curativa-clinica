import { Instagram, Phone, MapPin, Clock, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-4 mb-4">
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
                  <h3 className="text-2xl font-bold text-white">Curativa</h3>
                  <p className="text-gray-400">Clínica de Estética</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Transformamos sua beleza natural com procedimentos modernos, seguros e eficazes. 
                Sua jornada para o bem-estar começa aqui.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/curativa_clinicaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/5591999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors"
                >
                  <Phone size={20} />
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone size={18} className="text-primary-400" />
                  <a href="tel:+5591999999999" className="text-gray-300 hover:text-white transition-colors">
                    (91) 99999-9999
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={18} className="text-primary-400" />
                  <a href="mailto:contato@curativaclinica.com" className="text-gray-300 hover:text-white transition-colors">
                    contato@curativaclinica.com
                  </a>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin size={18} className="text-primary-400 mt-1" />
                  <span className="text-gray-300">
                    4 Unidades<br />
                    Belém, Abaetetuba, Cametá e Barcarena
                  </span>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Horário de Funcionamento</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Clock size={18} className="text-primary-400" />
                  <span className="text-gray-300">Seg - Sex: 8h às 18h</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock size={18} className="text-primary-400" />
                  <span className="text-gray-300">Sáb: 8h às 14h</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock size={18} className="text-primary-400" />
                  <span className="text-gray-300">Dom: Fechado</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Curativa Clínica. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#terms" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
