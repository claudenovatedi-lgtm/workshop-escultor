import { useApp } from '@/context/AppContext';
import type { HeroVariant } from '@/data';
import { heroVariants } from '@/data';
import { Check, Image, GalleryHorizontalEnd, Video } from 'lucide-react';

const variantIcons: Record<HeroVariant, React.ComponentType<{ className?: string }>> = {
  editorial: Image,
  slideshow: GalleryHorizontalEnd,
  video: Video,
};

const homeTexts = [
  { label: 'Título hero', value: 'La piedra cuenta historias', desc: 'Título principal de la home' },
  { label: 'Subtítulo hero', value: 'Cantería artesanal en granito gallego desde 1972', desc: 'Bajada del hero' },
  { label: 'Texto CTA hero', value: 'Solicitar encargo', desc: 'Botón principal del hero' },
  { label: 'Sección "Sobre"', value: 'Cinco décadas tallando el granito de Galicia', desc: 'Título de la sección sobre' },
  { label: 'Sección "Obras"', value: 'Catálogo de obras', desc: 'Título de la sección obras' },
];

export default function AdminContenido() {
  const { heroVariant, setHeroVariant } = useApp();

  return (
    <div className="p-6 space-y-6">
      {/* Hero variant selector */}
      <div>
        <h2 className="font-display text-lg text-forest mb-1">Variante del Hero</h2>
        <p className="text-sm text-muted-foreground mb-4">Selecciona cómo se muestra la portada de la home</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {heroVariants.map(variant => {
            const isActive = heroVariant === variant.id;
            const Icon = variantIcons[variant.id];
            return (
              <button
                key={variant.id}
                onClick={() => setHeroVariant(variant.id)}
                className={`text-left p-5 border-2 transition-all ${
                  isActive
                    ? 'border-gold bg-gold/5'
                    : 'border-stone-border bg-background hover:border-gold/30'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 flex items-center justify-center ${
                    isActive ? 'bg-gold/10' : 'bg-stone/40'
                  }`}>
                    <Icon className={`w-5 h-5 ${isActive ? 'text-gold' : 'text-muted-foreground'}`} />
                  </div>
                  {isActive && (
                    <div className="w-5 h-5 bg-gold flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <h3 className={`font-display text-base ${isActive ? 'text-gold' : 'text-forest'}`}>
                  {variant.label}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{variant.description}</p>
                {isActive && (
                  <p className="text-[10px] text-gold uppercase tracking-widest mt-3">● Activo</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Home text fields */}
      <div>
        <h2 className="font-display text-lg text-forest mb-1">Textos de la home</h2>
        <p className="text-sm text-muted-foreground mb-4">Vista previa de los textos editables (prototipo — no funcional)</p>

        <div className="bg-background border border-stone-border divide-y divide-stone-border">
          {homeTexts.map(text => (
            <div key={text.label} className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <div>
                <p className="text-sm font-medium text-forest">{text.label}</p>
                <p className="text-xs text-muted-foreground">{text.desc}</p>
              </div>
              <div className="md:col-span-2">
                <input
                  type="text"
                  defaultValue={text.value}
                  readOnly
                  className="w-full px-3 py-2 text-sm text-forest bg-stone/20 border border-stone-border focus:outline-none cursor-not-allowed"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
