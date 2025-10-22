'use client'

import { useState, useEffect } from 'react'
import { 
  Settings, 
  Image, 
  FileText, 
  Users, 
  Video, 
  Phone, 
  Instagram,
  Save,
  Eye,
  Edit,
  Plus,
  Trash2
} from 'lucide-react'
import ImageUpload from '@/components/ImageUpload'
import { getContent, saveContent, updateContent, type SiteContent } from '@/lib/content'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('hero')
  const [content, setContent] = useState<SiteContent | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const loadContent = () => {
      const siteContent = getContent()
      setContent(siteContent)
      setIsLoading(false)
    }
    loadContent()
  }, [])

  const handleSave = async (section: keyof SiteContent, data: any) => {
    setIsSaving(true)
    try {
      updateContent(section, data)
      setContent(getContent())
      // Simular delay de salvamento
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Erro ao salvar:', error)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-brand-taupe border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">Erro ao carregar conteúdo</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'hero', label: 'Hero Section', icon: Image },
    { id: 'services', label: 'Serviços', icon: FileText },
    { id: 'about', label: 'Quem Somos', icon: Users },
    { id: 'videos', label: 'Instagram', icon: Video },
    { id: 'contact', label: 'Contato', icon: Phone },
    { id: 'social', label: 'Redes Sociais', icon: Instagram }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-brand-taupe rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Painel Administrativo</h1>
                <p className="text-sm text-gray-500">Gerencie o conteúdo do site</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-brand-taupe hover:text-brand-dark transition-colors"
              >
                <Eye size={20} />
                <span>Ver Site</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Seções</h3>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-brand-taupe text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm">
              {/* Hero Section */}
              {activeTab === 'hero' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Hero Section</h2>
                    <button 
                      onClick={() => handleSave('hero', content.hero)}
                      disabled={isSaving}
                      className="btn-primary flex items-center space-x-2 disabled:opacity-50"
                    >
                      {isSaving ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Save size={20} />
                      )}
                      <span>{isSaving ? 'Salvando...' : 'Salvar'}</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título Principal
                      </label>
                      <input
                        type="text"
                        value={content.hero.title}
                        onChange={(e) => setContent({...content, hero: {...content.hero, title: e.target.value}})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subtítulo
                      </label>
                      <textarea
                        rows={3}
                        value={content.hero.subtitle}
                        onChange={(e) => setContent({...content, hero: {...content.hero, subtitle: e.target.value}})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <ImageUpload
                        label="Imagem Principal"
                        currentImage={content.hero.mainImage}
                        onImageSelect={(file) => {
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = (e) => {
                              setContent({...content, hero: {...content.hero, mainImage: e.target?.result as string}})
                            }
                            reader.readAsDataURL(file)
                          }
                        }}
                        aspectRatio="landscape"
                      />
                      <ImageUpload
                        label="Imagem Secundária"
                        currentImage={content.hero.secondaryImage}
                        onImageSelect={(file) => {
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = (e) => {
                              setContent({...content, hero: {...content.hero, secondaryImage: e.target?.result as string}})
                            }
                            reader.readAsDataURL(file)
                          }
                        }}
                        aspectRatio="landscape"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Services Section */}
              {activeTab === 'services' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Serviços</h2>
                    <button className="btn-primary flex items-center space-x-2">
                      <Save size={20} />
                      <span>Salvar</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título da Seção
                      </label>
                      <input
                        type="text"
                        defaultValue="Nossos Serviços"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descrição
                      </label>
                      <textarea
                        rows={3}
                        defaultValue="Oferecemos uma gama completa de tratamentos estéticos com tecnologia de ponta, realizados por profissionais especializados em um ambiente seguro e acolhedor."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-gray-900">Tratamentos</h3>
                      {['Tratamentos Faciais', 'Tratamentos Corporais', 'Estética Avançada'].map((service, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium text-gray-900">{service}</h4>
                            <button className="text-red-600 hover:text-red-700">
                              <Edit size={16} />
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Descrição
                              </label>
                              <textarea
                                rows={2}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Preço
                              </label>
                              <input
                                type="text"
                                placeholder="A partir de R$ 150"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* About Section */}
              {activeTab === 'about' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Quem Somos</h2>
                    <button className="btn-primary flex items-center space-x-2">
                      <Save size={20} />
                      <span>Salvar</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título da Seção
                      </label>
                      <input
                        type="text"
                        defaultValue="Quem Somos"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descrição Principal
                      </label>
                      <textarea
                        rows={4}
                        defaultValue="Uma clínica de estética moderna e inovadora, dedicada a realçar a beleza natural de cada cliente com tratamentos seguros e resultados excepcionais."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-gray-900">Nossa História</h3>
                      <textarea
                        rows={4}
                        defaultValue="Fundada em 2019, a Curativa Clínica nasceu do sonho de oferecer tratamentos estéticos de alta qualidade em um ambiente acolhedor e seguro."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-gray-900">Equipe</h3>
                      {['Dr. Ana Silva - Diretora Médica', 'Marina Costa - Esteticista Sênior', 'Carla Santos - Terapeuta Corporal'].map((member, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                              <Users size={24} className="text-gray-400" />
                            </div>
                            <div className="flex-1">
                              <input
                                type="text"
                                defaultValue={member}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Videos Section */}
              {activeTab === 'videos' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Instagram</h2>
                    <button className="btn-primary flex items-center space-x-2">
                      <Save size={20} />
                      <span>Salvar</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título da Seção
                      </label>
                      <input
                        type="text"
                        defaultValue="Nosso Instagram"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descrição
                      </label>
                      <textarea
                        rows={3}
                        defaultValue="Acompanhe nosso trabalho através de posts, stories e vídeos educativos. Siga-nos no Instagram para mais conteúdo e dicas de beleza!"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-gray-900">Posts em Destaque</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="border border-gray-200 rounded-lg p-4">
                            <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                              <Image size={32} className="text-gray-400" />
                            </div>
                            <input
                              type="text"
                              placeholder="Título do post"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent mb-2"
                            />
                            <textarea
                              rows={2}
                              placeholder="Descrição do post"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Section */}
              {activeTab === 'contact' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Contato</h2>
                    <button className="btn-primary flex items-center space-x-2">
                      <Save size={20} />
                      <span>Salvar</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Título da Seção
                      </label>
                      <input
                        type="text"
                        defaultValue="Entre em Contato"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Descrição
                      </label>
                      <textarea
                        rows={3}
                        defaultValue="Estamos prontos para cuidar da sua beleza. Agende sua consulta e descubra como podemos realçar sua beleza natural."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone Principal
                        </label>
                        <input
                          type="tel"
                          defaultValue="(91) 99999-9999"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          defaultValue="contato@curativaclinica.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-gray-900">Unidades</h3>
                      {['Belém', 'Abaetetuba', 'Cametá', 'Barcarena'].map((unit, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-3">{unit}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Endereço
                              </label>
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Telefone
                              </label>
                              <input
                                type="tel"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Social Media Section */}
              {activeTab === 'social' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Redes Sociais</h2>
                    <button className="btn-primary flex items-center space-x-2">
                      <Save size={20} />
                      <span>Salvar</span>
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Instagram
                      </label>
                      <input
                        type="url"
                        defaultValue="https://www.instagram.com/curativa_clinicaa/"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        WhatsApp
                      </label>
                      <input
                        type="tel"
                        defaultValue="5591999999999"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Facebook (opcional)
                      </label>
                      <input
                        type="url"
                        placeholder="https://facebook.com/curativaclinica"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-taupe focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
