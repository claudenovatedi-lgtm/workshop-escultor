import { Link } from 'react-router-dom';
import { Hammer, Award, Users, ArrowRight } from 'lucide-react';

const timeline = [
  { year: '1975', text: 'Llega al taller como aprendiz. Primeras piezas en granito.' },
  { year: '1980', text: 'Fundación del taller. Maestro cantero independiente en San Cibrao das Viñas.' },
  { year: '1996', text: 'Cruceiro de la Hermandad Gallega de Valencia + 12 apóstoles de Terrassa.' },
  { year: '1998', text: 'Escultura de Kennedy para Houston, en colaboración con Eduardo Chillida.' },
  { year: '2000', text: '«Oración do Traballador». Homenaje al pueblo gallego.' },
  { year: '2005–2010', text: 'Proyectos de patrimonio en Galicia, Cataluña y Valencia.' },
  { year: '2009', text: 'Premio Francisco de Moure por el cruceiro del Camino Mozárabe.' },
  { year: '2020+', text: 'Los hijos de Nicanor continúan el taller. Tres generaciones.' },
];

const materials = [
  { name: 'Granito gallego', desc: 'Gris, rosado y azul de Ourense. La piedra autóctona por excelencia.' },
  { name: 'Mármol de Carrara', desc: 'Blanco inmaculado para esculturas y piezas de interior.' },
  { name: 'Hierro forjado', desc: 'Forja tradicional para complementos y estructuras.' },
  { name: 'Bronce', desc: 'Fundición para detalles, placas y elementos decorativos.' },
];

const seals = [
  { icon: Hammer, label: 'Talla a mano' },
  { icon: Award, label: 'Premio Francisco de Moure 2009' },
  { icon: Users, label: 'Tres generaciones' },
];

export default function SobreNicanor() {
  return (
    <div className="bg-background">
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>
              El maestro cantero
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-tight mb-6">
              Nicanor Carballo,<br />maestro cantero
            </h1>
            <div className="h-px bg-gold w-16 mb-6" />
            <p className="font-sans text-cream/70 text-lg leading-relaxed max-w-md">
              Nacido en Tioira (Maceda, Ourense), Nicanor Carballo empezó a trabajar la piedra
              siendo casi un niño. En 1980 fundó su propio taller en San Cibrao das Viñas,
              donde más de cinco décadas después sigue tallando el granito gallego con las
              mismas manos y la misma pasión.
            </p>
          </div>
          <div className="animate-slide-up-delay-1">
            <img
              src="https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80"
              alt="Maestro cantero trabajando la piedra"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ─── Credential seals ─────────────────────────────────────── */}
      <section className="border-b border-stone-border">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {seals.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4 justify-center md:justify-start">
              <div className="w-12 h-12 border border-gold/40 flex items-center justify-center flex-shrink-0">
                <Icon size={22} className="text-gold" strokeWidth={1.5} />
              </div>
              <span className="font-display text-xl text-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Career timeline ──────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="overline-label mb-3">Trayectoria</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Cinco décadas tallando piedra
            </h2>
            <div className="greca-rule mx-auto mt-4" />
          </div>

          <div className="relative">
            {/* Center line (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-stone-border -translate-x-1/2" />

            <div className="space-y-8 md:space-y-0">
              {timeline.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={item.year}
                    className={
                      'relative md:grid md:grid-cols-2 md:gap-12 ' +
                      (isLeft ? '' : 'md:[direction:rtl]')
                    }
                  >
                    {/* Dot */}
                    <div className="hidden md:block absolute left-1/2 top-8 w-3 h-3 bg-gold -translate-x-1/2 z-10" />

                    {/* Content */}
                    <div
                      className={
                        'pl-8 md:pl-0 ' +
                        (isLeft
                          ? 'md:text-right md:pr-12 md:[direction:ltr]'
                          : 'md:col-start-2 md:pl-12 md:[direction:ltr]')
                      }
                    >
                      <div className="border-l-2 border-gold md:border-0 pl-4 md:pl-0 py-2 md:py-0">
                        <p className="font-display text-3xl text-gold mb-1">{item.year}</p>
                        <p className="font-sans text-sm text-foreground/70 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Materials ────────────────────────────────────────────── */}
      <section className="bg-stone/30 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="overline-label mb-3">Materiales</p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              La piedra y sus compañeros
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed">
              Trabajamos principalmente con granito gallego —gris, rosado y azul de Ourense—,
              pero también con mármol de Carrara, hierro forjado, bronce y madera. Cada material
              tiene su lenguaje, y saber combinarlos es parte del oficio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {materials.map(mat => (
              <div key={mat.name} className="bg-background border border-stone-border p-6 hover:border-gold/40 transition-colors">
                <h3 className="font-display text-xl text-foreground mb-2">{mat.name}</h3>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Philosophy ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="overline-label mb-4">Filosofía</p>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">
            Tradición e innovación
          </h2>
          <div className="greca-rule mx-auto" />
          <p className="font-display text-xl text-foreground/80 italic leading-relaxed mb-6">
            «El granito no se domina, se escucha. Cada bloque te dice qué quiere ser,
            y el oficio consiste en quitar lo que sobra hasta encontrar la forma que ya estaba dentro.»
          </p>
          <p className="font-sans text-muted-foreground leading-relaxed">
            Cinco décadas después, el taller de Nicanor Carballo combina la talla manual
            heredada de generaciones de canteros gallegos con la maquinaria de precisión
            que permite ejecutar proyectos monumentales. La tradición no es nostalgia:
            es el cimiento sobre el que construimos el futuro.
          </p>
        </div>
      </section>

      {/* ─── Dual CTA ─────────────────────────────────────────────── */}
      <section className="border-t border-stone-border">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/obras"
            className="group flex items-center justify-between p-8 border border-forest hover:bg-forest transition-colors"
          >
            <div>
              <p className="overline-label mb-2 text-gold">Galería</p>
              <span className="font-display text-2xl text-foreground group-hover:text-cream transition-colors">
                Ver las obras
              </span>
            </div>
            <ArrowRight size={24} className="text-foreground group-hover:text-cream group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to="/encargo"
            className="group flex items-center justify-between p-8 bg-gold hover:bg-gold-hover transition-colors"
          >
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-widest text-white/70 mb-2" style={{ letterSpacing: '0.18em' }}>
                Encargo
              </p>
              <span className="font-display text-2xl text-white">
                Cuéntanos tu encargo
              </span>
            </div>
            <ArrowRight size={24} className="text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
