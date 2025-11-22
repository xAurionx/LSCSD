# LASD Website - React Frontend

Frontend moderno en React del sitio web del Departamento del Sheriff del Condado de Los Ángeles.

## 🚀 Características

- ⚛️ React 18.2.0 con componentes funcionales y hooks
- ⚡ Vite 5.0.8 para desarrollo ultra-rápido
- 🎨 Diseño responsive y moderno
- 📱 Menú móvil interactivo
- 🎥 Banner de video con navegación transparente
- 💾 Datos de demostración incluidos
- 🎭 Animaciones y transiciones suaves

## 📋 Requisitos Previos

- Node.js 16.0 o superior
- npm 7.0 o superior

## 🛠️ Instalación

**Instala las dependencias**
```bash
npm install
```

## 🏃‍♂️ Ejecución

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5500`

### Build de Producción

```bash
npm run build
```

Los archivos optimizados se generarán en el directorio `dist/`

### Vista Previa de Producción

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
LSCSD/
├── public/             # Archivos estáticos
├── src/
│   ├── components/     # Componentes React
│   │   ├── Header.jsx
│   │   ├── VideoBanner.jsx
│   │   ├── Hero.jsx
│   │   ├── SheriffSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── SocialMediaSection.jsx
│   │   ├── SocialPost.jsx
│   │   ├── NewsSection.jsx
│   │   ├── NewsCard.jsx
│   │   └── Footer.jsx
│   ├── services/       # Servicios y API
│   │   └── api.js      # Datos de demostración
│   ├── styles/         # Archivos CSS por componente
│   │   ├── App.css
│   │   ├── Header.css
│   │   ├── VideoBanner.css
│   │   ├── Hero.css
│   │   ├── SheriffSection.css
│   │   ├── ServicesSection.css
│   │   ├── SocialMediaSection.css
│   │   ├── NewsSection.css
│   │   ├── Footer.css
│   │   └── index.css
│   ├── App.jsx         # Componente principal
│   ├── main.jsx        # Punto de entrada
│   └── index.css       # Estilos globales
├── index.html          # HTML base
├── package.json        # Dependencias
└── vite.config.js      # Configuración de Vite
```

## 🎨 Componentes Principales

### Header
- Navegación responsive
- Menú móvil con toggle
- Efecto de transparencia en scroll
- Enlaces de navegación suave

### VideoBanner
- Video de fondo automático
- Overlay con gradiente
- Contenido centrado

### ServicesSection
- Grid responsive de servicios
- Tarjetas con hover effect
- Datos de demostración

### SocialMediaSection
- Feeds de Instagram y Twitter
- Posts dinámicos
- Layout de dos columnas

### NewsSection
- Grid de noticias
- Tarjetas con imágenes
- Enlaces a artículos completos

## 🔧 Tecnologías Utilizadas

- **React 18.2.0** - Biblioteca de UI
- **Vite 5.0.8** - Build tool y dev server
- **Axios 1.6.2** - Cliente HTTP para API
- **Font Awesome 6.4.0** - Iconos
- **CSS3** - Estilos con variables CSS y Grid/Flexbox

## 📱 Responsive Design

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🚀 Scripts Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Genera build de producción
npm run preview  # Vista previa del build
npm run lint     # Ejecuta ESLint (si está configurado)
```

## 🔄 Comparación con Versión Vanilla JS

| Característica | Vanilla JS | React |
|---------------|-----------|-------|
| Estructura | Monolítico | Componentes |
| Estado | DOM directo | Hooks (useState/useEffect) |
| Re-renders | Manual | Automático |
| Código | 3 archivos | 15+ componentes |
| Mantenibilidad | Limitada | Excelente |
| Testing | Difícil | Fácil |
| Reutilización | Baja | Alta |

## 🐛 Solución de Problemas

### Errores de compilación
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Puerto 5500 ocupado
Edita `vite.config.js` y cambia el puerto:
```js
server: {
  port: 3000 // Cambia a otro puerto
}
```

## 📝 Licencias

Este proyecto es una réplica educativa del sitio web LASD.org

## 👨‍💻 Desarrollo

Para contribuir al proyecto:

1. Clona el repositorio
2. Crea una rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añade nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

**Proyecto LASD** - Sitio web moderno construido con React y Vite
