import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Send, CheckCircle2, Clock, MessageSquare, Package } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Commission } from '../../data';
import { categories } from '../../data';
import { cn } from '@/lib/utils';

const statusConfig: Record<Commission['status'], { label: string; bg: string; text: string }> = {
  'nuevo': { label: 'Nuevo', bg: 'bg-red-100', text: 'text-red-700' },
  'en-proceso': { label: 'En proceso', bg: 'bg-amber-100', text: 'text-amber-700' },
  'presupuestado': { label: 'Presupuestado', bg: 'bg-blue-100', text: 'text-blue-700' },
  'aceptado': { label: 'Aceptado', bg: 'bg-green-100', text: 'text-green-700' },
  'en-produccion': { label: 'En producción', bg: 'bg-purple-100', text: 'text-purple-700' },
  'entregado': { label: 'Entregado', bg: 'bg-gray-200', text: 'text-gray-700' },
  'cancelado': { label: 'Cancelado', bg: 'bg-gray-200', text: 'text-gray-600' },
};

const statusSteps = ['Recibido', 'En proceso', 'Presupuestado', 'Aceptado'];

function statusToStep(status: Commission['status']): number {
  switch (status) {
    case 'nuevo': return 1;
    case 'en-proceso': return 2;
    case 'presupuestado': return 3;
    case 'aceptado':
    case 'en-produccion': return 4;
    case 'entregado': return 5; // all complete
    default: return 1;
  }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function getThumbnail(type: string): string {
  const cat = categories.find(c => c.name.toLowerCase() === type.toLowerCase() || c.id === type.toLowerCase());
  return cat?.coverImage ?? 'https://images.unsplash.com/photo-1513415564515-763d91423bdd?w=100&q=80';
}

function commissionTitle(c: Commission): string {
  return `${c.type} para ${c.audience}`;
}

// ─── Status Stepper ───────────────────────────────────────────────────────────

function StatusStepper({ commission }: { commission: Commission }) {
  const currentStep = statusToStep(commission.status);
  const isComplete = commission.status === 'entregado';

  return (
    <div className="flex items-center w-full">
      {statusSteps.map((step, i) => {
        const stepNum = i + 1;
        const isFilled = isComplete || stepNum < currentStep;
        const isCurrent = stepNum === currentStep && !isComplete;
        const isLast = i === statusSteps.length - 1;

        return (
          <div key={step} className={cn('flex items-center', !isLast && 'flex-1')}>
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className={cn(
                  'w-7 h-7 flex items-center justify-center font-sans text-xs font-semibold border-2 transition-colors',
                  (isFilled || isCurrent) && 'bg-gold border-gold text-white',
                  !isFilled && !isCurrent && 'bg-white border-stone-border text-muted-foreground'
                )}
              >
                {isFilled ? <CheckCircle2 size={14} /> : stepNum}
              </div>
              <span
                className={cn(
                  'font-sans text-[10px] uppercase tracking-wider whitespace-nowrap',
                  (isFilled || isCurrent) ? 'text-gold font-semibold' : 'text-muted-foreground'
                )}
                style={{ letterSpacing: '0.08em' }}
              >
                {step}
              </span>
            </div>
            {!isLast && (
              <div className={cn('h-0.5 flex-1 mx-2 mb-5', isFilled ? 'bg-gold' : 'bg-stone-border')} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Chat Thread ──────────────────────────────────────────────────────────────

function ChatThread({ commission }: { commission: Commission }) {
  const { addCommissionMessage } = useApp();
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [commission.messages.length]);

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

  return (
    <div className="border-t border-stone-border">
      {/* Messages */}
      <div className="px-5 py-4 max-h-[280px] overflow-y-auto space-y-3 bg-cream/10">
        {commission.messages.length === 0 ? (
          <p className="font-sans text-sm text-muted-foreground text-center py-6">
            Aún no hay mensajes en esta solicitud.
          </p>
        ) : (
          commission.messages.map((msg, i) => (
            <div
              key={i}
              className={cn('flex', msg.from === 'client' ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[75%] px-3.5 py-2.5',
                  msg.from === 'client'
                    ? 'bg-gold text-white'
                    : 'bg-forest text-cream'
                )}
              >
                <p className="font-sans text-sm leading-relaxed">{msg.text}</p>
                <p className={cn(
                  'font-sans text-[10px] mt-1',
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

      {/* Send form */}
      <form onSubmit={handleSendMessage} className="px-5 py-3 border-t border-stone-border flex items-center gap-2 bg-white">
        <input
          type="text"
          value={messageText}
          onChange={e => setMessageText(e.target.value)}
          placeholder="Escribe un mensaje…"
          className="flex-1 px-3 py-2 border border-stone-border bg-background font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
        />
        <button
          type="submit"
          disabled={!messageText.trim()}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-gold-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          style={{ letterSpacing: '0.12em' }}
          aria-label="Enviar mensaje"
        >
          <Send size={14} />
          <span className="hidden sm:inline">Enviar</span>
        </button>
      </form>
    </div>
  );
}

// ─── Commission Accordion Row ─────────────────────────────────────────────────

function CommissionAccordion({
  commission,
  isOpen,
  onToggle,
}: {
  commission: Commission;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const status = statusConfig[commission.status];
  const showBudget = ['presupuestado', 'aceptado', 'en-produccion', 'entregado'].includes(commission.status);

  return (
    <div className={cn('border border-stone-border bg-white transition-colors', isOpen && 'border-gold')}>
      {/* Row header (clickable) */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-4 text-left hover:bg-cream/10 transition-colors"
        aria-expanded={isOpen}
      >
        {/* Thumbnail */}
        <div className="w-[50px] h-[50px] flex-shrink-0 overflow-hidden bg-stone-border">
          <img
            src={getThumbnail(commission.type)}
            alt={commission.type}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Title + date */}
        <div className="flex-1 min-w-0">
          <p className="font-display text-lg text-foreground capitalize leading-tight truncate">
            {commissionTitle(commission)}
          </p>
          <p className="font-sans text-xs text-muted-foreground mt-0.5">
            {commission.reference} · {formatDate(commission.createdAt)}
          </p>
        </div>

        {/* Status badge */}
        <span className={cn('hidden sm:inline-flex items-center px-2.5 py-1 text-xs font-semibold flex-shrink-0', status.bg, status.text)}>
          {status.label}
        </span>

        {/* Chevron */}
        <ChevronDown
          size={20}
          className={cn(
            'text-muted-foreground flex-shrink-0 transition-transform duration-200',
            isOpen && 'rotate-180 text-gold'
          )}
        />
      </button>

      {/* Expanded panel */}
      {isOpen && (
        <div className="border-t border-stone-border">
          {/* Status track */}
          <div className="px-5 py-5 border-b border-stone-border">
            <p className="overline-label mb-4">Estado del encargo</p>
            <StatusStepper commission={commission} />
          </div>

          {/* Budget info */}
          {showBudget && (
            <div className="px-5 py-4 border-b border-stone-border bg-blue-50/50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-1" style={{ letterSpacing: '0.12em' }}>
                    Presupuesto estimado
                  </p>
                  <p className="font-display text-2xl text-foreground">5.850,00 €</p>
                </div>
                <Link
                  to={`/cuenta/${commission.id}`}
                  className="font-sans text-xs uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
                  style={{ letterSpacing: '0.12em' }}
                >
                  Ver detalle →
                </Link>
              </div>
            </div>
          )}

          {/* Conversation */}
          <div>
            <div className="px-5 py-3 border-b border-stone-border">
              <p className="overline-label">Conversación</p>
            </div>
            <ChatThread commission={commission} />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CuentaHome() {
  const { currentUser, commissions } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);

  if (!currentUser) return null;

  const myCommissions = commissions
    .filter(c => c.clientEmail === currentUser.email)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const enProcesoStatuses: Commission['status'][] = ['en-proceso', 'presupuestado', 'aceptado', 'en-produccion'];
  const enProceso = myCommissions.filter(c => enProcesoStatuses.includes(c.status)).length;
  const completadas = myCommissions.filter(c => c.status === 'entregado').length;

  const stats = [
    { label: 'Total', value: myCommissions.length, icon: MessageSquare },
    { label: 'En proceso', value: enProceso, icon: Clock },
    { label: 'Completadas', value: completadas, icon: CheckCircle2 },
  ];

  const firstName = currentUser.name.split(' ')[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="overline-label mb-2">Mis encargos</p>
        <h1 className="font-display text-3xl md:text-4xl text-foreground">
          Hola, {firstName}
        </h1>
      </div>

      {/* Compact stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white border border-stone-border p-4 flex items-center gap-3">
            <Icon size={18} className="text-gold flex-shrink-0" />
            <div>
              <p className="font-display text-2xl text-foreground leading-none">{value}</p>
              <p className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground mt-1" style={{ letterSpacing: '0.1em' }}>
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Commission accordion list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="overline-label">Encargos recientes</p>
          {myCommissions.length > 0 && (
            <Link
              to="/cuenta/solicitudes"
              className="font-sans text-xs uppercase tracking-widest text-gold hover:text-gold-hover transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              Ver todas →
            </Link>
          )}
        </div>

        {myCommissions.length === 0 ? (
          <div className="bg-white border border-stone-border p-8 text-center">
            <Package size={32} className="text-muted-foreground mx-auto mb-3" />
            <p className="font-sans text-sm text-muted-foreground">Aún no tienes solicitudes.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {myCommissions.map(commission => (
              <CommissionAccordion
                key={commission.id}
                commission={commission}
                isOpen={openId === commission.id}
                onToggle={() => setOpenId(openId === commission.id ? null : commission.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
