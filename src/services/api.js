import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Services API
export const servicesAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/services')
      return response.data
    } catch (error) {
      console.error('Error fetching services:', error)
      return getDefaultServices()
    }
  },
  
  getById: async (id) => {
    const response = await apiClient.get(`/services/${id}`)
    return response.data
  },
  
  create: async (service) => {
    const response = await apiClient.post('/services', service)
    return response.data
  },
  
  update: async (id, service) => {
    const response = await apiClient.put(`/services/${id}`, service)
    return response.data
  },
  
  delete: async (id) => {
    const response = await apiClient.delete(`/services/${id}`)
    return response.data
  }
}

// News API
export const newsAPI = {
  getAll: async (limit = 10, skip = 0) => {
    try {
      const response = await apiClient.get('/news', { params: { limit, skip } })
      return response.data
    } catch (error) {
      console.error('Error fetching news:', error)
      return getDefaultNews()
    }
  },
  
  getFeatured: async () => {
    const response = await apiClient.get('/news/featured')
    return response.data
  },
  
  getById: async (id) => {
    const response = await apiClient.get(`/news/${id}`)
    return response.data
  }
}

// Social Media API
export const socialMediaAPI = {
  getByPlatform: async (platform, limit = 10) => {
    try {
      const response = await apiClient.get(`/social/${platform}`, { params: { limit } })
      return response.data
    } catch (error) {
      console.error(`Error fetching ${platform} posts:`, error)
      return getDefaultSocialPosts(platform)
    }
  },
  
  getAll: async (limit = 20) => {
    const response = await apiClient.get('/social', { params: { limit } })
    return response.data
  }
}

// Fallback data
function getDefaultServices() {
  return [
    {
      icon: 'fas fa-balance-scale',
      title: 'OPERACIONES DE CUSTODIA',
      description: 'Información sobre los Servicios de Custodia para el Área del Condado de Los Ángeles: direcciones de cárceles, números de contacto, programación de visitas.',
      link: '#custody'
    },
    {
      icon: 'fas fa-building',
      title: 'ESTACIONES DE PATRULLA',
      description: 'Localiza la comisaría del Sheriff del Condado de Los Ángeles que patrulla tu zona.',
      link: '#stations'
    },
    {
      icon: 'fas fa-gavel',
      title: 'SERVICIOS JUDICIALES',
      description: 'Los servicios judiciales incluyen: juzgados, oficinas de la función pública y centros de inspección de vehículos.',
      link: '#court'
    },
    {
      icon: 'fas fa-user-plus',
      title: 'ÚNETE AL LASD',
      description: 'El Departamento del Sheriff busca personas cualificadas que deseen iniciar su carrera en la aplicación de la ley.',
      link: '#careers'
    },
    {
      icon: 'fas fa-file-alt',
      title: 'REGISTROS E IDENTIFICACIÓN',
      description: 'Las responsabilidades incluyen el archivo, la retención y la divulgación de los registros del Departamento.',
      link: '#records'
    },
    {
      icon: 'fas fa-eye',
      title: 'TRANSPARENCIA',
      description: 'El Departamento cree en la transparencia respecto a sus actividades y labores policiales.',
      link: '#transparency'
    }
  ]
}

function getDefaultNews() {
  return [
    {
      image: '/assets/news1.jpg',
      date: '2025-11-21',
      title: 'Deposite fondos en línea para los reclusos',
      excerpt: 'A partir del lunes 28 de julio de 2025, el Departamento del Sheriff comenzará a recibir depósitos en línea.',
      link: '#news1'
    },
    {
      image: '/assets/news2.jpg',
      date: '2025-11-15',
      title: 'Nuevas iniciativas de seguridad comunitaria',
      excerpt: 'El Departamento del Sheriff anuncia nuevos programas para fortalecer la relación con la comunidad.',
      link: '#news2'
    },
    {
      image: '/assets/news3.jpg',
      date: '2025-11-10',
      title: 'Actualización sobre programas de prevención',
      excerpt: 'Conozca los últimos desarrollos en nuestros programas de prevención del delito.',
      link: '#news3'
    }
  ]
}

function getDefaultSocialPosts(platform) {
  const instagram = [
    {
      image: '/assets/instagram1.jpg',
      text: 'El Departamento del Sheriff extiende sus condolencias al Departamento de Policía de Alhambra por el fallecimiento del oficial Alec Sanders.',
      date: '2025-11-21'
    },
    {
      image: '/assets/instagram2.jpg',
      text: 'Agradecemos a todos los miembros de nuestra comunidad por su apoyo continuo. Juntos hacemos la diferencia.',
      date: '2025-11-20'
    },
    {
      image: '/assets/instagram3.jpg',
      text: 'Nuestro compromiso es servir y proteger a todos los residentes del Condado de Los Ángeles.',
      date: '2025-11-19'
    }
  ]

  const twitter = [
    {
      text: 'Se esperan más lluvias. Siga los consejos de seguridad y regístrese para recibir alertas de emergencia.',
      date: '2025-11-20'
    },
    {
      text: 'Recordatorio: Si necesita conducir durante la tormenta, hágalo despacio y con precaución.',
      date: '2025-11-19'
    },
    {
      text: 'Gracias a todos los que participaron en nuestro evento comunitario de seguridad.',
      date: '2025-11-18'
    }
  ]

  return platform === 'instagram' ? instagram : twitter
}

export default apiClient
