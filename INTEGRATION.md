# Guía de Integración Frontend-Backend

## 🔗 Conectar React con la API

### 1. Instalar Axios
```bash
npm install axios
```

### 2. Crear Servicio API Base

**`src/services/api.js`**
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Interceptor para manejo de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export default api;
```

### 3. Servicios por Entidad

**`src/services/reportService.js`**
```javascript
import api from './api';

export const reportService = {
  // Crear reporte
  createReport: async (reportData) => {
    const response = await api.post('/reports', reportData);
    return response.data;
  },

  // Obtener todos los reportes
  getAllReports: async () => {
    const response = await api.get('/reports');
    return response.data;
  },

  // Obtener por ID
  getReportById: async (id) => {
    const response = await api.get(`/reports/${id}`);
    return response.data;
  },

  // Filtrar por tipo
  getReportsByType: async (type) => {
    const response = await api.get(`/reports/type/${type}`);
    return response.data;
  },
};
```

**`src/services/lostWeaponService.js`**
```javascript
import api from './api';

export const lostWeaponService = {
  createLostWeapon: async (weaponData) => {
    const response = await api.post('/lostweapons', weaponData);
    return response.data;
  },

  getAllLostWeapons: async () => {
    const response = await api.get('/lostweapons');
    return response.data;
  },

  getLostWeaponById: async (id) => {
    const response = await api.get(`/lostweapons/${id}`);
    return response.data;
  },

  searchBySerialNumber: async (serialNumber) => {
    const response = await api.get(`/lostweapons/search/${serialNumber}`);
    return response.data;
  },
};
```

**`src/services/contactService.js`**
```javascript
import api from './api';

export const contactService = {
  sendMessage: async (messageData) => {
    const response = await api.post('/contact', messageData);
    return response.data;
  },

  getAllMessages: async () => {
    const response = await api.get('/contact');
    return response.data;
  },
};
```

**`src/services/newsService.js`**
```javascript
import api from './api';

export const newsService = {
  createArticle: async (articleData) => {
    const response = await api.post('/news', articleData);
    return response.data;
  },

  getPublishedArticles: async () => {
    const response = await api.get('/news');
    return response.data;
  },

  getArticleById: async (id) => {
    const response = await api.get(`/news/${id}`);
    return response.data;
  },

  getFeaturedArticles: async () => {
    const response = await api.get('/news/featured');
    return response.data;
  },
};
```

### 4. Actualizar Componentes

**`src/pages/ReportsPage.jsx`**
```jsx
import { useState } from 'react';
import { reportService } from '../services/reportService';

