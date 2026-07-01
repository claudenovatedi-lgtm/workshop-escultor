import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Encargo a medida',
    description: [
      'Desde una pieza de jardín hasta una escultura monumental, cada encargo nace de un diálogo con el cliente. Diseñamos personalmente cada proyecto, desde el primer boceto hasta la instalación final.',
      'Trabajamos en granito, mármol, bronce y madera, seleccionando siempre el material más adecuado para la pieza y su emplazamiento. Cada obra es única e irrepetible.',
    ],
    benefits: ['Diseño exclusivo', 'Materiales de primera calidad', 'Instalación incluida'],
  },
  {
    number: '02',
    title: 'Restauración de patrimonio',
    description: [
      'Cruceiros, hórreos, fachadas y esculturas históricas recuperados con metodología de conservación. Documentamos cada intervención, respetamos la pátina del tiempo y reintegramos solo lo necesario.',
      'Trabajamos con archivos históricos, fotografías y documentación técnica para garantizar que cada restauración sea fiel al original y reversible según los criterios de patrimonio.',
    ],
    benefits: ['Documentación técnica', 'Materiales originales', 'Certificado de intervención'],
  },
  {
    number: '03',
    title: 'Construcción en piedra para proyecto',
    description: [
      'Escaleras, muros, arcos y piezas singulares para arquitectura residencial y pública. Trabajamos junto a arquitectos y constructoras desde la fase de proyecto, elaborando planos de detalle y despiece.',
      'Suministramos, cortamos y colocamos piedra natural con precisión milimétrica. Obra civil e interior, desde un muro de mampostería hasta una escalera monolítica.',
    ],
    benefits: ['Trabajo con planos', 'Entrega por partidas', 'Obra civil e interior'],
  },
  {
    number: '04',
    title: 'Obra disponible en exposición',
    description: [
      'Más de 50 piezas en nuestra exposición de San Cibrao das Viñas. Esculturas, fuentes, cruceiros y elementos decorativos listos para llevar o reproducibles a medida.',
      'Visita con cita previa: te guiamos por la exposición, te explicamos las técnicas y te ayudamos a encontrar la pieza adecuada para tu espacio.',
    ],
    benefits: ['Piezas únicas disponibles', 'Reproducibles a medida', 'Visita guiada'],
  },
];

export default function Servicios() {
  return (
    <div className="bg-background">
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-forest text-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-cream/50 mb-6" style={{ letterSpacing: '0.12em' }}>
            <span>Inicio</span>
            <span>/</span>
            <span className="text-gold-light">Servicios</span>
          </nav>
          <p className="overline-label text-gold-light">Servicios</p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-white mt-3 leading-tight">
            Nuestros servicios
          </h1>
          <span className="block w-12 h-px bg-gold mt-5" />
          <p className="font-sans text-base lg:text-lg text-cream/70 mt-6 max-w-2xl leading-relaxed">
            Cuatro formas de trabajar con el taller Carballo. Todas comparten una misma base:
            la piedra, la mano y el oficio.
          </p>
        </div>
      </section>

      {/* ─── Services ─────────────────────────────────────────────── */}
      {services.map((service, index) => {
        const isEven = index % 2 === 1;
        return (
          <section
            key={service.number}
            className={isEven ? 'bg-stone/40' : 'bg-background'}
          >
            <div className="max-w-7xl mx-auto px-6 py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Number column */}
                <div className="lg:col-span-3">
                  <span className="font-display text-7xl md:text-8xl text-stone-border leading-none select-none">
                    {service.number}
                  </span>
                </div>

                {/* Content column */}
                <div className="lg:col-span-9">
                  <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                    {service.title}
                  </h2>
                  <div className="greca-rule" />

                  <div className="space-y-4 max-w-2xl">
                    {service.description.map((para, i) => (
                      <p key={i} className="font-sans text-base text-foreground/70 leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Benefits */}
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-2xl">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <Check size={14} className="text-gold flex-shrink-0" strokeWidth={2} />
                        <span className="font-sans text-sm text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to="/encargo"
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link mt-8"
                    style={{ letterSpacing: '0.12em' }}
                  >
                    Solicitar encargo
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ─── CTA band ─────────────────────────────────────────────── */}
      <section className="bg-forest text-cream">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-3" style={{ letterSpacing: '0.18em' }}>
              ¿Tienes un proyecto en mente?
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-cream">
              Cuéntanos qué necesitas
            </h2>
            <p className="font-sans text-cream/60 text-sm mt-2">
              Presupuesto sin compromiso · Respuesta en 24–72 h
            </p>
          </div>
          <Link
            to="/encargo"
            className="flex-shrink-0 px-8 py-4 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
            style={{ letterSpacing: '0.12em' }}
          >
            Iniciar encargo
          </Link>
        </div>
      </section>
    </div>
  );
}
