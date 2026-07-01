import { Link } from 'react-router-dom';
import { MapPin, Clock, Calendar, ArrowRight } from 'lucide-react';
import { works, categories } from '../../data';
import type { Work } from '../../data';

export default function Exposicion() {
  const availableWorks = works.filter(w => w.status === 'disponible');

  const categoryName = (categoryId: string) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : '';
  };

  return (
    <div className="bg-background">
      {/* ─── Header ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <p className="overline-label mb-3">Exposición</p>
        <h1 className="font-display text-4xl md:text-5xl text-foreground max-w-2xl">
          Obras disponibles en exposición
        </h1>
        <div className="greca-rule mt-6" />
        <p className="font-sans text-muted-foreground text-lg max-w-xl mt-4">
          Visita nuestra exposición en San Cibrao das Viñas. Piezas únicas y reproducibles,
          listas para llevar o adaptar a tu espacio.
        </p>
      </div>

      {/* ─── Info strip ───────────────────────────────────────────── */}
      <div className="border-y border-stone-border bg-stone/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {['Visita con cita previa', 'Exposición permanente', 'Obras únicas y reproducibles'].map(item => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-gold" />
              <span className="font-sans text-xs uppercase tracking-wider text-foreground/70" style={{ letterSpacing: '0.1em' }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Gallery grid ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableWorks.map((work: Work) => (
            <div key={work.id} className="group border border-stone-border hover:border-gold/40 transition-colors">
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={work.images[0]}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-gold text-white px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest" style={{ letterSpacing: '0.1em' }}>
                  Disponible
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="font-sans text-[10px] uppercase tracking-wider text-gold mb-1" style={{ letterSpacing: '0.12em' }}>
                  {categoryName(work.categoryId)}
                </p>
                <h3 className="font-display text-xl text-foreground mb-2 leading-tight">
                  {work.title}
                </h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {work.description}
                </p>
                <div className="mt-3 pt-3 border-t border-stone-border flex items-center justify-between">
                  <span className="font-sans text-[10px] text-muted-foreground">{work.material}</span>
                  <span className="font-sans text-[10px] text-muted-foreground">{work.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl text-cream mb-2">¿Quieres visitar la exposición?</h2>
            <p className="font-sans text-cream/60 text-sm">
              Concertamos visitas para que puedas ver las piezas de cerca, sin prisa.
            </p>
          </div>
          <Link
            to="/contacto"
            className="flex-shrink-0 flex items-center gap-2 px-8 py-4 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
            style={{ letterSpacing: '0.12em' }}
          >
            Pide cita para visitar
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ─── How to get there ─────────────────────────────────────── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Address */}
            <div className="border border-stone-border p-8">
              <div className="flex items-center gap-3 mb-4">
                <MapPin size={20} className="text-gold" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-foreground">Dirección</h3>
              </div>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                Ctra. N-525<br />
                Pol. de Barreiros, 33 A<br />
                32911 San Cibrao das Viñas<br />
                Ourense, Galicia
              </p>
            </div>

            {/* Hours */}
            <div className="border border-stone-border p-8">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={20} className="text-gold" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-foreground">Horario</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar size={14} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70" style={{ letterSpacing: '0.1em' }}>
                      Invierno
                    </p>
                    <p className="font-sans text-sm text-muted-foreground">Lun–Vie · 9:00–13:00 / 15:00–18:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar size={14} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70" style={{ letterSpacing: '0.1em' }}>
                      Verano (Jul–Ago)
                    </p>
                    <p className="font-sans text-sm text-muted-foreground">Lun–Vie · 7:00–15:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
