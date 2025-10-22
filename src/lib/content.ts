// Sistema de gerenciamento de conteúdo do site
export interface SiteContent {
  hero: {
    title: string
    subtitle: string
    mainImage: string
    secondaryImage: string
  }
  services: {
    title: string
    description: string
    treatments: {
      id: string
      name: string
      description: string
      price: string
      image: string
    }[]
  }
  about: {
    title: string
    description: string
    history: string
    team: {
      id: string
      name: string
      role: string
      specialization: string
      experience: string
      image: string
    }[]
  }
  videos: {
    title: string
    description: string
    posts: {
      id: string
      title: string
      description: string
      image: string
      likes: number
      comments: number
      duration: string
    }[]
  }
  contact: {
    title: string
    description: string
    phone: string
    email: string
    units: {
      id: string
      city: string
      address: string
      phone: string
      district: string
    }[]
  }
  social: {
    instagram: string
    whatsapp: string
    facebook?: string
  }
}

// Conteúdo padrão do site
export const defaultContent: SiteContent = {
  hero: {
    title: "Transforme sua Beleza Natural",
    subtitle: "Descubra os tratamentos mais modernos e seguros para realçar sua beleza natural. Atendemos em 4 unidades: Belém, Abaetetuba, Cametá e Barcarena.",
    mainImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  services: {
    title: "Nossos Serviços",
    description: "Oferecemos uma gama completa de tratamentos estéticos com tecnologia de ponta, realizados por profissionais especializados em um ambiente seguro e acolhedor.",
    treatments: [
      {
        id: "1",
        name: "Tratamentos Faciais",
        description: "Procedimentos avançados para rejuvenescimento e revitalização da pele",
        price: "A partir de R$ 150",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "2",
        name: "Tratamentos Corporais",
        description: "Procedimentos para modelagem, redução de medidas e bem-estar",
        price: "A partir de R$ 200",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "3",
        name: "Estética Avançada",
        description: "Tecnologia de ponta para resultados excepcionais",
        price: "A partir de R$ 300",
        image: "https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  about: {
    title: "Quem Somos",
    description: "Uma clínica de estética moderna e inovadora, dedicada a realçar a beleza natural de cada cliente com tratamentos seguros e resultados excepcionais.",
    history: "Fundada em 2019, a Curativa Clínica nasceu do sonho de oferecer tratamentos estéticos de alta qualidade em um ambiente acolhedor e seguro. Com mais de 5 anos de experiência, nos tornamos referência em estética no estado do Pará, atendendo em 4 unidades: Belém, Abaetetuba, Cametá e Barcarena. Combinamos tecnologia de ponta com o cuidado humanizado que cada cliente merece.",
    team: [
      {
        id: "1",
        name: "Dr. Ana Silva",
        role: "Diretora Médica",
        specialization: "Dermatologia Estética",
        experience: "10+ anos",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "2",
        name: "Marina Costa",
        role: "Esteticista Sênior",
        specialization: "Tratamentos Faciais",
        experience: "8+ anos",
        image: "https://images.unsplash.com/photo-1594824388852-9a0a4a5b3b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "3",
        name: "Carla Santos",
        role: "Terapeuta Corporal",
        specialization: "Massoterapia",
        experience: "6+ anos",
        image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  videos: {
    title: "Nosso Instagram",
    description: "Acompanhe nosso trabalho através de posts, stories e vídeos educativos. Siga-nos no Instagram para mais conteúdo e dicas de beleza!",
    posts: [
      {
        id: "1",
        title: "Tratamento Facial Completo",
        description: "Veja o processo completo do nosso tratamento facial premium",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        likes: 1247,
        comments: 89,
        duration: "2:34"
      },
      {
        id: "2",
        title: "Resultados de Microagulhamento",
        description: "Antes e depois de 3 sessões de microagulhamento",
        image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        likes: 2156,
        comments: 156,
        duration: "1:45"
      },
      {
        id: "3",
        title: "Dia a Dia na Clínica",
        description: "Um tour pela nossa clínica e procedimentos",
        image: "https://images.unsplash.com/photo-1594736797933-d0c0b0b0b0b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        likes: 892,
        comments: 67,
        duration: "3:12"
      },
      {
        id: "4",
        title: "Dicas de Skincare",
        description: "Rotina de cuidados com a pele em casa",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        likes: 3421,
        comments: 234,
        duration: "4:28"
      }
    ]
  },
  contact: {
    title: "Entre em Contato",
    description: "Estamos prontos para cuidar da sua beleza. Agende sua consulta e descubra como podemos realçar sua beleza natural.",
    phone: "(91) 99999-9999",
    email: "contato@curativaclinica.com",
    units: [
      {
        id: "1",
        city: "Belém",
        address: "Av. Presidente Vargas, 123 - Centro",
        phone: "(91) 99999-9999",
        district: "Belém, PA - 66020-000"
      },
      {
        id: "2",
        city: "Abaetetuba",
        address: "Rua da República, 456 - Centro",
        phone: "(91) 99999-8888",
        district: "Abaetetuba, PA - 68440-000"
      },
      {
        id: "3",
        city: "Cametá",
        address: "Travessa 14 de Abril, 789",
        phone: "(91) 99999-7777",
        district: "Cametá, PA - 68400-000"
      },
      {
        id: "4",
        city: "Barcarena",
        address: "Rua do Comércio, 321 - Centro",
        phone: "(91) 99999-6666",
        district: "Barcarena, PA - 68445-000"
      }
    ]
  },
  social: {
    instagram: "https://www.instagram.com/curativa_clinicaa/",
    whatsapp: "5591999999999",
    facebook: ""
  }
}

// Funções para gerenciar o conteúdo
export const getContent = (): SiteContent => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('curativa-content')
    return stored ? JSON.parse(stored) : defaultContent
  }
  return defaultContent
}

export const saveContent = (content: SiteContent): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('curativa-content', JSON.stringify(content))
  }
}

export const updateContent = (section: keyof SiteContent, data: any): void => {
  const currentContent = getContent()
  const updatedContent = {
    ...currentContent,
    [section]: { ...currentContent[section], ...data }
  }
  saveContent(updatedContent)
}
