export type TechSpriteId = 'python' | 'sql' | 'nosql' | 'web' | 'unity' | 'ai-vps';

export const roadmapMilestones = [
  {
    state: 'Hoy',
    title: 'Python y SQL en la práctica',
    detail: 'Practico Python con retos de TwoesCode y uso SQL para consultar ventas e inventario en Memimo.',
  },
  {
    state: 'Siguiente',
    title: 'APIs en Python y fundamentos de datos',
    detail: 'Quiero construir APIs con pruebas y trabajar en paralelo la limpieza de datos, la estadística y las métricas de ML.',
  },
  {
    state: 'Proyecto previsto',
    title: 'Buscador de lecciones para TwoesCode',
    detail: 'Empezaré con búsqueda por palabras clave. Luego probaré RAG para responder con citas y compararé ambos enfoques con preguntas reales.',
  },
] as const;

export const roadmapTracks = [
  {
    title: 'Construcción',
    detail: 'Python y APIs, búsqueda y RAG, despliegue y monitoreo. Evaluación desde la primera versión.',
  },
  {
    title: 'Fundamentos',
    detail: 'Datos y estadística, ML clásico y validación, deep learning. Después, lenguaje o visión por computador según el problema.',
  },
] as const;
