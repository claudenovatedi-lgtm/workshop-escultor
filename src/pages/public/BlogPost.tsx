import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { blogPosts } from '../../data';
import type { BlogPost } from '../../data';

export default function BlogPostPage() {
  const { slug } = useParams();
  const postIndex = blogPosts.findIndex((p: BlogPost) => p.slug === slug);
  const post = postIndex >= 0 ? blogPosts[postIndex] : undefined;

  if (!post) {
    return (
      <div className="bg-background min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="overline-label mb-3">404</p>
          <h1 className="font-display text-3xl text-foreground mb-4">Artículo no encontrado</h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
            style={{ letterSpacing: '0.12em' }}
          >
            <ArrowLeft size={14} />
            Volver al blog
          </Link>
        </div>
      </div>
    );
  }

  const related = blogPosts.filter((p: BlogPost) => p.slug !== slug).slice(0, 2);
  const paragraphs = post.content.split('\n').filter(p => p.trim() !== '');
  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : blogPosts[blogPosts.length - 1];
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : blogPosts[0];

  return (
    <div className="bg-background">
      {/* ─── Breadcrumb ───────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-6 pt-8">
        <nav className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-muted-foreground" style={{ letterSpacing: '0.12em' }}>
          <Link to="/blog" className="hover:text-gold transition-colors">Blog</Link>
          <span className="text-stone-border">/</span>
          <span className="text-gold">{post.category}</span>
          <span className="text-stone-border">/</span>
          <span className="text-foreground/60 truncate max-w-[200px]">{post.title}</span>
        </nav>
      </div>

      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 pt-8 pb-8">
        <div className="flex items-center gap-3 mb-5">
          <span className="bg-gold/10 text-gold px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.1em' }}>
            {post.category}
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl text-foreground mb-6 leading-[1.1]">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span className="font-sans text-sm font-semibold text-foreground">{post.author}</span>
          <span className="w-1 h-1 bg-stone-border rounded-full" />
          <span className="font-sans text-sm text-muted-foreground">
            {new Date(post.date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
          <span className="w-1 h-1 bg-stone-border rounded-full" />
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-muted-foreground" strokeWidth={1.5} />
            <span className="font-sans text-sm text-muted-foreground">{post.readTime} de lectura</span>
          </div>
        </div>
      </div>

      {/* ─── Hero image ───────────────────────────────────────────── */}
      <div className="w-full mb-12">
        <div className="aspect-[21/9] overflow-hidden bg-stone">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* ─── Body ─────────────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-6 pb-16">
        <div className="greca-rule mb-8" />

        {/* Excerpt as intro */}
        <p className="font-display text-xl md:text-2xl text-foreground/80 italic leading-relaxed mb-10">
          {post.excerpt}
        </p>

        <div className="space-y-6">
          {paragraphs.map((para, i) => {
            if (i === 0) {
              // First paragraph: larger text
              return (
                <p key={i} className="font-sans text-lg text-foreground leading-loose">
                  {para}
                </p>
              );
            }
            if (i === 1) {
              // Second paragraph: pull-quote blockquote
              return (
                <blockquote key={i} className="border-l-2 border-forest pl-6 my-10">
                  <p className="font-display text-2xl md:text-3xl italic text-forest leading-snug">
                    {para}
                  </p>
                </blockquote>
              );
            }
            return (
              <p key={i} className="font-sans text-base text-foreground/80 leading-loose">
                {para}
              </p>
            );
          })}
        </div>

        {/* Author footer */}
        <div className="mt-12 pt-8 border-t border-stone-border">
          <p className="font-sans text-xs font-semibold uppercase tracking-wider text-gold mb-1" style={{ letterSpacing: '0.12em' }}>
            {post.author}
          </p>
          <p className="font-sans text-sm text-muted-foreground">
            Taller Carballo · San Cibrao das Viñas, Ourense
          </p>
        </div>

        {/* ─── Prev / Next navigation ─────────────────────────────── */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          <Link
            to={`/blog/${prevPost.slug}`}
            className="group flex items-center gap-3 p-5 border border-stone-border hover:border-gold/40 transition-colors"
          >
            <ChevronLeft size={20} className="text-muted-foreground group-hover:text-gold transition-colors flex-shrink-0" />
            <div className="min-w-0">
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>Anterior</p>
              <p className="font-display text-sm text-foreground group-hover:text-gold transition-colors truncate">{prevPost.title}</p>
            </div>
          </Link>
          <Link
            to={`/blog/${nextPost.slug}`}
            className="group flex items-center gap-3 p-5 border border-stone-border hover:border-gold/40 transition-colors text-right justify-end"
          >
            <div className="min-w-0">
              <p className="font-sans text-[10px] uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>Siguiente</p>
              <p className="font-display text-sm text-foreground group-hover:text-gold transition-colors truncate">{nextPost.title}</p>
            </div>
            <ChevronRight size={20} className="text-muted-foreground group-hover:text-gold transition-colors flex-shrink-0" />
          </Link>
        </div>
      </div>

      {/* ─── Related posts ────────────────────────────────────────── */}
      <section className="bg-stone/30 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px bg-gold w-12" />
            <h2 className="font-display text-2xl text-foreground">Sigue leyendo</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((rel: BlogPost) => (
              <Link
                key={rel.id}
                to={`/blog/${rel.slug}`}
                className="group flex gap-4 bg-background border border-stone-border p-5 hover:border-gold/40 transition-colors"
              >
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="w-24 h-24 object-cover flex-shrink-0"
                />
                <div className="flex flex-col justify-center">
                  <span className="font-sans text-[10px] uppercase tracking-wider text-gold mb-1" style={{ letterSpacing: '0.12em' }}>
                    {rel.category}
                  </span>
                  <h3 className="font-display text-lg text-foreground leading-tight group-hover:text-gold transition-colors mb-1">
                    {rel.title}
                  </h3>
                  <span className="font-sans text-[10px] text-muted-foreground">{rel.readTime} de lectura</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
              style={{ letterSpacing: '0.12em' }}
            >
              Ver todos los artículos
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
