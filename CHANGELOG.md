# Registro de cambios

## Sin publicar

### Paper sobre deuda técnica y delegación cognitiva

- Incorpora el paper de Ariel Eitner a Investigación, con lectura web completa, índice navegable, tablas desplazables, fórmulas y 25 referencias. Conserva el contenido del HTML original y el PDF del 3 de diciembre de 2026. La interfaz en inglés señala que el documento está en español.
- El acceso «Ver PDF» abre primero una vista propia con las 16 páginas, navegación y zoom. La descarga explícita y la apertura en el visor del navegador quedan disponibles dentro de esa vista. La lectura web mantiene el texto seleccionable y accesible.
- Añade rutas, metadatos, datos estructurados de artículo académico y sitemap. Regresiones para contenido completo, enlaces, fecha e idioma reales, páginas de vista previa y entrega del PDF sin descarga forzada. Corrige además la expectativa desactualizada del sitemap de FARO, que omitía la ruta existente `/faro/ia`.
- Verificación local: compilación, TypeScript, lint y ocho pruebas satisfactorias; recorrido en Edge con anchos de 1440, 390 y 320 píxeles, cambio de páginas, zoom, descarga y regreso al texto. Sin desbordamiento horizontal de página ni errores de JavaScript. La comprobación móvil usa emulación de navegador; queda pendiente probar en un dispositivo físico. Alcance: únicamente local, sin publicación ni despliegue remoto.

### FARO IA · Inteligencia normativa

- Incorpora la presentación institucional de FARO IA en `/faro/ia` y una sección destacada después de las funciones de FARO. Añade accesos desde la navegación de FARO y el bloque existente de la portada, en ambos idiomas, conservando el contenido anterior.
- Presenta desarrollo argentino, eficiencia y autonomía de procesamiento. Distingue la búsqueda escrita del piloto restringido, el reconocimiento experimental de palabras calibradas y los objetivos de desarrollo de voz y vocabulario regional.
- Extiende el emblema SVG animado con una variante de firma FARO IA en dorado y la bajada «Inteligencia normativa». Separa sus identificadores internos para que ambas variantes convivan en la misma página.
- Añade metadatos sociales, imagen específica y la nueva ruta a los sitemaps general y de FARO.
- Compilación de producción y generación de imágenes completadas correctamente. Servidor local disponible en `http://127.0.0.1:3100`. No se incorporan ni ejecutan tests por indicación del usuario. La apertura de Chrome fue rechazada por el control automático de ejecución («blocked by policy»); revisión visual pendiente. Sin publicación ni despliegue remoto.
