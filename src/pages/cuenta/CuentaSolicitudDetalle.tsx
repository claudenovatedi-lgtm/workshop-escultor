import { useState, useRef, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Send, Check, X, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Commission } from '../../data';
import { categories } from '../../data';
import { cn } from '@/lib/utils';

const statusConfig: Record<Commission['status'], { label: string; bg: string; text: string; border: string }> = {
  'nuevo': { label: 'Nuevo', bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' },
  'en-proceso': { label: 'En proceso', bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  'presupuestado': { label: 'Presupuestado', bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  'aceptado': { label: 'Aceptado', bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  'en-produccion': { label: 'En producción', bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
  'entregado': { label: 'Entregado', bg: 'bg-gray-200', text: 'text-gray-700', border: 'border-gray-300' },
  'cancelado': { label: 'Cancelado', bg: 'bg-gray-200', text: 'text-gray-600', border: 'border-gray-300' },
};

const statusSteps = ['Recibido', 'En proceso', 'Presupuestado', 'Aceptado'];

function statusToStep(status: Commission['status']): number {
  switch (status) {
    case 'nuevo': return 1;
    case 'en-proceso': return 2;
    case 'presupuestado': return 3;
    case 'aceptado':
    case 'en-produccion': return 4;
    case 'entregado': return 5;
    default: return 1;
  }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getThumbnail(type: string): string {
  const cat = categories.find(c => c.name.toLowerCase() === type.toLowerCase() || c.id === type.toLowerCase());
  return cat?.coverImage ?? 'https://images.unsplash.com/photo-1513415564515-763d91423bdd?w=100&q=80';
}

export default function CuentaSolicitudDetalle() {
  const { id } = useParams<{ id: string }>();
  const { currentUser, commissions, addCommissionMessage } = useApp();
  const [messageText, setMessageText] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const commission = commissions.find(c => c.id === id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [commission?.messages.length]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  if (!currentUser) return null;

  if (!commission || commission.clientEmail !== currentUser.email) {
    return (
      <div className="space-y-6">
        <Link to="/cuenta/solicitudes" className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-gold hover:text-gold-hover transition-colors" style={{ letterSpacing: '0.12em' }}>
          <ArrowLeft size={14} />
          Volver
        </Link>
        <div className="bg-white border border-stone-border p-12 text-center">
          <p className="font-display text-2xl text-foreground mb-2">No encontrado</p>
          <p className="font-sans text-sm text-muted-foreground">La solicitud que buscas no existe o no pertenece a tu cuenta.</p>
        </div>
      </div>
    );
  }

  const status = statusConfig[commission.status];
  const currentStep = statusToStep(commission.status);
  const isComplete = commission.status === 'entregado';
  const showBudget = ['presupuestado', 'aceptado', 'en-produccion', 'entregado'].includes(commission.status);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    addCommissionMessage(commission.id, {
      from: 'client',
      text: messageText.trim(),
      date: new Date().toISOString(),
    });
    setMessageText('');
  };

  const handleAcceptBudget = () => {
    setToast('Presupuesto aceptado. El equipo de Carballo se pondrá en contacto contigo.');
  };

  const handleDeclineBudget = () => {
    setToast('Presupuesto rechazado. Si lo deseas, puedes solicitar una nueva propuesta.');
  };

  const summaryItems = [
    { label: 'Tipo de trabajo', value: commission.type, capitalize: true },
    { label: 'Para', value: commission.audience, capitalize: true },
    { label: 'Material', value: commission.material },
    { label: 'Dimensiones', value: commission.dimensions },
    { label: 'Presupuesto', value: commission.budget },
  ];

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 bg-forest text-cream px-5 py-3 shadow-lg max-w-sm">
          <p className="font-sans text-sm">{toast}</p>
        </div>
      )}

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2" aria-label="Navegación">
        <Link to="/cuenta" className="font-sans text-xs uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors" style={{ letterSpacing: '0.12em' }}>
          Mi cuenta
        </Link>
        <span className="text-xs text-muted-foreground">/</span>
        <Link to="/cuenta/solicitudes" className="font-sans text-xs uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors" style={{ letterSpacing: '0.12em' }}>
          Solicitudes
        </Link>
        <span className="text-xs text-muted-foreground">/</span>
        <span className="font-sans text-xs uppercase tracking-widest text-gold" style={{ letterSpacing: '0.12em' }}>
          {commission.reference}
        </span>
      </nav>

      {/* Header with thumbnail */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-stone-border">
          <img
            src={getThumbnail(commission.type)}
            alt={commission.type}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h1 className="font-display text-3xl text-foreground capitalize">{commission.type} para {commission.audience}</h1>
          <p className="font-sans text-xs text-muted-foreground mt-1">{commission.reference} · {formatDate(commission.createdAt)}</p>
        </div>
        <span className={cn('inline-flex items-center px-3 py-1.5 text-sm font-semibold border self-start', status.bg, status.text, status.border)}>
          {status.label}
        </span>
      </div>

      {/* Status stepper — full width, larger */}
      <div className="bg-white border border-stone-border p-6">
        <p className="overline-label mb-6">Estado del encargo</p>
        <div className="flex items-center w-full max-w-2xl mx-auto">
          {statusSteps.map((step, i) => {
            const stepNum = i + 1;
            const isFilled = isComplete || stepNum < currentStep;
            const isCurrent = stepNum === currentStep && !isComplete;
            const isLast = i === statusSteps.length - 1;

            return (
              <div key={step} className={cn('flex items-center', !isLast && 'flex-1')}>
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div
                    className={cn(
                      'w-10 h-10 flex items-center justify-center font-sans text-sm font-semibold border-2 transition-colors',
                      (isFilled || isCurrent) && 'bg-gold border-gold text-white',
                      !isFilled && !isCurrent && 'bg-white border-stone-border text-muted-foreground'
                    )}
                  >
                    {isFilled ? <CheckCircle2 size={18} /> : stepNum}
                  </div>
                  <span
                    className={cn(
                      'font-sans text-xs uppercase tracking-wider whitespace-nowrap',
                      (isFilled || isCurrent) ? 'text-gold font-semibold' : 'text-muted-foreground'
                    )}
                    style={{ letterSpacing: '0.08em' }}
                  >
                    {step}
                  </span>
                </div>
                {!isLast && (
                  <div className={cn('h-0.5 flex-1 mx-3 mb-6', isFilled ? 'bg-gold' : 'bg-stone-border')} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Presupuesto card */}
      {showBudget && (
        <div className="bg-blue-50 border border-blue-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>
                Presupuesto estimado
              </p>
              <p className="font-display text-3xl text-foreground">5.850,00 €</p>
            </div>
          </div>
          <p className="font-sans text-sm text-foreground/70 mb-4">
            Revisa el presupuesto enviado por el taller. Puedes aceptarlo para iniciar la producción o rechazarlo si no se ajusta a tus expectativas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAcceptBudget}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-green-600 text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-green-700 transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              <Check size={16} />
              Aceptar presupuesto
            </button>
            <button
              onClick={handleDeclineBudget}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-foreground border border-stone-border font-sans text-sm font-semibold uppercase tracking-widest hover:bg-stone-50 transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              <X size={16} />
              Rechazar
            </button>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="bg-white border border-stone-border p-6">
        <h2 className="font-display text-xl text-foreground mb-4">Resumen del encargo</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {summaryItems.map(({ label, value, capitalize }) => (
            <div key={label} className="flex flex-col">
              <dt className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>
                {label}
              </dt>
              <dd className={cn('font-sans text-sm text-foreground', capitalize && 'capitalize')}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {commission.notes && (
          <div className="mt-4 pt-4 border-t border-stone-border">
            <dt className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>
              Notas
            </dt>
            <dd className="font-sans text-sm text-foreground/80 leading-relaxed">{commission.notes}</dd>
          </div>
        )}
      </div>

      {/* Messages thread — full width */}
      <div className="bg-white border border-stone-border">
        <div className="px-6 py-4 border-b border-stone-border">
          <h2 className="font-display text-xl text-foreground">Mensajes</h2>
        </div>

        <div className="px-6 py-6 max-h-[500px] overflow-y-auto space-y-4">
          {commission.messages.length === 0 ? (
            <p className="font-sans text-sm text-muted-foreground text-center py-8">
              Aún no hay mensajes. Escribe el primero abajo.
            </p>
          ) : (
            commission.messages.map((msg, i) => (
              <div
                key={i}
                className={cn('flex', msg.from === 'client' ? 'justify-end' : 'justify-start')}
              >
                <div
                  className={cn(
                    'max-w-[75%] px-4 py-3',
                    msg.from === 'client'
                      ? 'bg-gold text-white'
                      : 'bg-forest text-cream'
                  )}
                >
                  <p className="font-sans text-sm leading-relaxed">{msg.text}</p>
                  <p className={cn(
                    'font-sans text-[10px] mt-1.5',
                    msg.from === 'client' ? 'text-white/60' : 'text-cream/50'
                  )}>
                    {msg.from === 'client' ? 'Tú' : 'Taller Carballo'} · {formatTime(msg.date)}
                  </p>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="px-6 py-4 border-t border-stone-border flex items-center gap-3">
          <input
            type="text"
            value={messageText}
            onChange={e => setMessageText(e.target.value)}
            placeholder="Escribe un mensaje…"
            className="flex-1 px-4 py-2.5 border border-stone-border bg-background font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
          />
          <button
            type="submit"
            disabled={!messageText.trim()}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gold text-white font-sans text-sm font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            style={{ letterSpacing: '0.12em' }}
            aria-label="Enviar mensaje"
          >
            <Send size={16} />
            <span className="hidden sm:inline">Enviar</span>
          </button>
        </form>
      </div>
    </div>
  );
}
