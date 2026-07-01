import { useState } from 'react';
import { toast } from 'sonner';
import { MapPin, Clock, Phone, MessageCircle, ArrowRight } from 'lucide-react';

const subjects = [
  'Consulta general',
  'Encargo a medida',
  'Restauración de patrimonio',
  'Visita a la exposición',
  'Construcción en piedra',
  'Otro',
];

export default function Contacto() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const update = (field: keyof typeof form, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensaje enviado. Te responderemos lo antes posible.');
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="bg-background">
      {/* ─── Header ───────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <p className="overline-label mb-3">Contacto</p>
        <h1 className="font-display text-4xl md:text-5xl text-foreground max-w-2xl">
          Hablemos
        </h1>
        <div className="greca-rule mt-6" />
        <p className="font-sans text-muted-foreground text-lg max-w-xl mt-4">
          Escríbenos, llámanos o ven a vernos. El taller está siempre abierto a quien
          quiera hablar de piedra.
        </p>
      </div>

      {/* ─── Two columns ──────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT: Form */}
        <div>
          <h2 className="font-display text-2xl text-foreground mb-6">Envíanos un mensaje</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                Nombre
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => update('name', e.target.value)}
                placeholder="Tu nombre"
                className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => update('phone', e.target.value)}
                  placeholder="600 000 000"
                  className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                Asunto
              </label>
              <select
                value={form.subject}
                onChange={e => update('subject', e.target.value)}
                className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none"
              >
                <option value="">Selecciona un asunto…</option>
                {subjects.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-foreground/70 mb-2" style={{ letterSpacing: '0.1em' }}>
                Mensaje
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => update('message', e.target.value)}
                placeholder="Cuéntanos en qué podemos ayudarte…"
                className="w-full px-4 py-3 border border-stone-border bg-background font-sans text-sm focus-gold focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 px-8 py-3.5 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              Enviar mensaje
              <ArrowRight size={14} />
            </button>
          </form>
        </div>

        {/* RIGHT: Info */}
        <div className="space-y-8">
          {/* Taller */}
          <div className="border border-stone-border p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center">
                <MapPin size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h2 className="font-display text-2xl text-foreground">Taller</h2>
            </div>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">
              Ctra. N-525 · Pol. de Barreiros, 33 A<br />
              32911 San Cibrao das Viñas<br />
              Ourense, Galicia
            </p>
            <div className="flex items-start gap-3 mb-4">
              <Clock size={14} className="text-gold mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <div className="font-sans text-xs text-muted-foreground">
                <p><span className="font-semibold text-foreground/70">Invierno:</span> Lun–Vie 9–13 / 15–18</p>
                <p><span className="font-semibold text-foreground/70">Verano (Jul–Ago):</span> Lun–Vie 7–15</p>
              </div>
            </div>
            <a
              href="https://wa.me/34627558710"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-cream font-sans text-xs font-semibold uppercase tracking-widest hover:bg-forest/mid transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </div>

          {/* Exposición */}
          <div className="border border-stone-border p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center">
                <MapPin size={18} className="text-gold" strokeWidth={1.5} />
              </div>
              <h2 className="font-display text-2xl text-foreground">Exposición</h2>
            </div>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-3">
              Ctra. N-525 · Pol. de Barreiros, 33 A<br />
              San Cibrao das Viñas, Ourense
            </p>
            <p className="font-sans text-xs text-gold font-semibold uppercase tracking-wider" style={{ letterSpacing: '0.1em' }}>
              Visita con cita previa
            </p>
          </div>

          {/* Map placeholder */}
          <div className="bg-forest p-8 text-center">
            <MapPin size={32} className="text-gold mx-auto mb-3" strokeWidth={1.5} />
            <p className="font-sans text-xs text-cream/60 mb-4">
              Pol. de Barreiros, 33 A · San Cibrao das Viñas
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Poligono+de+Barreiros+33+San+Cibrao+das+Vinas+Ourense"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-light transition-colors gold-link"
              style={{ letterSpacing: '0.12em' }}
            >
              Ver en Google Maps
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4">
            <Phone size={18} className="text-gold" strokeWidth={1.5} />
            <div>
              <a href="tel:627558710" className="block font-sans text-sm text-foreground hover:text-gold transition-colors">
                627 558 710
              </a>
              <a href="tel:988254120" className="block font-sans text-sm text-foreground hover:text-gold transition-colors">
                988 254 120
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
