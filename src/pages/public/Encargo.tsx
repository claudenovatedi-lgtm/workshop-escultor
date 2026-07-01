import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Cross,
  Home,
  Droplets,
  Shapes,
  Building2,
  Flower2,
  TreePine,
  Flame,
  Shield,
  Hammer,
  Sparkles,
  HelpCircle,
  Upload,
  Check,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Commission } from '../../data';

const commissionTypes: { label: string; icon: LucideIcon }[] = [
  { label: 'Cruceiro', icon: Cross },
  { label: 'Hórreo', icon: Home },
  { label: 'Fuente', icon: Droplets },
  { label: 'Escultura', icon: Shapes },
  { label: 'Construcción en piedra', icon: Building2 },
  { label: 'Arte fúnebre', icon: Flower2 },
  { label: 'Decoración de jardines', icon: TreePine },
  { label: 'Barbacoa', icon: Flame },
  { label: 'Heráldica', icon: Shield },
  { label: 'Chimenea', icon: Hammer },
  { label: 'Restauración', icon: Sparkles },
  { label: 'No lo sé', icon: HelpCircle },
];

const audiences = [
  'Particular',
  'Ayuntamiento o institución',
  'Arquitecto o constructor',
  'Familia (arte fúnebre)',
  'Otro',
];

const materials = [
  'Granito gallego',
  'Mármol de Carrara',
  'Hierro forjado',
  'Bronce',
  'Madera',
  'Combinación',
  'No sé',
];

const budgets = [
  'Menos de 2.000 €',
  '2.000 – 5.000 €',
  '5.000 – 10.000 €',
  '10.000 – 20.000 €',
  'Más de 20.000 €',
  'Prefiero no indicarlo',
];

const stepLabels = ['Tipo de encargo', 'Para quién es', 'Detalles', 'Tus datos'];

interface FormData {
  type: string;
  audience: string;
  audienceOther: string;
  context: string;
  material: string;
  materialOther: string;
  dimensions: string;
  budget: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
  rgpd: boolean;
}

const initialForm: FormData = {
  type: '',
  audience: '',
  audienceOther: '',
  context: '',
  material: '',
  materialOther: '',
  dimensions: '',
  budget: '',
  notes: '',
  name: '',
  email: '',
  phone: '',
  rgpd: false,
};

