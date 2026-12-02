import type { Metadata } from "next";
import Link from "next/link";
import LighthouseMark from "@/components/faro/LighthouseMark";
import ThemeToggle from "@/components/faro/ThemeToggle";
import brand from "@/components/faro/faro.module.css";
import styles from "@/components/faro/ia.module.css";
import { profile } from "@/data/profile";
import { absolute } from "@/lib/seo";

const title = "FARO IA | Inteligencia normativa de desarrollo argentino";
const description = "Búsqueda normativa en lenguaje natural, con funciones de voz en desarrollo. Arquitectura especializada de FARO, orientada a la eficiencia y al control institucional del procesamiento.";
const contact = `mailto:${profile.email}?subject=${encodeURIComponent("FARO IA · Demostración institucional")}&body=${encodeURIComponent("Se solicita una demostración de FARO IA y una evaluación de su alcance.\n\nInstitución:\nNombre y cargo:\nNecesidades de consulta normativa:\n\nSaludos cordiales.")}`;

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: absolute("/faro/ia") },
  openGraph: { title, description, url: absolute("/faro/ia"), type: "website", locale: "es_AR", images: [{ url: absolute("/images/faro/faro-ia-social.png"), width: 1200, height: 630, alt: "FARO IA · Inteligencia normativa de desarrollo argentino" }] },
  twitter: { card: "summary_large_image", title, description, images: [absolute("/images/faro/faro-ia-social.png")] },
};

