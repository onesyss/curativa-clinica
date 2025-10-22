'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Instagram, MessageCircle, Send } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    unit: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simular envio do formulário
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Aqui você integraria com um serviço de email ou WhatsApp
    const whatsappMessage = `Olá! Gostaria de agendar uma consulta:
    
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}
Unidade de interesse: ${formData.unit}
Serviço de interesse: ${formData.service}
Mensagem: ${formData.message}`

    const whatsappUrl = `https://wa.me/5591999999999?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappUrl, '_blank')
    
    setIsSubmitting(false)
    setFormData({ name: '', email: '', phone: '', service: '', unit: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const services = [
    'Tratamentos Faciais',
    'Tratamentos Corporais',
    'Estética Avançada',
    'Consulta de Avaliação',
    'Outros'
  ]

  const units = [
    {
      city: 'Belém',
      address: 'Av. Presidente Vargas, 123 - Centro',
      phone: '(91) 99999-9999',
      district: 'Belém, PA - 66020-000'
    },
    {
      city: 'Abaetetuba',
      address: 'Rua da República, 456 - Centro',
      phone: '(91) 99999-8888',
      district: 'Abaetetuba, PA - 68440-000'
    },
    {
      city: 'Cametá',
      address: 'Travessa 14 de Abril, 789',
      phone: '(91) 99999-7777',
      district: 'Cametá, PA - 68400-000'
    },
    {
      city: 'Barcarena',
      address: 'Rua do Comércio, 321 - Centro',
      phone: '(91) 99999-6666',
      district: 'Barcarena, PA - 68445-000'
    }
  ]

  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone Central',
      info: '(91) 99999-9999',
      link: 'tel:+5591999999999',
      description: 'WhatsApp disponível'
    },
    {
      icon: Mail,
      title: 'Email',
      info: 'contato@curativaclinica.com',
      link: 'mailto:contato@curativaclinica.com',
      description: 'Envie sua dúvida por email'
    },
    {
      icon: MapPin,
      title: '4 Unidades',
      info: 'Belém, Abaetetuba, Cametá e Barcarena',
      link: '#units',
      description: 'Clique para ver endereços'
    },
    {
      icon: Clock,
      title: 'Horário',
      info: 'Seg-Sex: 8h às 18h',
      link: '#',
      description: 'Sáb: 8h às 14h'
    }
  ]

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Entre em <span className="gradient-text">Contato</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para cuidar da sua beleza. Agende sua consulta e 
            descubra como podemos realçar sua beleza natural.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Agende sua Consulta
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Unidade de Interesse *
                  </label>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Selecione uma unidade</option>
                    {units.map((unit) => (
                      <option key={unit.city} value={unit.city}>{unit.city}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Serviço de Interesse
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Selecione um serviço</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Conte-nos sobre suas expectativas e dúvidas..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Enviar Mensagem</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : undefined}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                      <item.icon size={24} className="text-primary-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-primary-600 font-medium">{item.info}</p>
                      <p className="text-sm text-gray-500">{item.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>


            {/* Social Media */}
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Siga-nos no Instagram
              </h3>
              <p className="text-gray-600 mb-6">
                Acompanhe nosso trabalho, dicas de beleza e resultados reais 
                através do nosso Instagram.
              </p>
              
              <a
                href="https://www.instagram.com/curativa_clinicaa/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Instagram size={24} />
                <span>@curativa_clinicaa</span>
              </a>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {[
                  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                  'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
                  'https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
                ].map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Instagram post ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                  />
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="font-bold text-gray-900 mb-4">Ações Rápidas</h4>
              <div className="space-y-3">
                <a
                  href="https://wa.me/5591999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-green-600 hover:text-green-700 font-semibold transition-colors"
                >
                  <MessageCircle size={20} />
                  <span>WhatsApp Direto</span>
                </a>
                <a
                  href="https://www.instagram.com/curativa_clinicaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-pink-600 hover:text-pink-700 font-semibold transition-colors"
                >
                  <Instagram size={20} />
                  <span>Ver Stories</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
