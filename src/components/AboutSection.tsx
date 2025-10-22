'use client'

import { useState } from 'react'
import { Award, Users, Heart, Shield, Star, Quote } from 'lucide-react'

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    { id: 0, label: 'Nossa História', icon: Heart },
    { id: 1, label: 'Missão & Valores', icon: Award },
    { id: 2, label: 'Equipe', icon: Users }
  ]

  const team = [
    {
      name: 'Dr. Ana Silva',
      role: 'Diretora Médica',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialization: 'Dermatologia Estética',
      experience: '10+ anos'
    },
    {
      name: 'Marina Costa',
      role: 'Esteticista Sênior',
      image: 'https://images.unsplash.com/photo-1594824388852-9a0a4a5b3b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialization: 'Tratamentos Faciais',
      experience: '8+ anos'
    },
    {
      name: 'Carla Santos',
      role: 'Terapeuta Corporal',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      specialization: 'Massoterapia',
      experience: '6+ anos'
    }
  ]

  const testimonials = [
    {
      name: 'Maria Fernanda',
      text: 'A Curativa Clínica transformou minha autoestima. Os tratamentos são incríveis e a equipe é muito profissional.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      name: 'Juliana Oliveira',
      text: 'Ambiente acolhedor e resultados excepcionais. Recomendo para todas que buscam qualidade e segurança.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      name: 'Patricia Lima',
      text: 'Profissionais altamente qualificados e equipamentos modernos. Minha experiência foi perfeita!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    }
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Quem <span className="gradient-text">Somos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Uma clínica de estética moderna e inovadora, dedicada a realçar a beleza natural 
            de cada cliente com tratamentos seguros e resultados excepcionais.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-primary-50'
                }`}
              >
                <tab.icon size={20} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {activeTab === 0 && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Nossa História</h3>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Fundada em 2019, a Curativa Clínica nasceu do sonho de oferecer tratamentos 
                      estéticos de alta qualidade em um ambiente acolhedor e seguro.
                    </p>
                    <p>
                      Com mais de 5 anos de experiência, nos tornamos referência em estética 
                      no estado do Pará, atendendo em 4 unidades: Belém, Abaetetuba, Cametá e Barcarena. 
                      Combinamos tecnologia de ponta com o cuidado humanizado que cada cliente merece.
                    </p>
                    <p>
                      Nossa missão é ajudar cada pessoa a descobrir e realçar sua beleza natural, 
                      promovendo não apenas transformações físicas, mas também o bem-estar e 
                      autoestima.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Missão & Valores</h3>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <Heart size={24} className="text-primary-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Missão</h4>
                        <p className="text-gray-600">
                          Realçar a beleza natural de cada cliente através de tratamentos 
                          seguros, modernos e personalizados.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <Shield size={24} className="text-primary-600 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Valores</h4>
                        <ul className="text-gray-600 space-y-1">
                          <li>• Segurança e qualidade em todos os procedimentos</li>
                          <li>• Atendimento humanizado e personalizado</li>
                          <li>• Inovação constante em tratamentos</li>
                          <li>• Transparência e honestidade</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Nossa Equipe</h3>
                  <p className="text-gray-600 mb-6">
                    Profissionais altamente qualificados e especializados, dedicados a 
                    proporcionar a melhor experiência estética para nossos clientes.
                  </p>
                </div>
              )}
            </div>

            <div className="relative">
              {activeTab === 0 && (
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Clínica Curativa"
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl">
                    <div className="text-3xl font-bold">5+</div>
                    <div className="text-sm">Anos de Experiência</div>
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-primary-50 p-6 rounded-2xl">
                      <Award size={32} className="text-primary-600 mb-3" />
                      <h4 className="font-semibold text-gray-900">Certificações</h4>
                      <p className="text-sm text-gray-600">Anvisa e CRF</p>
                    </div>
                    <div className="bg-secondary-50 p-6 rounded-2xl">
                      <Shield size={32} className="text-secondary-600 mb-3" />
                      <h4 className="font-semibold text-gray-900">Segurança</h4>
                      <p className="text-sm text-gray-600">Protocolos rigorosos</p>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="bg-green-50 p-6 rounded-2xl">
                      <Heart size={32} className="text-green-600 mb-3" />
                      <h4 className="font-semibold text-gray-900">Cuidado</h4>
                      <p className="text-sm text-gray-600">Atendimento humanizado</p>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-2xl">
                      <Star size={32} className="text-purple-600 mb-3" />
                      <h4 className="font-semibold text-gray-900">Qualidade</h4>
                      <p className="text-sm text-gray-600">Resultados excepcionais</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 2 && (
                <div className="space-y-6">
                  {team.map((member, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{member.name}</h4>
                        <p className="text-primary-600 font-medium">{member.role}</p>
                        <p className="text-sm text-gray-600">{member.specialization}</p>
                        <p className="text-sm text-gray-500">{member.experience}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            O que Nossas Clientes Dizem
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-2xl">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote size={24} className="text-primary-600 mb-4" />
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-semibold text-gray-900">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
