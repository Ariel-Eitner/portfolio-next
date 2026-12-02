import Link from "next/link";
import LighthouseMark from "./LighthouseMark";
import brand from "./faro.module.css";
import styles from "./ia.module.css";

export default function FaroIaTeaser() {
  return (
    <section id="faro-ia" className={styles.teaser} aria-labelledby="ia-presentacion">
      <div className={styles.teaserInner}>
        <div className={styles.mark}><LighthouseMark variant="ia" classes={brand} /></div>
        <div>
          <p className={styles.kicker}>DESARROLLO ARGENTINO · INTELIGENCIA NORMATIVA</p>
          <h2 id="ia-presentacion">Otra forma de encontrar.<br /><em>La misma fuente normativa.</em></h2>
          <p className={styles.lead}>FARO IA acerca el lenguaje cotidiano a la consulta de normas. Una arquitectura especializada, orientada al uso eficiente de recursos y al procesamiento bajo control institucional.</p>
          <div className={styles.tags}><span>Lenguaje natural</span><span>Voz experimental</span><span>Sin servicios externos de IA</span></div>
          <p className={styles.status}>Piloto funcional · Desarrollo continuo</p>
          <Link href="/faro/ia" className={styles.button}>Conocer FARO IA <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
