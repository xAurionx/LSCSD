import axios from 'axios'

const API_BASE_URL = 'http://localhost:5241/api/'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor para agregar el token JWT a todas las peticiones
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para manejar errores de autenticación
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido, limpiar localStorage y redirigir a login
      localStorage.removeItem('authToken')
      localStorage.removeItem('userId')
      localStorage.removeItem('discordUsername')
      localStorage.removeItem('discordAvatar')
      localStorage.removeItem('applicationRoles')
      localStorage.removeItem('characters')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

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

// Users API
export const usersAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/auth/users')
      return response.data
    } catch (error) {
      console.error('Error fetching users:', error)
      throw error
    }
  },
  
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/auth/profile/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching user:', error)
      throw error
    }
  },
  
  updateRoles: async (id, roles) => {
    try {
      const response = await apiClient.put(`/auth/roles/${id}`, { applicationRoles: roles })
      return response.data
    } catch (error) {
      console.error('Error updating user roles:', error)
      throw error
    }
  },
  
  updateProfile: async (id, profileData) => {
    try {
      const response = await apiClient.put(`/auth/profile/${id}`, profileData)
      return response.data
    } catch (error) {
      console.error('Error updating user profile:', error)
      throw error
    }
  }
}

// Reports API
export const reportsAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/reports')
      return response.data
    } catch (error) {
      console.error('Error fetching reports:', error)
      throw error
    }
  },
  
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/reports/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching report:', error)
      throw error
    }
  },
  
  create: async (reportData) => {
    try {
      const response = await apiClient.post('/reports', reportData)
      return response.data
    } catch (error) {
      console.error('Error creating report:', error)
      throw error
    }
  },
  
  updateStatus: async (id, status) => {
    try {
      const response = await apiClient.put(`/reports/${id}/status`, { status })
      return response.data
    } catch (error) {
      console.error('Error updating report status:', error)
      throw error
    }
  }
}

// Contact API
export const contactAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/contact')
      return response.data
    } catch (error) {
      console.error('Error fetching contact messages:', error)
      throw error
    }
  },
  
  create: async (messageData) => {
    try {
      const response = await apiClient.post('/contact', messageData)
      return response.data
    } catch (error) {
      console.error('Error creating contact message:', error)
      throw error
    }
  },
  
  updateStatus: async (id, status) => {
    try {
      const response = await apiClient.put(`/contact/${id}/status`, { status })
      return response.data
    } catch (error) {
      console.error('Error updating message status:', error)
      throw error
    }
  }
}

// Firearm Licenses API
export const firearmLicensesAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/firearmLicenses')
      return response.data
    } catch (error) {
      console.error('Error fetching firearm licenses:', error)
      throw error
    }
  },
  
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/firearmLicenses/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching firearm license:', error)
      throw error
    }
  },

  getByType: async (licenseType) => {
    try {
      const response = await apiClient.get(`/firearmLicenses/type/${licenseType}`)
      return response.data
    } catch (error) {
      console.error('Error fetching firearm licenses by type:', error)
      throw error
    }
  },

  getByStatus: async (status) => {
    try {
      const response = await apiClient.get(`/firearmLicenses/status/${status}`)
      return response.data
    } catch (error) {
      console.error('Error fetching firearm licenses by status:', error)
      throw error
    }
  },
  
  create: async (applicationData) => {
    try {
      const response = await apiClient.post('/firearmLicenses', applicationData)
      return response.data
    } catch (error) {
      console.error('Error creating firearm license application:', error)
      throw error
    }
  },
  
  updateStatus: async (id, statusData) => {
    try {
      const response = await apiClient.put(`/firearmLicenses/${id}/status`, statusData)
      return response.data
    } catch (error) {
      console.error('Error updating license status:', error)
      throw error
    }
  },

  addCommunication: async (id, communicationData) => {
    try {
      const response = await apiClient.post(`/firearmLicenses/${id}/communication`, communicationData)
      return response.data
    } catch (error) {
      console.error('Error adding communication:', error)
      throw error
    }
  },

  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/firearmLicenses/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting license application:', error)
      throw error
    }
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

