'use client'

import { useState } from 'react'
import { Sparkles, Heart, Zap, Shield, Star, ArrowRight } from 'lucide-react'

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      id: 0,
      title: 'Tratamentos Faciais',
      description: 'Procedimentos avançados para rejuvenescimento e revitalização da pele',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      treatments: [
        'Limpeza de Pele Profissional',
        'Hidratação Intensiva',
        'Peeling Químico',
        'Microagulhamento',
        'Radiofrequência Facial'
      ],
      price: 'A partir de R$ 150'
    },
    {
      id: 1,
      title: 'Tratamentos Corporais',
      description: 'Procedimentos para modelagem, redução de medidas e bem-estar',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      treatments: [
        'Drenagem Linfática',
        'Massagem Relaxante',
        'Criolipólise',
        'Radiofrequência Corporal',
        'Carboxiterapia'
      ],
      price: 'A partir de R$ 200'
    },
    {
      id: 2,
      title: 'Estética Avançada',
      description: 'Tecnologia de ponta para resultados excepcionais',
      image: 'https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      treatments: [
        'Laser Facial',
        'Preenchimento Labial',
        'Botox',
        'Fios de Sustentação',
        'Harmonização Facial'
      ],
      price: 'A partir de R$ 300'
    }
  ]

  const features = [
    { icon: Shield, text: 'Equipamentos Certificados' },
    { icon: Star, text: 'Profissionais Especializados' },
    { icon: Heart, text: 'Ambiente Acolhedor' },
    { icon: Zap, text: 'Resultados Garantidos' }
  ]

  return (
    <section id="services" className="section-padding bg-brand-beige">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de tratamentos estéticos com tecnologia de ponta, 
            realizados por profissionais especializados em um ambiente seguro e acolhedor.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeService === index
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-primary-50'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {services[activeService].title}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {services[activeService].description}
                </p>
                <div className="text-2xl font-bold text-primary-600 mb-6">
                  {services[activeService].price}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-gray-900">Tratamentos Incluídos:</h4>
                <ul className="space-y-2">
                  {services[activeService].treatments.map((treatment, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Sparkles size={20} className="text-primary-500" />
                      <span className="text-gray-700">{treatment}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Agendar Consulta
                </a>
                <a
                  href="#contact"
                  className="btn-secondary"
                >
                  Mais Informações
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={services[activeService].image}
                  alt={services[activeService].title}
                  className="w-full h-96 object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <Star size={20} className="text-brand-taupe fill-current" />
                    <span className="font-semibold">4.9/5</span>
                    <span className="text-gray-300">(127 avaliações)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-600 transition-colors duration-300">
                <feature.icon size={32} className="text-primary-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">{feature.text}</h4>
            </div>
          ))}
        </div>

        {/* Gallery Preview */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Galeria de Resultados
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
            ].map((image, index) => (
              <div key={index} className="relative overflow-hidden rounded-lg shadow-lg group">
                <img
                  src={image}
                  alt={`Resultado ${index + 1}`}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ArrowRight size={32} className="text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
