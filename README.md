# Portafolio personal de César Castellanos

Portafolio estático en **Astro** y **TypeScript**. El taller interactivo muestra Huancayo en pixel art y añade nieve del 1 de diciembre al 6 de enero. La página reúne proyectos con demos de muestra, el flujo de trabajo con agentes de IA y la ruta formativa.

## Requisitos y comandos (Windows)

Si PowerShell bloquea `npm.ps1`, ejecuta los comandos usando `npm.cmd`:

```powershell
# Instalar dependencias
npm.cmd install

# Servidor local de desarrollo
npm.cmd run dev

# Verificación de tipos y plantilla Astro
npm.cmd run check

# Compilación estática de producción (carpeta dist/)
npm.cmd run build

# Previsualizar el build de producción en /portafolio-main/
npm.cmd run preview
```

## Cómo actualizar tu información vía Git

Toda tu información editable está centralizada en `src/data/` para que no tengas que tocar estilos ni componentes:

1. **Correo, GitHub y LinkedIn (`src/data/profile.ts`)**
   Completa los campos vacíos:
   ```ts
   email: 'tu-correo@ejemplo.com',
   githubUrl: 'https://github.com/tu-usuario',
   linkedinUrl: 'https://www.linkedin.com/in/tu-perfil',
   ```
   Al guardar y compilar, se activarán automáticamente el enlace `mailto:`, el botón **Copiar correo** y tus enlaces externos.

2. **Agregar una futura fotografía personal (`src/data/profile.ts`)**
   Coloca tu imagen optimizada en `public/` (por ejemplo `public/cesar-retrato.webp`) y cambia `portrait: null` por:
   ```ts
   portrait: {
     src: '/cesar-retrato.webp',
     alt: 'Retrato de César Castellanos',
     width: 800,
     height: 1000,
   },
   ```

3. **Agregar o editar proyectos (`src/data/projects.ts`)**
   Añade un nuevo objeto al arreglo `projects` con su estado, descripción, rol y etiquetas. Deja `href: null` para sistemas privados de empresa.

4. **Actualizar habilidades o ruta de IA (`src/data/capabilities.ts`)**
   Edita `techBadges` o `roadmapMilestones` conforme completes cursos o nuevos ciclos.

## GitHub Pages

Selecciona **GitHub Actions** como fuente en **Settings → Pages**. El flujo de despliegue compila `dist/` y publica el sitio cuando haces `git push` a `main`.

La dirección de publicación es [zarzzzy.github.io/portafolio-main/](https://zarzzzy.github.io/portafolio-main/). Para trabajar en local, `npm.cmd run dev` sigue usando [localhost:4321](http://localhost:4321/).
