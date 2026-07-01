import { Download, ArrowRight } from 'lucide-react';
import { pressItems } from '../../data';
import type { PressItem } from '../../data';

const awards = [
  {
    number: '01',
    title: 'Premio Francisco de Moure 2009',
    description: 'El más importante reconocimiento a la cantería gallega, otorgado por el cruceiro del Camino Mozárabe.',
  },
  {
    number: '02',
    title: 'Colaboración Eduardo Chillida',
    description: 'Más de 25 años como ejecutor de piedra del maestro escultor vasco, incluyendo la escultura de Kennedy para Houston.',
  },
  {
    number: '03',
    title: 'Obra pública internacional',
    description: 'Esculturas y monumentos en Galicia, Cataluña, Valencia, Venezuela y Francia a lo largo de cinco décadas.',
  },
];

export default function Prensa() {
  // Sort: Chillida collaboration first, then by year descending
  const sorted = [...pressItems].sort((a, b) => {
    if (a.id === 'press-chillida-kennedy') return -1;
    if (b.id === 'press-chillida-kennedy') return 1;
    return b.year - a.year;
  });

  const [featured, ...rest] = sorted;

  return (
    <div className="bg-background">
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>
                Prensa
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream mb-6">
                En los medios
              </h1>
              <div className="h-px bg-gold w-16 mb-6" />
              <p className="font-sans text-cream/70 text-lg max-w-xl leading-relaxed">
                Cinco décadas de trabajo reconocidas por la prensa gallega, catalana y valenciana.
                Una trayectoria de oficio que ha dejado huella en la piedra y en los medios.
              </p>
            </div>
            <button
              disabled
              className="flex-shrink-0 inline-flex items-center gap-3 px-6 py-3.5 border border-gold/50 text-gold font-sans text-xs font-semibold uppercase tracking-widest cursor-not-allowed opacity-80"
              style={{ letterSpacing: '0.12em' }}
            >
              <Download size={16} />
              Dossier de prensa
            </button>
          </div>
        </div>
      </section>

      {/* ─── Featured press item ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <article className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          {/* Text — 60% */}
          <div className="md:col-span-3">
            <div className="flex items-center gap-3 mb-5">
              <span className="overline-label">{featured.outlet}</span>
              <span className="bg-gold text-white px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.1em' }}>
                {featured.year}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-5 leading-tight">
              {featured.headline}
            </h2>
            <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6">
              {featured.summary}
            </p>
            <a
              href="#"
              onClick={e => e.preventDefault()}
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
              style={{ letterSpacing: '0.12em' }}
            >
              Leer más
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Image — 40% */}
          <div className="md:col-span-2">
            <div className="aspect-[4/3] overflow-hidden bg-stone">
              <img
                src={featured.image}
                alt={featured.headline}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>
      </section>

      {/* ─── Press list ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="border-t border-stone-border">
          {rest.map((item: PressItem) => (
            <article
              key={item.id}
              className="border-l-2 border-gold/60 pl-6 py-8 border-b border-stone-border group hover:bg-stone/20 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:gap-8">
                <div className="flex items-center gap-3 mb-3 md:mb-0 md:w-48 flex-shrink-0">
                  <span className="overline-label">{item.outlet}</span>
                  <span className="bg-gold/10 text-gold px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.1em' }}>
                    {item.year}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-display text-2xl text-foreground leading-tight group-hover:text-gold transition-colors mb-2">
                    {item.headline}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                    {item.summary}
                  </p>
                  <a
                    href="#"
                    onClick={e => e.preventDefault()}
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
                    style={{ letterSpacing: '0.12em' }}
                  >
                    Leer más
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Premios y reconocimientos ────────────────────────────── */}
      <section className="bg-stone/40 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px bg-gold w-12" />
            <h2 className="font-display text-3xl md:text-4xl text-foreground">Premios y reconocimientos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award) => (
              <div key={award.number}>
                <span className="font-display text-5xl text-gold leading-none block mb-4">
                  {award.number}
                </span>
                <h3 className="font-display text-xl text-foreground mb-2 leading-tight">
                  {award.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Para periodistas CTA ─────────────────────────────────── */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-3" style={{ letterSpacing: '0.18em' }}>
              Para periodistas
            </p>
            <h2 className="font-display text-3xl text-cream">
              ¿Necesitas información o imágenes?
            </h2>
            <p className="font-sans text-cream/60 text-sm mt-2">
              Escríbenos y te enviamos dossier, imágenes en alta resolución y entrevistas.
            </p>
          </div>
          <a
            href="mailto:info@escultorcarballo.com"
            className="flex-shrink-0 px-8 py-4 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
            style={{ letterSpacing: '0.12em' }}
          >
            info@escultorcarballo.com
          </a>
        </div>
      </section>
    </div>
  );
}
