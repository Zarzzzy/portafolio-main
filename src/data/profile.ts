/**
 * Datos principales del perfil profesional y configuración de contacto.
 * Edita este archivo y haz `git push` para actualizar tu información pública.
 */

export interface PortraitAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProfileConfig {
  brandName: string;
  fullName: string;
  location: string;
  university: string;
  semester: string;
  academicStanding: string;
  career: string;
  targetSpecialization: string;
  availability: string;
  /** Deja vacío "" mientras no quieras mostrar correo; al completarlo se activa el enlace y copiar correo. */
  email: string;
  /** Deja vacío "" mientras terminas de pulir tu GitHub; al completarlo aparece el enlace público. */
  githubUrl: string;
  /** Deja vacío "" mientras terminas de pulir tu LinkedIn; al completarlo aparece el enlace público. */
  linkedinUrl: string;
  /** Cambia null por { src: '/tu-foto.webp', alt: '...', width: 800, height: 1000 } cuando tengas tu retrato. */
  portrait: PortraitAsset | null;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const profile: ProfileConfig = {
  brandName: 'César Castellanos',
  fullName: 'César Valerio Castellanos Palomino',
  location: 'Huancayo, Perú',
  university: 'Universidad Continental',
  semester: '6.º ciclo en curso',
  academicStanding: 'Tercio superior de la carrera',
  career: 'Ingeniería de Sistemas e Informática',
  targetSpecialization: 'Ingeniería en Inteligencia Artificial',
  availability: 'Prácticas preprofesionales y sistemas a medida',
  email: 'castellanospalominocesar@gmail.com',
  githubUrl: 'https://github.com/Zarzzzy',
  linkedinUrl: 'https://www.linkedin.com/in/cesar-castellanos-dev',
  portrait: null,
  seo: {
    title: 'César Castellanos | AI Engineering en formación',
    description:
      'Portafolio de César Valerio Castellanos Palomino, estudiante de Ingeniería de Sistemas en Huancayo que construye sistemas en producción con agentes de IA rumbo a AI Engineering.',
    ogTitle: 'César Castellanos · Software desde Huancayo',
    ogDescription:
      'Estudiante de Ingeniería de Sistemas enfocado en AI Engineering. Proyectos en producción y desarrollo con agentes de IA.',
  },
};

export const hasContactChannel = Boolean(profile.email.trim() || profile.linkedinUrl.trim() || profile.githubUrl.trim());
