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

export default apiClient
