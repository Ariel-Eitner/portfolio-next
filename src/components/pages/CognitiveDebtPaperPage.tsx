import Link from 'next/link';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import { getCopy } from '@/data/copy';
import { cognitiveDebtPaper as paper } from '@/data/cognitive-debt';
import content from '@/data/cognitive-debt-paper.json';
import { path, otherLang, type Lang } from '@/i18n/config';
import { researchJsonLd } from '@/lib/seo';
import styles from '@/components/papers/PaperReader.module.css';

export default function CognitiveDebtPaperPage({ lang }: { lang: Lang }) {
  const copy = getCopy(lang);
  const es = lang === 'es';
  const href = path('cognitiveDebtResearch', lang);
  return <>
    <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd(lang, copy, 'cognitiveDebtResearch')) }} />
    <Nav lang={lang} siteName={copy.meta.siteName} nav={copy.nav} ui={copy.ui} altHref={path('cognitiveDebtResearch', otherLang(lang))} />
    <main id='contenido'>
      <article>
        <header className='relative border-b border-hairline pt-28 pb-12 sm:pt-36 sm:pb-16'>
          <div aria-hidden='true' className='bg-grid pointer-events-none absolute inset-0' />
          <div className='container-page relative'>
            <div><Link href={path('research', lang)} className='eyebrow text-accent hover:text-ink'>← {es ? 'Investigación' : 'Research'}</Link></div>
            <p className='eyebrow mt-10 text-ink-muted'>Paper · {es ? 'Ingeniería de software, personas y organizaciones' : 'Software engineering, people and organizations'}</p>
            <h1 lang='es' className='mt-5 max-w-5xl text-h2 font-semibold text-ink sm:text-[clamp(2.5rem,4.8vw,4.5rem)] sm:leading-[1.08] sm:tracking-[-0.035em]'>{paper.title}</h1>
            <p lang='es' className='mt-6 max-w-3xl text-lead text-ink-muted'>{paper.subtitle}. Un enfoque técnico y social con FARO como caso de referencia.</p>
            <div className='mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink-muted'>
              <span>Ariel Eitner</span><time dateTime={paper.publishedAt}>{es ? '3 de diciembre de 2026' : 'December 3, 2026'}</time><span>16 {es ? 'páginas' : 'pages'} · {es ? 'Texto en español' : 'Spanish text'}</span>
            </div>
            <div className='mt-9 flex flex-wrap gap-3'>
              <a href='#resumen' className='rounded-full bg-accent px-6 py-3 text-sm font-semibold text-canvas hover:brightness-110'>{es ? 'Leer el paper' : 'Read the paper'}</a>
              <a href={`${href}/pdf`} className='rounded-full border border-hairline-strong px-6 py-3 text-sm font-medium hover:border-accent'>{es ? 'Ver PDF' : 'View PDF'}</a>
            </div>
            {!es && <p className='mt-5 text-sm text-ink-muted'>The full paper and PDF are available in Spanish.</p>}
          </div>
        </header>
        <div className='container-page grid min-w-0 gap-12 py-12 lg:grid-cols-[14rem_minmax(0,46rem)] lg:justify-center lg:gap-16 lg:py-20'>
          <aside className='min-w-0 lg:sticky lg:top-24 lg:h-fit lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto'>
            <details open className='rounded-xl border border-hairline p-5 lg:rounded-none lg:border-0 lg:p-0'>
              <summary className='eyebrow text-accent'>{es ? 'Índice del paper' : 'Paper contents'}</summary>
              <nav aria-label={es ? 'Índice del paper' : 'Paper contents'} lang='es'><ol className='mt-5 space-y-3'>{content.toc.map(item => <li key={item.id}><a href={`#${item.id}`} className='block text-sm leading-relaxed text-ink-muted hover:text-accent'>{item.title}</a></li>)}</ol></nav>
            </details>
            <a href={`${href}/pdf`} className='mt-6 inline-block text-sm text-accent underline underline-offset-4'>{es ? 'Abrir vista del PDF' : 'Open PDF preview'}</a>
          </aside>
          <div className='min-w-0'>
            {/* Trusted, versioned author content. No user input or remote HTML. */}
            <div lang='es' className={styles.body} dangerouslySetInnerHTML={{ __html: content.html }} />
            <div className='mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-hairline pt-8'>
              <Link href={path('research', lang)} className='text-sm text-ink-muted hover:text-ink'>← {es ? 'Todas las investigaciones' : 'All research'}</Link>
              <a href={`${href}/pdf`} className='rounded-full bg-accent px-6 py-3 text-sm font-semibold text-canvas'>{es ? 'Ver PDF y descargar' : 'View PDF and download'}</a>
            </div>
          </div>
        </div>
      </article>
    </main>
    <Footer lang={lang} copy={copy} />
  </>;
}
