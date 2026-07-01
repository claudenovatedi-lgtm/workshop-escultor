import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, Building2, Landmark, ArrowRight, Award, MapPin, Calendar } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { categories, works } from '@/data';
import type { HeroVariant } from '@/data';

/* ── +50 años circular seal ─────────────────────────────────────────────── */
function ExperienceSeal() {
  return (
    <div className="relative w-32 h-32 lg:w-40 lg:h-40 flex-shrink-0">
      {/* Rotating arc text */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full spin-slow">
        <defs>
          <path
            id="seal-circle"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <text className="fill-gold" style={{ fontSize: '11px', letterSpacing: '0.25em', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
          <textPath href="#seal-circle" startOffset="0%">
            EXPERIENCIA · OFICIO · TRADICIÓN · DESDE 1980 ·
          </textPath>
        </text>
      </svg>
      {/* Dashed border ring */}
      <div className="absolute inset-3 border border-dashed border-gold/50" />
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl lg:text-4xl text-gold leading-none">+50</span>
        <span className="font-sans text-[9px] lg:text-[10px] text-cream/80 tracking-[0.2em] uppercase mt-1">Años</span>
      </div>
    </div>
  );
}

/* ── Hero background switcher ───────────────────────────────────────────── */
const heroImages = [
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80',
];

function HeroBackground({ variant }: { variant: HeroVariant }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (variant !== 'slideshow') return;
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [variant]);

  if (variant === 'video') {
    return (
      <div className="absolute inset-0 bg-forest">
        {/* Animated green-gold gradient placeholder for video variant */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, hsl(157,30%,8%) 0%, hsl(157,25%,14%) 40%, hsl(35,44%,20%) 100%)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 border-2 border-gold/30 border-t-gold spin-slow" />
        </div>
        <div className="absolute inset-0 overlay-dark" />
      </div>
    );
  }

  if (variant === 'slideshow') {
    return (
      <>
        {heroImages.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Escultura y cantería gallega"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Dots indicator at bottom-left */}
        <div className="absolute bottom-8 left-8 flex gap-2 z-20">
          {heroImages.map((_, i) => (
            <span
              key={i}
              className={`block h-0.5 transition-all duration-300 ${i === index ? 'w-8 bg-gold' : 'w-4 bg-cream/40'}`}
            />
          ))}
        </div>
      </>
    );
  }

  // editorial — single image
  return (
    <img
      src={heroImages[0]}
      alt="Escultura y cantería gallega"
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

/* ── Block 2: Credentials strip ─────────────────────────────────────────── */
function CredentialsStrip() {
  const seals = [
    { icon: Award, line1: 'Premio Francisco', line2: 'de Moure 2009' },
    { icon: MapPin, line1: 'Obra pública en', line2: 'Galicia, Cataluña y Valencia' },
    { icon: Calendar, line1: '+50 años', line2: 'desde 1980' },
  ];

  return (
    <section className="bg-forest text-cream py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: collaborator with NC photo placeholder */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-forest-light border border-gold/30 flex-shrink-0 flex items-center justify-center">
            <span className="font-display text-2xl text-gold">NC</span>
          </div>
          <div className="font-sans">
            <p className="overline-label">Colaborador de</p>
            <p className="font-display text-xl font-semibold text-cream mt-0.5">
              Eduardo Chillida <span className="text-gold text-sm align-middle">(+25 años)</span>
            </p>
            <p className="text-xs text-cream/60 italic mt-0.5">Talló la escultura de Kennedy para Houston</p>
          </div>
        </div>

        {/* Right: 3 seals with thin gold vertical dividers */}
        <div className="flex flex-col sm:flex-row items-center">
          {seals.map((seal, i) => (
            <div key={i} className="flex items-center">
              {i > 0 && <div className="hidden sm:block h-12 w-px bg-gold/30 mx-6" />}
              <div className="flex items-center gap-3 px-2 sm:px-0">
                <div className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <seal.icon size={15} className="text-gold/70" />
                </div>
                <div className="font-sans">
                  <p className="text-xs text-cream/90 leading-tight">{seal.line1}</p>
                  <p className="text-xs text-cream/90 leading-tight">{seal.line2}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Block 5: Audience segmentation ─────────────────────────────────────── */
function AudienceSegmentation() {
  const segments = [
    { icon: HomeIcon, title: 'Particulares', desc: 'Cruceiros, hórreos, fuentes y esculturas para tu jardín o tu casa.', link: '/obras' },
    { icon: Building2, title: 'Empresas y arquitectos', desc: 'Construcción en piedra, fachadas y elementos a medida para proyectos.', link: '/obras/construccion-en-piedra' },
    { icon: Landmark, title: 'Ayuntamientos', desc: 'Obra pública, monumentos, restauración de patrimonio y esculturas.', link: '/obras/esculturas' },
  ];

  return (
    <section className="bg-secondary py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="overline-label">A QUIÉN NOS DIRIGIMOS</p>
          <h2 className="font-display text-3xl lg:text-4xl text-foreground mt-2">Trabajamos para todos</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {segments.map(({ icon: Icon, title, desc, link }, i) => (
            <div
              key={title}
              className={`flex flex-col items-center text-center px-8 py-6 ${
                i < segments.length - 1 ? 'md:border-r border-stone-border' : ''
              }`}
            >
              <div className="w-14 h-14 bg-forest flex items-center justify-center mb-5">
                <Icon size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">{title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">{desc}</p>
              <Link
                to={link}
                className="font-sans text-xs font-semibold uppercase tracking-widest text-gold/70 hover:text-gold transition-colors"
                style={{ letterSpacing: '0.12em' }}
              >
                Saber más →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Main Home component ────────────────────────────────────────────────── */
export default function Home() {
  const { heroVariant } = useApp();

  const homeCategories = categories.slice(0, 6);
  const featuredWork = works.find(w => w.slug === 'cruceiro-hermandad-gallega-valencia') ?? works[0];
  const featuredStory = (featuredWork.story ?? featuredWork.description).split('\n\n').filter(Boolean).slice(0, 3);

  return (
    <div className="bg-white">
      {/* ── BLOCK 1: AUTHORITY HERO ─────────────────────────────────────── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: 'calc(100vh - 64px)' }}
      >
        <HeroBackground variant={heroVariant} />
        {/* Dark left overlay covering left 55% */}
        <div className="absolute inset-0 overlay-dark" />

        {/* ExperienceSeal — absolutely positioned top-right */}
        <div className="hidden lg:block absolute z-20" style={{ top: '30%', right: '40%' }}>
          <ExperienceSeal />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center" style={{ minHeight: 'calc(100vh - 64px)' }}>
          <div className="max-w-xl">
            {/* Overline */}
            <p
              className="overline-label animate-slide-up"
              style={{ letterSpacing: '0.3em' }}
            >
              ARTE QUE TRASCIENDE
            </p>

            {/* Thin gold divider */}
            <span className="block w-16 h-px bg-gold mt-4 mb-6 animate-slide-up-delay-1" />

            {/* H1 — very large */}
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] animate-slide-up-delay-2">
              Piedra que perdura.
            </h1>

            {/* Italic subtitle */}
            <p className="font-display italic text-xl md:text-2xl text-cream/90 mt-4 animate-slide-up-delay-3">
              Nicanor Carballo, maestro cantero.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-slide-up-delay-4">
              <Link
                to="/obras"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
                style={{ letterSpacing: '0.12em' }}
              >
                Para tu jardín o tu casa
              </Link>
              <Link
                to="/encargo"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-gold text-gold font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold hover:text-white transition-colors"
                style={{ letterSpacing: '0.12em' }}
              >
                Para tu proyecto o institución
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile seal */}
        <div className="lg:hidden absolute top-24 right-6 z-10">
          <ExperienceSeal />
        </div>
      </section>

      {/* ── BLOCK 2: CREDENTIALS STRIP ──────────────────────────────────── */}
      <CredentialsStrip />

      {/* ── BLOCK 3: EXPLORE WORK ───────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <p className="overline-label">Nuestras creaciones</p>
            <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-2">
              Obras que nacen del oficio y la tradición
            </h2>
            <span className="greca-rule mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {homeCategories.map(cat => (
              <Link key={cat.id} to={`/obras/${cat.slug}`} className="group block border border-stone-border border-b-2 border-b-transparent hover:border-b-gold transition-colors">
                <div className="relative overflow-hidden aspect-square bg-stone">
                  <img
                    src={cat.coverImage}
                    alt={cat.namePlural}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* White label area below image */}
                <div className="bg-white px-4 py-3">
                  <h3 className="font-display text-lg text-foreground group-hover:text-gold transition-colors">
                    {cat.namePlural}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground mt-0.5">
                    {cat.workCount} obras
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/obras"
              className="font-display text-xl text-gold hover:text-gold-hover transition-colors gold-link"
            >
              Ver las 10 categorías →
            </Link>
          </div>
        </div>
      </section>

      {/* ── BLOCK 4: FEATURED WORK ──────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-28 border-t border-stone-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-0 lg:gap-12 items-stretch">
            {/* Left: full image (55%) */}
            <div className="relative">
              <div className="w-full h-full min-h-[400px] lg:min-h-[600px] overflow-hidden">
                <img
                  src={featuredWork.images[0]}
                  alt={featuredWork.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right: text (45%) with more vertical padding */}
            <div className="flex flex-col justify-center py-10 lg:py-20 lg:pl-8">
              <p className="overline-label">Obra destacada</p>
              <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-2 leading-tight">
                {featuredWork.title}
              </h2>
              <span className="greca-rule mt-4" />

              <div className="space-y-4 mt-6">
                {featuredStory.map((para, i) => (
                  <p key={i} className="font-sans text-sm lg:text-base text-muted-foreground leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <Link
                to={`/obra/${featuredWork.slug}`}
                className="inline-block mt-8 font-sans text-sm font-semibold uppercase tracking-widest text-gold hover:text-gold-hover transition-colors gold-link"
                style={{ letterSpacing: '0.12em' }}
              >
                Ver la obra →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLOCK 5: AUDIENCE SEGMENTATION ──────────────────────────────── */}
      <AudienceSegmentation />

      {/* ── BLOCK 6: FINAL CTA ──────────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/85" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
            Hablemos de tu proyecto
            <br />
            <span className="text-gold">y hagámoslo realidad.</span>
          </h2>
          <Link
            to="/encargo"
            className="inline-flex items-center gap-2 mt-10 px-10 py-5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
            style={{ letterSpacing: '0.12em' }}
          >
            Cuéntanos tu encargo
            <ArrowRight size={16} />
          </Link>
          <p className="font-sans text-xs text-cream/60 mt-6">
            Respuesta en 24-72 h · Sin compromiso · Obra única por encargo
          </p>
        </div>
      </section>
    </div>
  );
}