export default function Encargo() {
  const { addCommission } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState('');

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    if (step === 1) return form.type !== '';
    if (step === 2) return form.audience !== '' && (form.audience !== 'Otro' || form.audienceOther.trim() !== '');
    if (step === 3) return true;
    if (step === 4) return form.name.trim() !== '' && form.email.trim() !== '' && form.phone.trim() !== '' && form.rgpd;
    return false;
  };

  const handleSubmit = () => {
    const id = 'enc-' + Date.now();
    const ref = 'ENC-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-4);
    const now = new Date().toISOString();

    const newCommission: Commission = {
      id,
      reference: ref,
      clientName: form.name,
      clientEmail: form.email,
      clientPhone: form.phone,
      type: form.type,
      audience: form.audience === 'Otro' ? form.audienceOther : form.audience,
      material: form.material === 'Otro' ? form.materialOther : form.material,
      dimensions: form.dimensions,
      budget: form.budget,
      notes: form.notes + (form.context ? ' · Contexto: ' + form.context : ''),
      status: 'nuevo',
      createdAt: now,
      updatedAt: now,
      messages: [],
    };

    addCommission(newCommission);
    setReference(ref);
    setSubmitted(true);
    toast.success('Encargo enviado correctamente');
  };

  const next = () => {
    if (step < 4) setStep(step + 1);
    else handleSubmit();
  };

  const prev = () => {
    if (step > 1) setStep(step - 1);
  };

  // ─── Confirmation screen ─────────────────────────────────────────
  if (submitted) {
    return (
      <div className="bg-background">
        <div className="max-w-2xl mx-auto px-6 py-24 text-center">
          <div className="flex justify-center mb-8 animate-slide-up">
            <div className="w-20 h-20 border-2 border-gold flex items-center justify-center">
              <CheckCircle2 size={40} className="text-gold" />
            </div>
          </div>
          <p className="overline-label mb-4 animate-slide-up">Encargo recibido</p>
          <h1 className="font-display text-4xl md:text-5xl text-foreground mb-6 animate-slide-up-delay-1">
            ¡Tu encargo ha sido recibido!
          </h1>
          <p className="text-muted-foreground text-lg mb-2 animate-slide-up-delay-2">
            Tu número de referencia es
          </p>
          <p className="font-display text-3xl text-gold mb-8 animate-slide-up-delay-2">
            {reference}
          </p>
          <div className="greca-rule mx-auto" style={{ width: '3rem' }} />
          <p className="text-muted-foreground text-sm animate-slide-up-delay-3 mb-10">
            Respuesta en 24–72 h · Sin compromiso
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-3">
            <Link
              to="/"
              className="px-8 py-3.5 border border-forest text-forest font-sans text-xs font-semibold uppercase tracking-widest hover:bg-forest hover:text-cream transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              Volver al inicio
            </Link>
            <Link
              to="/obras"
              className="px-8 py-3.5 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              Ver las obras
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayAudience = form.audience === 'Otro' ? form.audienceOther : form.audience;
  const displayMaterial = form.material === 'Otro' ? form.materialOther : form.material;

  return (
    <div className="bg-background">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <p className="overline-label mb-3">Encargo a medida</p>
        <h1 className="font-display text-4xl md:text-5xl text-foreground max-w-2xl">
          Cuéntanos qué tienes en mente
        </h1>
        <div className="greca-rule mt-6" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ─── Wizard (left, 2/3) ──────────────────────────────────── */}
        <div className="lg:col-span-2">
          {/* Progress bar */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              {stepLabels.map((label, i) => {
                const stepNum = i + 1;
                const isActive = stepNum === step;
                const isDone = stepNum < step;
                return (
                  <div key={label} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center">
                      <div
                        className={
                          'w-9 h-9 border flex items-center justify-center font-sans text-sm font-semibold transition-colors ' +
                          (isActive
                            ? 'bg-gold border-gold text-white'
                            : isDone
                            ? 'bg-forest border-forest text-cream'
                            : 'bg-background border-stone-border text-muted-foreground')
                        }
                      >
                        {isDone ? <Check size={16} /> : stepNum}
                      </div>
                      <span
                        className={
                          'mt-2 font-sans text-[10px] uppercase tracking-wider hidden sm:block ' +
                          (isActive ? 'text-foreground font-semibold' : 'text-muted-foreground')
                        }
                        style={{ letterSpacing: '0.1em' }}
                      >
                        {label}
                      </span>
                    </div>
                    {stepNum < stepLabels.length && (
                      <div
                        className={
                          'flex-1 h-px mx-2 sm:mx-3 mb-6 ' +
                          (stepNum < step ? 'bg-gold' : 'bg-stone-border')
                        }
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step content */}
          <div className="min-h-[400px]">
            {/* ─── Step 1: Type ─── */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h2 className="font-display text-2xl text-foreground mb-2">¿Qué quieres encargar?</h2>
                <p className="text-muted-foreground text-sm mb-8">Selecciona el tipo de obra que tienes en mente.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {commissionTypes.map(({ label, icon: Icon }) => {
                    const selected = form.type === label;
                    return (
                      <button
                        key={label}
                        onClick={() => update('type', label)}
                        className={
                          'flex flex-col items-center justify-center gap-3 p-5 border transition-all ' +
                          (selected
                            ? 'border-gold bg-gold/5'
                            : 'border-stone-border hover:border-gold/50 hover:bg-stone/30')
                        }
                      >
                        <Icon
                          size={28}
                          className={selected ? 'text-gold' : 'text-foreground/60'}
                          strokeWidth={1.5}
                        />
                        <span
                          className={
                            'font-sans text-xs text-center leading-tight ' +
                            (selected ? 'text-gold font-semibold' : 'text-foreground/80')
                          }
                        >
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ─── Step 2: Audience ─── */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h2 className="font-display text-2xl text-foreground mb-2">¿Para quién es?</h2>
                <p className="text-muted-foreground text-sm mb-8">Cuéntanos para quién es el encargo.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {audiences.map(audience => {
                    const selected = form.audience === audience;
                    return (
                      <button
                        key={audience}
                        onClick={() => update('audience', audience)}
                        className={
                          'flex items-center gap-3 p-4 border text-left transition-all ' +
                          (selected
                            ? 'border-gold bg-gold/5'
                            : 'border-stone-border hover:border-gold/50 hover:bg-stone/30')
                        }
                      >
                        <div
                          className={
                            'w-5 h-5 border flex items-center justify-center flex-shrink-0 ' +
                            (selected ? 'bg-gold border-gold' : 'border-stone-border')
                          }
                        >
                          {selected && <Check size={12} className="text-white" />}
                        </div>
                        <span
                          className={
                            'font-sans text-sm ' +
                            (selected ? 'text-gold font-semibold' : 'text-foreground/80')
                          }
                        >
                          {audience}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {form.audience === 'Otro' && (
                  <div className="mb-8 animate-fade-in">
                    <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                      Especifica
                    </label>
                    <input
                      type="text"
                      value={form.audienceOther}
                      onChange={e => update('audienceOther', e.target.value)}
                      placeholder="Cuéntanos para quién es"
                      className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Cuéntanos el contexto
                  </label>
                  <textarea
                    value={form.context}
                    onChange={e => update('context', e.target.value)}
                    rows={4}
                    placeholder="¿Dónde se instalará? ¿Qué ocasión o motivo inspira el encargo?"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none resize-none"
                  />
                </div>
              </div>
            )}

            {/* ─── Step 3: Details ─── */}
            {step === 3 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="font-display text-2xl text-foreground mb-2">Detalles</h2>
                <p className="text-muted-foreground text-sm mb-6">Cuanta más información, mejor podremos asesorarte.</p>

                {/* Material */}
                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Material deseado
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {materials.map(mat => {
                      const selected = form.material === mat;
                      return (
                        <button
                          key={mat}
                          onClick={() => update('material', mat)}
                          className={
                            'px-4 py-2 border font-sans text-xs transition-all ' +
                            (selected
                              ? 'border-gold bg-gold text-white'
                              : 'border-stone-border text-foreground/70 hover:border-gold/50')
                          }
                        >
                          {mat}
                        </button>
                      );
                    })}
                  </div>
                  {form.material === 'No sé' && (
                    <p className="text-xs text-muted-foreground italic">
                      No te preocupes, te asesoraremos encantados.
                    </p>
                  )}
                </div>

                {/* Dimensions */}
                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Dimensiones aproximadas <span className="text-muted-foreground normal-case font-normal">(opcional)</span>
                  </label>
                  <input
                    type="text"
                    value={form.dimensions}
                    onChange={e => update('dimensions', e.target.value)}
                    placeholder="Ej: 2 m de altura · 1 m de anchura"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Rango de presupuesto
                  </label>
                  <select
                    value={form.budget}
                    onChange={e => update('budget', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                  >
                    <option value="">Selecciona un rango…</option>
                    {budgets.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                {/* Upload placeholder */}
                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Fotos de referencia <span className="text-muted-foreground normal-case font-normal">(opcional)</span>
                  </label>
                  <div className="border border-dashed border-stone-border p-8 text-center hover:border-gold/50 transition-colors cursor-pointer">
                    <Upload size={24} className="text-muted-foreground mx-auto mb-2" strokeWidth={1.5} />
                    <p className="font-sans text-xs text-muted-foreground">
                      Arrastra fotos aquí o haz clic para subir
                    </p>
                    <p className="font-sans text-[10px] text-muted-foreground/60 mt-1">
                      JPG, PNG · Máx 10 MB
                    </p>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Notas adicionales
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={e => update('notes', e.target.value)}
                    rows={4}
                    placeholder="Cualquier detalle que quieras añadir: estilo, acabado, plazos, inspiración…"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none resize-none"
                  />
                </div>
              </div>
            )}

            {/* ─── Step 4: Contact ─── */}
            {step === 4 && (
              <div className="animate-fade-in space-y-6">
                <h2 className="font-display text-2xl text-foreground mb-2">Tus datos</h2>
                <p className="text-muted-foreground text-sm mb-6">Para que podamos contactarte y enviarte el presupuesto.</p>

                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Nombre <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => update('name', e.target.value)}
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Email <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => update('email', e.target.value)}
                    placeholder="tu@email.com"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                    Teléfono <span className="text-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                    placeholder="600 000 000"
                    className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.rgpd}
                    onChange={e => update('rgpd', e.target.checked)}
                    className="mt-1 w-4 h-4 accent-gold"
                  />
                  <span className="font-sans text-xs text-muted-foreground leading-relaxed">
                    He leído y acepto la política de privacidad y el tratamiento de mis datos para gestionar esta solicitud de encargo.
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-stone-border">
            <button
              onClick={prev}
              disabled={step === 1}
              className={
                'flex items-center gap-2 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-widest transition-colors ' +
                (step === 1
                  ? 'text-muted-foreground/40 cursor-not-allowed'
                  : 'text-foreground hover:text-gold')
              }
              style={{ letterSpacing: '0.12em' }}
            >
              <ArrowLeft size={14} />
              Anterior
            </button>

            <button
              onClick={next}
              disabled={!canProceed()}
              className={
                'flex items-center gap-2 px-8 py-3 font-sans text-xs font-semibold uppercase tracking-widest transition-colors ' +
                (canProceed()
                  ? 'bg-gold text-white hover:bg-gold-hover'
                  : 'bg-stone-border text-muted-foreground cursor-not-allowed')
              }
              style={{ letterSpacing: '0.12em' }}
            >
              {step === 4 ? 'Enviar encargo' : 'Siguiente'}
              {step === 4 ? <Check size={14} /> : <ArrowRight size={14} />}
            </button>
          </div>
        </div>

        {/* ─── Summary panel (right, 1/3) ──────────────────────────── */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 bg-forest text-cream p-8">
            <p className="text-gold text-xs font-sans font-semibold uppercase tracking-widest mb-4" style={{ letterSpacing: '0.18em' }}>
              Resumen del encargo
            </p>
            <h3 className="font-display text-2xl text-cream mb-6">Tu solicitud</h3>

            <div className="space-y-4 text-sm">
              <SummaryRow label="Tipo" value={form.type} />
              <SummaryRow label="Para" value={displayAudience} />
              <SummaryRow label="Material" value={displayMaterial} />
              <SummaryRow label="Dimensiones" value={form.dimensions} />
              <SummaryRow label="Presupuesto" value={form.budget} />
              <SummaryRow label="Notas" value={form.notes || form.context} />
            </div>

            <div className="h-px bg-gold/40 my-6" />

            <div className="space-y-2">
              <p className="font-sans text-xs text-cream/60 leading-relaxed">
                Respuesta en 24–72 h
              </p>
              <p className="font-sans text-xs text-cream/60 leading-relaxed">
                Sin compromiso
              </p>
              <p className="font-sans text-xs text-cream/60 leading-relaxed">
                Obra única por encargo
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-cream/10">
              <p className="font-display text-lg text-cream/80 italic leading-snug">
                «Cada piedra cuenta una historia. La tuya empieza aquí.»
              </p>
              <p className="font-sans text-[10px] text-gold uppercase tracking-widest mt-3" style={{ letterSpacing: '0.15em' }}>
                — Nicanor Carballo
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-sans text-[10px] uppercase tracking-wider text-gold/70 mb-0.5" style={{ letterSpacing: '0.12em' }}>
        {label}
      </span>
      <span className={'font-sans text-sm ' + (value ? 'text-cream' : 'text-cream/30 italic')}>
        {value || '—'}
      </span>
    </div>
  );
}
