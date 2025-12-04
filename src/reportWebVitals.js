import { onCLS, onFCP, onLCP, onTTFB, onINP } from 'web-vitals';

function sendToAnalytics(metric) {
  // Enviar a tu endpoint de analytics
  console.log('[Web Vitals]', metric);
  
  // Aquí puedes enviar a Google Analytics, tu propio backend, etc.
  // Ejemplo:
  // fetch('/api/analytics', {
  //   method: 'POST',
  //   body: JSON.stringify(metric),
  //   headers: { 'Content-Type': 'application/json' }
  // });
}

export function reportWebVitals(onPerfEntry) {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    // Core Web Vitals
    onCLS(onPerfEntry);  // Cumulative Layout Shift
    onFCP(onPerfEntry);  // First Contentful Paint
    onLCP(onPerfEntry);  // Largest Contentful Paint
    onTTFB(onPerfEntry); // Time to First Byte
    onINP(onPerfEntry);  // Interaction to Next Paint (reemplaza a FID)
  }
}

// Exportar función para iniciar el monitoreo automático
export function startWebVitalsMonitoring() {
  reportWebVitals(sendToAnalytics);
}

// Obtener métricas de navegación
export function getNavigationMetrics() {
  if (typeof window !== 'undefined' && window.performance) {
    const navigation = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    
    return {
      // Tiempo de carga de la página
      domContentLoaded: navigation?.domContentLoadedEventEnd - navigation?.domContentLoadedEventStart,
      loadComplete: navigation?.loadEventEnd - navigation?.loadEventStart,
      
      // Paint metrics
      firstPaint: paint.find(p => p.name === 'first-paint')?.startTime,
      firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime,
      
      // Network timing
      dns: navigation?.domainLookupEnd - navigation?.domainLookupStart,
      tcp: navigation?.connectEnd - navigation?.connectStart,
      request: navigation?.responseStart - navigation?.requestStart,
      response: navigation?.responseEnd - navigation?.responseStart,
      
      // Total time
      totalTime: navigation?.loadEventEnd - navigation?.fetchStart
    };
  }
  return null;
}
