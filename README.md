# Ariel Eitner · Desarrollo de software

Diseño y desarrollo plataformas web para convertir información y procesos complejos en herramientas claras y útiles. Trabajo en la interfaz, el backend y la puesta en producción, con atención a la experiencia de uso y al mantenimiento del producto.

**[Conocer mi trabajo](https://ariel-eitner.vercel.app)** · [LinkedIn](https://www.linkedin.com/in/ariel-eitner-414171225/) · [Contactarme](mailto:ariel.10.e@hotmail.com)

## Software para necesidades concretas

- **Plataformas y aplicaciones web:** desde la definición del problema hasta una experiencia que el equipo pueda usar y mantener.
- **Sistemas de consulta y gestión de información:** búsqueda, filtros, lectura documental y relaciones entre datos.
- **Integraciones y evolución de productos:** APIs, bases de datos y mejoras sobre sistemas existentes.

El portafolio reúne proyectos, experiencia e investigaciones que explican decisiones de diseño y desarrollo sobre sistemas reales. Está disponible en español e inglés.

## FARO · Normativa municipal accesible

[FARO](https://ariel-eitner.vercel.app/faro) es una plataforma de digesto digital para organizar ordenanzas, decretos y resoluciones y facilitar su consulta a equipos municipales y ciudadanía.

Permite buscar normativa, leer por artículos y explorar conexiones en un mapa legal. En la implementación municipal, esas conexiones se pueden revisar y compartir mediante informes en PDF y Word. El equipo autorizado dispone de herramientas para revisar el estado de carga de las fichas y administrar el acceso según los roles.

- [Ver la propuesta para municipios](https://ariel-eitner.vercel.app/faro)
- [Recorrer sus funciones con ejemplos](https://ariel-eitner.vercel.app/faro/como-funciona)
- [Acceder al Digesto Municipal de Catamarca](https://digesto.catamarcacapital.gob.ar/)

La implementación se define según las fuentes disponibles, el volumen de normativa y las necesidades de la institución. El alcance de la organización de contenidos, la capacitación y el acompañamiento se acuerda en cada propuesta.

## Cómo trabajo

Parto de las tareas y las personas que van a usar el sistema. A partir de ahí, defino el alcance, desarrollo la solución y reviso su funcionamiento antes de publicarla. Las decisiones técnicas acompañan las necesidades del producto: claridad, rendimiento y posibilidad de seguir evolucionando.

En el sitio también comparto un [mapa técnico](https://ariel-eitner.vercel.app/mapa-tecnico) y [estudios sobre búsqueda, lectura y relaciones normativas](https://ariel-eitner.vercel.app/investigacion).

## Conversemos sobre tu proyecto

Para una plataforma nueva, una mejora en un sistema existente o una demostración institucional de FARO, escribime a **[ariel.10.e@hotmail.com](mailto:ariel.10.e@hotmail.com)**.

## Sobre este repositorio

Este repositorio contiene el código de mi portafolio personal, construido con Next.js, React y TypeScript y publicado en Vercel. Presenta mi trabajo y mis proyectos.

Para mantenimiento local se requiere Node.js 20.9 o superior: `npm ci` instala las dependencias y `npm run dev` inicia el sitio. Antes de publicar cambios se ejecutan `npm run lint`, `npm run typecheck` y `npm test`.

El contenido general vive en `src/data/copy`, la identidad de FARO en `src/data/faro.ts` y sus páginas en `src/app/(es)/faro`. Las capturas y presentaciones se conservan en `public`. El dominio público se centraliza en `src/lib/site-url.ts`; `NEXT_PUBLIC_SITE_URL` permite configurarlo por entorno.
