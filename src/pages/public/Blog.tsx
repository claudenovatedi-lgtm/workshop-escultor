import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '../../data';
import type { BlogPost } from '../../data';

export default function Blog() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="bg-background">
      {/* ─── Page header ──────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <p className="overline-label text-gold-light">Blog</p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white mt-3 leading-tight">
            Del taller y la piedra
          </h1>
          <span className="block w-12 h-px bg-gold mt-5" />
          <p className="font-sans text-base lg:text-lg text-cream/70 mt-6 max-w-2xl leading-relaxed">
            Historias, técnicas y reflexiones sobre el oficio de cantero, los materiales
            y el patrimonio de Galicia. Cinco décadas de trabajo contadas desde el taller.
          </p>
        </div>
      </section>

      {/* ─── Featured post ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <Link to={`/blog/${featured.slug}`} className="group block relative overflow-hidden">
          <div className="relative aspect-[21/9] overflow-hidden bg-stone">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 overlay-dark-bottom" />
          </div>

          {/* Top-left badge */}
          <div className="absolute top-6 left-6 flex items-center gap-3">
            <span className="bg-gold text-white px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.12em' }}>
              {featured.category}
            </span>
            <span className="overline-label text-gold-light">Destacado</span>
          </div>

          {/* Bottom content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <h2 className="font-display text-3xl md:text-5xl text-white leading-tight max-w-3xl group-hover:text-gold-light transition-colors">
              {featured.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-4">
              <span className="font-sans text-xs text-cream/80">{featured.author}</span>
              <span className="w-1 h-1 bg-cream/40 rounded-full" />
              <span className="font-sans text-xs text-cream/80">
                {new Date(featured.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="w-1 h-1 bg-cream/40 rounded-full" />
              <span className="font-sans text-xs text-cream/80">{featured.readTime} de lectura</span>
            </div>
            <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold-light mt-5 gold-link" style={{ letterSpacing: '0.12em' }}>
              Leer el artículo
              <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      </section>

      {/* ─── Remaining posts grid ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rest.map((post: BlogPost) => (
            <article key={post.id} className="group flex flex-col">
              <Link to={`/blog/${post.slug}`} className="block overflow-hidden aspect-[4/3] bg-stone">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="pt-5 flex flex-col flex-1">
                <span className="bg-gold/10 text-gold px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-widest self-start mb-3" style={{ letterSpacing: '0.1em' }}>
                  {post.category}
                </span>

                <Link to={`/blog/${post.slug}`}>
                  <h3 className="font-display text-2xl text-foreground leading-tight group-hover:text-gold transition-colors mb-2">
                    {post.title}
                  </h3>
                </Link>

                <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-stone-border">
                  <span className="font-sans text-[10px] text-muted-foreground">
                    {post.author} · {new Date(post.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
                    style={{ letterSpacing: '0.12em' }}
                  >
                    Leer más
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Newsletter signup ────────────────────────────────────── */}
      <section className="bg-forest text-cream py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3 className="font-display text-3xl md:text-4xl text-white mb-3">
            Recibe las historias del taller
          </h3>
          <p className="font-sans text-sm text-cream/60 mb-8 max-w-md mx-auto">
            Un correo al mes con nuevos artículos, obras en proceso y reflexiones sobre el oficio de la piedra.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="tu@correo.com"
              className="flex-1 px-4 py-3.5 bg-forest-mid border border-cream/20 text-cream font-sans text-sm placeholder:text-cream/40 focus:outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors whitespace-nowrap"
              style={{ letterSpacing: '0.12em' }}
            >
              Suscribirme
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
