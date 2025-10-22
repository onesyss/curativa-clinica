'use client'

import { useState } from 'react'
import { Play, Instagram, ExternalLink, Heart, MessageCircle } from 'lucide-react'

export default function VideoSection() {
  const [activeTab, setActiveTab] = useState(0)

  const videoCategories = [
    { id: 0, label: 'Instagram', icon: Instagram }
  ]

  const instagramVideos = [
    {
      id: 1,
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      title: 'Tratamento Facial Completo',
      description: 'Veja o processo completo do nosso tratamento facial premium',
      likes: 1247,
      comments: 89,
      duration: '2:34',
      url: 'https://www.instagram.com/curativa_clinicaa/'
    },
    {
      id: 2,
      thumbnail: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      title: 'Resultados de Microagulhamento',
      description: 'Antes e depois de 3 sessões de microagulhamento',
      likes: 2156,
      comments: 156,
      duration: '1:45',
      url: 'https://www.instagram.com/curativa_clinicaa/'
    },
    {
      id: 3,
      thumbnail: 'https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      title: 'Dia a Dia na Clínica',
      description: 'Um tour pela nossa clínica e procedimentos',
      likes: 892,
      comments: 67,
      duration: '3:12',
      url: 'https://www.instagram.com/curativa_clinicaa/'
    },
    {
      id: 4,
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      title: 'Dicas de Skincare',
      description: 'Rotina de cuidados com a pele em casa',
      likes: 3421,
      comments: 234,
      duration: '4:28',
      url: 'https://www.instagram.com/curativa_clinicaa/'
    }
  ]

  const currentVideos = instagramVideos

  return (
    <section id="videos" className="section-padding bg-gradient-to-br from-brand-light to-brand-beige">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Nosso <span className="gradient-text">Instagram</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Acompanhe nosso trabalho através de posts, stories e vídeos educativos. 
            Siga-nos no Instagram para mais conteúdo e dicas de beleza!
          </p>
        </div>


        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentVideos.map((video) => (
            <div key={video.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <Play size={32} className="text-white" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                  {video.duration}
                </div>
                {activeTab === 0 && (
                  <div className="absolute top-4 left-4">
                    <Instagram size={20} className="text-white" />
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{video.description}</p>
                
                {activeTab === 0 ? (
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Heart size={16} />
                        <span>{video.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle size={16} />
                        <span>{video.comments}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 mb-4">
                    {video.views} visualizações
                  </div>
                )}

                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                >
                  <span>Assistir</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
