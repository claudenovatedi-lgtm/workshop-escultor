import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, X, ChevronRight } from 'lucide-react';
import { categories, works } from '@/data';
import type { Work } from '@/data';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';

export default function ObraCategoria() {
  const { categoria } = useParams<{ categoria: string }>();
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);

  const category = categories.find(c => c.slug === categoria);

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <p className="font-display text-3xl text-foreground">Categoría no encontrada</p>
        <Link to="/obras" className="mt-4 font-sans text-sm text-gold hover:text-gold-hover transition-colors gold-link">
          Ver todas las categorías →
        </Link>
      </div>
    );
  }

  const categoryWorks = works.filter(w => w.categoryId === category.id);

  return (
    <div className="bg-white">
      {/* ── Asymmetric hero ─────────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-sans text-cream/50 mb-4">
              <Link to="/obras" className="hover:text-gold transition-colors">Obras</Link>
              <ChevronRight size={12} />
              <span className="text-gold-light">{category.namePlural}</span>
            </div>
            <h1 className="font-display text-4xl lg:text-6xl text-white leading-tight">
              {category.namePlural}
            </h1>
            <span className="block w-12 h-px bg-gold mt-5" />
            <p className="font-sans text-base text-cream/70 mt-6 leading-relaxed max-w-lg">
              {category.longDescription}
            </p>
          </div>
          <div className="relative lg:-mr-6">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={category.coverImage}
                alt={category.namePlural}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ─────────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="overline-label">Galería</p>
          <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">
            Obras realizadas
          </h2>
          <span className="greca-rule mt-4" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {categoryWorks.map(work => (
              <button
                key={work.id}
                onClick={() => setSelectedWork(work)}
                className="group text-left block w-full"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  <img
                    src={work.images[0]}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 overlay-dark-bottom opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display text-lg text-white leading-tight">{work.title}</h3>
                    <p className="font-sans text-[11px] text-cream/60 mt-1">
                      {work.year} · {work.material}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work ─────────────────────────────────────────────────── */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <p className="overline-label">Proceso</p>
          <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">
            Cómo trabajamos esta obra
          </h2>
          <span className="greca-rule mt-4" />

          <div className="mt-10 space-y-0">
            {category.howWeWork.map((step, i) => (
              <div key={i} className="flex gap-6 py-5 border-b border-stone-border last:border-b-0">
                <span className="font-display text-3xl text-gold flex-shrink-0 w-10">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-sans text-sm lg:text-base text-foreground/80 leading-relaxed pt-2">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facts strip ─────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {category.facts.map((fact, i) => (
              <div key={i} className="border-l border-gold/40 pl-5">
                <p className="font-sans text-sm text-cream/80 leading-relaxed">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <p className="overline-label">Preguntas frecuentes</p>
          <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">
            Resolvemos tus dudas
          </h2>
          <span className="greca-rule mt-4" />

          <Accordion type="single" collapsible className="mt-8">
            {category.faq.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="font-display text-lg text-foreground hover:text-gold transition-colors hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────────────────── */}
      <section className="bg-gold py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <h2 className="font-display text-2xl lg:text-3xl text-white text-center lg:text-left">
            Encarga tu {category.name.toLowerCase()}
          </h2>
          <Link
            to="/encargo"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-forest text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-forest-light transition-colors"
            style={{ letterSpacing: '0.12em' }}
          >
            Iniciar encargo
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Lightbox ────────────────────────────────────────────────────── */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-[100] bg-forest/95 flex items-center justify-center p-6"
          onClick={() => setSelectedWork(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream/60 hover:text-gold transition-colors"
            onClick={() => setSelectedWork(null)}
            aria-label="Cerrar"
          >
            <X size={28} />
          </button>
          <div
            className="max-w-4xl w-full max-h-[90vh] overflow-auto scrollbar-hide"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={selectedWork.images[0]}
              alt={selectedWork.title}
              className="w-full h-auto object-contain max-h-[70vh]"
            />
            <div className="mt-6 text-center">
              <h3 className="font-display text-2xl text-white">{selectedWork.title}</h3>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-3 font-sans text-xs text-cream/60">
                <span>{selectedWork.year}</span>
                <span className="text-gold">·</span>
                <span>{selectedWork.material}</span>
                <span className="text-gold">·</span>
                <span>{selectedWork.dimensions}</span>
                <span className="text-gold">·</span>
                <span>{selectedWork.location}</span>
              </div>
              {selectedWork.description && (
                <p className="font-sans text-sm text-cream/70 mt-4 max-w-2xl mx-auto leading-relaxed">
                  {selectedWork.description}
                </p>
              )}
              <Link
                to={`/obra/${selectedWork.slug}`}
                className="inline-block mt-6 font-sans text-sm font-semibold uppercase tracking-widest text-gold hover:text-gold-light transition-colors gold-link"
                style={{ letterSpacing: '0.12em' }}
              >
                Ver ficha completa →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