// Lost Weapons API
export const lostWeaponsAPI = {
  getAll: async () => {
    try {
      const response = await apiClient.get('/lostWeapons')
      return response.data
    } catch (error) {
      console.error('Error fetching lost weapons:', error)
      throw error
    }
  },
  
  getById: async (id) => {
    try {
      const response = await apiClient.get(`/lostWeapons/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching lost weapon:', error)
      throw error
    }
  },
  
  searchBySerial: async (serialNumber) => {
    try {
      const response = await apiClient.get(`/lostWeapons/search/${serialNumber}`)
      return response.data
    } catch (error) {
      console.error('Error searching lost weapons:', error)
      throw error
    }
  },
  
  create: async (weaponData) => {
    try {
      const response = await apiClient.post('/lostWeapons', weaponData)
      return response.data
    } catch (error) {
      console.error('Error creating lost weapon report:', error)
      throw error
    }
  },
  
  updateStatus: async (id, statusData) => {
    try {
      const response = await apiClient.put(`/lostWeapons/${id}/status`, statusData)
      return response.data
    } catch (error) {
      console.error('Error updating lost weapon status:', error)
      throw error
    }
  },

  addCommunication: async (id, communicationData) => {
    try {
      const response = await apiClient.post(`/lostWeapons/${id}/communication`, communicationData)
      return response.data
    } catch (error) {
      console.error('Error adding communication:', error)
      throw error
    }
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

// Dynamic Forms API
export const dynamicFormsAPI = {
  // Forms Management
  getAll: async (query = {}) => {
    try {
      const response = await apiClient.get('/dynamicforms', { params: query })
      return response.data
    } catch (error) {
      console.error('Error fetching forms:', error)
      throw error
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(`/dynamicforms/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching form:', error)
      throw error
    }
  },

  create: async (formData) => {
    try {
      const response = await apiClient.post('/dynamicforms', formData)
      return response.data
    } catch (error) {
      console.error('Error creating form:', error)
      throw error
    }
  },

  update: async (id, formData) => {
    try {
      const response = await apiClient.put(`/dynamicforms/${id}`, formData)
      return response.data
    } catch (error) {
      console.error('Error updating form:', error)
      throw error
    }
  },

  delete: async (id) => {
    try {
      const response = await apiClient.delete(`/dynamicforms/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting form:', error)
      throw error
    }
  },

  changeStatus: async (id, status) => {
    try {
      const response = await apiClient.patch(`/dynamicforms/${id}/status`, { status })
      return response.data
    } catch (error) {
      console.error('Error changing form status:', error)
      throw error
    }
  },

  // Submissions Management
  submit: async (submissionData) => {
    try {
      const response = await apiClient.post('/dynamicforms/submit', submissionData)
      return response.data
    } catch (error) {
      console.error('Error submitting form:', error)
      throw error
    }
  },

  getSubmissions: async (formId, query = {}) => {
    try {
      const response = await apiClient.get(`/dynamicforms/${formId}/submissions`, { params: query })
      return response.data
    } catch (error) {
      console.error('Error fetching submissions:', error)
      throw error
    }
  },

  getAllSubmissions: async (query = {}) => {
    try {
      const response = await apiClient.get('/dynamicforms/submissions', { params: query })
      return response.data
    } catch (error) {
      console.error('Error fetching all submissions:', error)
      throw error
    }
  },

  getSubmissionById: async (id) => {
    try {
      const response = await apiClient.get(`/dynamicforms/submissions/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching submission:', error)
      throw error
    }
  },

  reviewSubmission: async (id, reviewData) => {
    try {
      const response = await apiClient.patch(`/dynamicforms/submissions/${id}/review`, reviewData)
      return response.data
    } catch (error) {
      console.error('Error reviewing submission:', error)
      throw error
    }
  },

  deleteSubmission: async (id) => {
    try {
      const response = await apiClient.delete(`/dynamicforms/submissions/${id}`)
      return response.data
    } catch (error) {
      console.error('Error deleting submission:', error)
      throw error
    }
  },

  // Statistics
  getFormStatistics: async (formId) => {
    try {
      const response = await apiClient.get(`/dynamicforms/${formId}/statistics`)
      return response.data
    } catch (error) {
      console.error('Error fetching form statistics:', error)
      throw error
    }
  },

  getDashboardStatistics: async () => {
    try {
      const response = await apiClient.get('/dynamicforms/dashboard/statistics')
      return response.data
    } catch (error) {
      console.error('Error fetching dashboard statistics:', error)
      throw error
    }
  }
}

// Fallback data
function getDefaultServices() {
  return [
    {
      image: '/assets/home1.jpg',
      title: 'CUSTODY OPERATIONS',
      description: 'Custody Services information for the Los Santos County Area. Jail addresses, contact numbers, visitation scheduling and other custody related services.',
      link: '#custody'
    },
    {
      image: '/assets/home2.jpg',
      title: 'PATROL STATIONS',
      description: 'Find the Los Santos County Sheriff station that patrols your area. You will find contact numbers, addresses, and news for your area.',
      link: '#stations'
    },
    {
      image: '/assets/home3.jpg',
      title: 'COURT SERVICES',
      description: 'Court Services include court locations, Civil service offices, vehicle inspection sites.',
      link: '#court'
    },
    {
      image: '/assets/home4.jpg',
      title: 'JOIN LSCSD',
      description: 'The Los Santos County Sheriff\'s Department is searching for qualified individuals looking to begin their career in the diverse field of law enforcement as a Deputy Sheriff or Professional Staff.',
      link: '#careers'
    },
    {
      image: '/assets/home5.jpg',
      title: 'RECORDS AND IDENTIFICATION',
      description: 'Records and ID responsibilities include archival, retention, and release of the Department\'s records, providing comprehensive documentation services for Los Santos County.',
      link: '#records'
    },
    {
      image: '/assets/home6.jpg',
      title: 'TRANSPARENCY',
      description: 'The Los Santos County Sheriff\'s Department believes in being forthcoming regarding our activities and policing efforts. Transparency allows honest analysis related to the quality of our work and builds trust within the communities we serve.',
      link: '#transparency'
    }
  ]
}

function getDefaultNews() {
  return [
    {
      image: '/assets/news1.jpg',
      date: '2025-11-21',
      title: 'Online Inmate Deposit System Now Available',
      excerpt: 'Starting Monday, July 28th 2025, the Sheriff\'s Department will begin accepting online deposits for Los Santos County inmates.',
      link: '#news1'
    },
    {
      image: '/assets/news2.jpg',
      date: '2025-11-15',
      title: 'New Community Safety Initiatives',
      excerpt: 'The Sheriff\'s Department announces new programs to strengthen relationships with Los Santos County communities.',
      link: '#news2'
    },
    {
      image: '/assets/news3.jpg',
      date: '2025-11-10',
      title: 'Crime Prevention Program Updates',
      excerpt: 'Learn about the latest developments in our crime prevention programs throughout Los Santos County.',
      link: '#news3'
    }
  ]
}

function getDefaultSocialPosts(platform) {
  const instagram = [
    {
      image: '/assets/instagram1.jpg',
      text: 'The Los Santos County Sheriff\'s Department extends condolences to the LSPD for the loss of Officer Davis. Our thoughts are with his family and colleagues.',
      date: '2025-11-21'
    },
    {
      image: '/assets/instagram2.jpg',
      text: 'We thank all members of our Los Santos community for your continued support. Together we make a difference.',
      date: '2025-11-20'
    },
    {
      image: '/assets/instagram3.jpg',
      text: 'Our commitment is to serve and protect all residents of Los Santos County.',
      date: '2025-11-19'
    }
  ]

  const twitter = [
    {
      text: 'Heavy weather expected in Los Santos County. Follow safety guidelines and register for emergency alerts.',
      date: '2025-11-20'
    },
    {
      text: 'Reminder: If you need to drive during the storm, do so slowly and with caution. Stay safe, Los Santos.',
      date: '2025-11-19'
    },
    {
      text: 'Thanks to everyone who participated in our community safety event in Sandy Shores.',
      date: '2025-11-18'
    }
  ]

  return platform === 'instagram' ? instagram : twitter
}

// Discord Bot API
export const discordAPI = {
  sendDirectMessage: async (discordId, message) => {
    try {
      const response = await apiClient.post('/discord/send-message', {
        discordId,
        message
      })
      return response.data
    } catch (error) {
      console.error('Error sending Discord message:', error)
      throw error
    }
  },

  sendEmbedMessage: async (discordId, title, description, color = '5865F2') => {
    try {
      const response = await apiClient.post('/discord/send-embed', {
        discordId,
        title,
        description,
        color
      })
      return response.data
    } catch (error) {
      console.error('Error sending Discord embed:', error)
      throw error
    }
  }
}

export default apiClient