export default function FaroIaPage() {
  return (
    <div className={brand.page} data-faro-theme="light">
      <a href="#contenido" className={brand.skip}>Saltar al contenido</a>
      <header className={brand.header}>
        <nav className={brand.nav} aria-label="Navegación de FARO IA">
          <Link href="/faro" className={brand.wordmark}>FARO <span className={brand.brandStar}>IA</span></Link>
          <div className={brand.navLinks}><a href="#enfoque">Enfoque</a><a href="#funcionamiento">Cómo funciona</a><a href="#desarrollo">Estado de desarrollo</a><Link href="/faro">La plataforma FARO</Link></div>
          <div className={brand.navActions}><a href="#contacto" className={brand.navCta}>Contacto →</a><ThemeToggle /></div>
        </nav>
      </header>
      <main id="contenido">
        <div className={styles.heroSurface}>
          <section className={styles.hero} aria-labelledby="ia-titulo">
            <div>
              <Link href="/faro" className={styles.back}>← FARO / Inteligencia normativa</Link>
              <p className={styles.kicker}>TECNOLOGÍA ARGENTINA PARA NUESTRAS INSTITUCIONES</p>
              <h1 id="ia-titulo">Inteligencia normativa.<br /><em>Desarrollo argentino.</em></h1>
              <p className={styles.lead}>Encontrar normativa a partir de una necesidad expresada en lenguaje cotidiano. FARO IA incorpora búsqueda en lenguaje natural y explora nuevas formas de consulta por voz.</p>
              <div className={styles.tags}><span>Especialización jurídica</span><span>Eficiencia de recursos</span><span>Autonomía de procesamiento</span></div>
              <p className={styles.status}>Piloto funcional · Desarrollo continuo</p>
              <a href="#contacto" className={styles.button}>Solicitar una demostración <span aria-hidden="true">→</span></a>
            </div>
            <div className={styles.mark}><LighthouseMark variant="ia" classes={brand} /></div>
          </section>
        </div>

        <section id="enfoque" className={styles.section} aria-labelledby="enfoque-titulo">
          <p className={styles.kicker}>UN ENFOQUE ESPECIALIZADO</p>
          <h2 id="enfoque-titulo">Capacidad tecnológica propia.<br /><em>Una tarea concreta.</em></h2>
          <p className={styles.lead}>FARO IA combina procesamiento del lenguaje y recuperación normativa sin utilizar un gran modelo de lenguaje (LLM). Interpreta consultas y localiza normas y artículos del corpus incorporado, con vínculos para continuar la lectura.</p>
          <div className={styles.principles}>
            <article><span className={styles.number}>01 / IDENTIDAD</span><h3>Desarrollado en Argentina</h3><p>Orientado a la normativa de nuestras instituciones y al español de Argentina. El vocabulario y las expresiones cotidianas se amplían y validan de forma progresiva.</p></article>
            <article><span className={styles.number}>02 / EFICIENCIA</span><h3>Recursos al servicio de la consulta</h3><p>Una arquitectura de tareas específicas, diseñada para mantener un consumo contenido de memoria y CPU y tiempos de respuesta reducidos. Su desempeño se evalúa según el equipo, el corpus y la carga de uso.</p></article>
            <article><span className={styles.number}>03 / AUTONOMÍA</span><h3>Procesamiento bajo control institucional</h3><p>El motor de búsqueda y el reconocimiento experimental de voz funcionan sin recurrir a servicios externos de IA. El alojamiento y las condiciones de operación se definen en cada implementación.</p></article>
          </div>
        </section>

        <div className={styles.alternate}>
          <section id="funcionamiento" className={styles.section} aria-labelledby="funcionamiento-titulo">
            <p className={styles.kicker}>DE LA CONSULTA A LA FUENTE</p>
            <h2 id="funcionamiento-titulo">Expresar una necesidad.<br /><em>Encontrar por dónde empezar.</em></h2>
            <div className={styles.flow}>
              <div><strong>01 · Consultar</strong><p>Escribir una consulta en lenguaje natural. La entrada por voz se encuentra en una etapa experimental con vocabulario calibrado.</p></div>
              <div><strong>02 · Precisar</strong><p>Interpretar temas y condiciones como tipo de norma o año. Revisar los filtros y aclarar términos cuando admiten más de un significado.</p></div>
              <div><strong>03 · Consultar la normativa</strong><p>Recuperar normas y fragmentos de artículos pertinentes, con acceso al texto disponible en FARO para revisar su contenido y contexto.</p></div>
            </div>
            <div className={styles.example}><p className={styles.kicker}>EJEMPLO DE CONSULTA ESCRITA</p><blockquote>“Quiero abrir un kiosco, ¿qué normas tengo que consultar?”</blockquote><p className={styles.note}>El sistema interpreta la actividad y orienta la recuperación de normativa incorporada. Los resultados dependen de la cobertura y del contenido disponible.</p></div>
            <p className={styles.note}>La respuesta presenta resultados y fragmentos de fuente. El alcance actual es la búsqueda y recuperación normativa; la evaluación jurídica corresponde a los equipos responsables.</p>
          </section>
        </div>

        <section id="desarrollo" className={styles.section} aria-labelledby="desarrollo-titulo">
          <p className={styles.kicker}>AVANCES Y PRÓXIMAS CAPACIDADES</p>
          <h2 id="desarrollo-titulo">Una base funcional.<br /><em>Un desarrollo que continúa.</em></h2>
          <div className={styles.stages}>
            <article><p className={styles.kicker}>PILOTO ACTUAL · ACCESO RESTRINGIDO</p><h3>Búsqueda escrita y voz experimental</h3><ul><li>Interpretación de consultas escritas con vocabulario controlado y expresiones cotidianas.</li><li>Filtros revisables y aclaraciones ante ciertas ambigüedades.</li><li>Recuperación de normas y artículos relacionados.</li><li>Reconocimiento de palabras previamente calibradas y separadas por pausas.</li><li>Procesamiento de audio en el dispositivo, sin subir las grabaciones.</li></ul></article>
            <article><p className={styles.kicker}>LÍNEAS DE DESARROLLO</p><h3>Mayor cobertura del lenguaje y de la voz</h3><ul><li>Ampliación y validación de expresiones regionales y lunfardo.</li><li>Mejoras de reconocimiento acústico hacia consultas habladas más naturales.</li><li>Evaluación de precisión, latencia y consumo en distintos equipos.</li><li>Ampliación del corpus y adaptación a nuevas instituciones.</li></ul><p className={styles.note}>El dictado libre y la comprensión amplia de variantes del habla son objetivos de desarrollo. La demostración permite revisar las capacidades disponibles y acordar el alcance de un piloto.</p></article>
          </div>
        </section>

        <section id="contacto" className={styles.contact} aria-labelledby="contacto-titulo">
          <p className={styles.kicker}>VINCULACIÓN INSTITUCIONAL</p>
          <h2 id="contacto-titulo">Tecnología argentina.<br /><em>Aplicada a su institución.</em></h2>
          <p className={styles.lead}>Solicite una demostración de FARO IA para conocer el piloto, revisar sus necesidades de consulta y evaluar una implementación con alcance definido.</p>
          <a href={contact} className={styles.button}>Solicitar una demostración institucional <span aria-hidden="true">→</span></a>
        </section>
      </main>
      <footer className={brand.footer}><Link href="/faro" className={brand.wordmark}>✦ FARO</Link><span>FARO IA · Inteligencia normativa de desarrollo argentino.</span><Link href="/">Volver al portafolio ↗</Link></footer>
    </div>
  );
}