function ReportsPage() {
  const [formData, setFormData] = useState({
    reportType: '',
    reporterName: '',
    reporterPhone: '',
    reporterEmail: '',
    incidentDate: '',
    incidentTime: '',
    location: '',
    description: '',
    witnessName: '',
    witnessContact: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const result = await reportService.createReport(formData);
      console.log('Reporte creado:', result);
      setSuccess(true);
      
      // Resetear formulario
      setFormData({
        reportType: '',
        reporterName: '',
        reporterPhone: '',
        reporterEmail: '',
        incidentDate: '',
        incidentTime: '',
        location: '',
        description: '',
        witnessName: '',
        witnessContact: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear el reporte');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="reports-page">
      <h1>Reportar Incidente</h1>

      {success && (
        <div className="alert alert-success">
          ¡Reporte enviado exitosamente!
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <select
          name="reportType"
          value={formData.reportType}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione tipo de reporte</option>
          <option value="Robo">Robo</option>
          <option value="Asalto">Asalto</option>
          <option value="Vandalismo">Vandalismo</option>
          <option value="Violencia Doméstica">Violencia Doméstica</option>
          <option value="Otro">Otro</option>
        </select>

        <input
          type="text"
          name="reporterName"
          placeholder="Nombre completo"
          value={formData.reporterName}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="reporterPhone"
          placeholder="Teléfono"
          value={formData.reporterPhone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="reporterEmail"
          placeholder="Email"
          value={formData.reporterEmail}
          onChange={handleChange}
          required
        />

        <input
          type="datetime-local"
          name="incidentDate"
          value={formData.incidentDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Ubicación del incidente"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Descripción detallada del incidente"
          value={formData.description}
          onChange={handleChange}
          rows={6}
          required
        />

        <input
          type="text"
          name="witnessName"
          placeholder="Nombre del testigo (opcional)"
          value={formData.witnessName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="witnessContact"
          placeholder="Contacto del testigo (opcional)"
          value={formData.witnessContact}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar Reporte'}
        </button>
      </form>
    </div>
  );
}

export default ReportsPage;
```

**`src/pages/ContactPage.jsx`**
```jsx
import { useState } from 'react';
import { contactService } from '../services/contactService';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    messageType: 'Consulta General',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await contactService.sendMessage(formData);
      setSuccess(true);
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        messageType: 'Consulta General',
        subject: '',
        message: '',
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error al enviar el mensaje');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <h1>Contáctanos</h1>

      {success && (
        <div className="alert alert-success">
          ¡Mensaje enviado exitosamente!
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Formulario similar al de reportes */}
      </form>
    </div>
  );
}

export default ContactPage;
```

### 5. Cargar Noticias en HomePage

**`src/pages/HomePage.jsx`**
```jsx
import { useState, useEffect } from 'react';
import { newsService } from '../services/newsService';

function HomePage() {
  const [featuredNews, setFeaturedNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedNews();
  }, []);

  const loadFeaturedNews = async () => {
    try {
      const articles = await newsService.getFeaturedArticles();
      setFeaturedNews(articles.slice(0, 3)); // Solo 3 destacados
    } catch (error) {
      console.error('Error al cargar noticias:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <section className="news-section">
        <h2>Últimas Noticias</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <div className="news-grid">
            {featuredNews.map((article) => (
              <div key={article.id} className="news-card">
                <img src={article.imageUrl} alt={article.title} />
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <span>{new Date(article.publishDate).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
```

## 🛠️ Variables de Entorno

**`.env`**
```env
VITE_API_URL=https://localhost:5001/api
```

**`src/services/api.js` (actualizado)**
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:5001/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export default api;
```

## ⚠️ Certificado SSL en Desarrollo

Si tienes problemas con HTTPS en desarrollo local:

### Opción 1: Confiar en el certificado
```bash
dotnet dev-certs https --trust
```

### Opción 2: Desactivar SSL (solo desarrollo)
```javascript
// NO USAR EN PRODUCCIÓN
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // HTTP sin S
  // ...
});
```

## 📦 Estructura Final del Proyecto

```
src/
├── services/
│   ├── api.js              # Instancia axios
│   ├── reportService.js    # CRUD de reportes
│   ├── lostWeaponService.js # CRUD de armas
│   ├── contactService.js   # Mensajes de contacto
│   └── newsService.js      # Artículos de noticias
├── pages/
│   ├── HomePage.jsx        # Consume newsService
│   ├── ReportsPage.jsx     # Consume reportService
│   ├── LostWeaponsPage.jsx # Consume lostWeaponService
│   └── ContactPage.jsx     # Consume contactService
└── components/
    └── ...
```

## ✅ Checklist de Integración

- [ ] Instalar axios
- [ ] Crear `src/services/api.js`
- [ ] Crear servicios por entidad
- [ ] Actualizar componentes para usar servicios
- [ ] Configurar variables de entorno
- [ ] Confiar en certificado SSL
- [ ] Probar cada formulario
- [ ] Verificar CORS en backend
- [ ] Manejar errores correctamente
- [ ] Agregar loading states

## 🚀 Ejecutar Proyecto Completo

### Terminal 1 - Backend
```bash
cd backend/LSCSD.API
dotnet run
```

### Terminal 2 - Frontend
```bash
npm run dev
```

### Terminal 3 - MongoDB
```bash
docker run -d -p 27017:27017 mongo
```

## 📞 URLs del Proyecto

- Frontend: `http://localhost:5173`
- Backend API: `https://localhost:5001`
- Swagger: `https://localhost:5001/swagger`
- MongoDB: `mongodb://localhost:27017`

---

¡El backend y frontend ahora están completamente integrados! 🎉
