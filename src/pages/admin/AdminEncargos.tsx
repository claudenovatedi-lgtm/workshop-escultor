import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import type { Commission } from '@/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Send, Mail, Phone, User, Ruler, Wallet, FileText, StickyNote, Inbox } from 'lucide-react';

const statusConfig: Record<Commission['status'], { label: string; className: string }> = {
  'nuevo': { label: 'Nuevo', className: 'bg-red-100 text-red-700 border-red-200' },
  'en-proceso': { label: 'En proceso', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  'presupuestado': { label: 'Presupuestado', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  'aceptado': { label: 'Aceptado', className: 'bg-green-100 text-green-700 border-green-200' },
  'en-produccion': { label: 'En producción', className: 'bg-purple-100 text-purple-700 border-purple-200' },
  'entregado': { label: 'Entregado', className: 'bg-gray-100 text-gray-600 border-gray-200' },
  'cancelado': { label: 'Cancelado', className: 'bg-red-50 text-red-400 border-red-100' },
};

const allStatuses: Commission['status'][] = ['nuevo', 'en-proceso', 'presupuestado', 'aceptado', 'en-produccion', 'entregado', 'cancelado'];

export default function AdminEncargos() {
  const { commissions, updateCommissionStatus, addCommissionMessage } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(commissions[0]?.id ?? null);
  const [replyText, setReplyText] = useState('');
  const [internalNotes, setInternalNotes] = useState('');

  const selected = commissions.find(c => c.id === selectedId) ?? null;

  const handleSendReply = () => {
    if (!selected || !replyText.trim()) return;
    addCommissionMessage(selected.id, {
      from: 'admin',
      text: replyText.trim(),
      date: new Date().toISOString(),
    });
    setReplyText('');
  };

  const handleStatusChange = (newStatus: string) => {
    if (!selected) return;
    updateCommissionStatus(selected.id, newStatus as Commission['status']);
  };

  return (
    <div className="flex h-full">
      {/* LEFT: List */}
      <div className="w-3/5 border-r border-stone-border bg-background flex flex-col">
        <div className="p-4 border-b border-stone-border">
          <h2 className="font-display text-lg text-forest">Encargos ({commissions.length})</h2>
        </div>
        <div className="flex-1 overflow-auto">
          {commissions.map(c => {
            const isSelected = c.id === selectedId;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className={`w-full text-left p-4 border-b border-stone-border transition-colors ${
                  isSelected ? 'bg-gold/5 border-l-2 border-l-gold' : 'hover:bg-stone/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-muted-foreground">{c.reference}</span>
                  <Badge variant="outline" className={`text-[10px] py-0 ${statusConfig[c.status].className}`}>
                    {statusConfig[c.status].label}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-forest">{c.clientName}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-muted-foreground capitalize">{c.type} · {c.audience}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(c.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Detail */}
      <div className="w-2/5 bg-background flex flex-col overflow-hidden">
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8">
            <Inbox className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">Selecciona un encargo para ver el detalle</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-4 border-b border-stone-border shrink-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-muted-foreground">{selected.reference}</span>
                <Badge variant="outline" className={`text-[10px] ${statusConfig[selected.status].className}`}>
                  {statusConfig[selected.status].label}
                </Badge>
              </div>
              <h2 className="font-display text-xl text-forest">{selected.clientName}</h2>

              {/* Status changer */}
              <div className="mt-3">
                <Label className="text-xs text-muted-foreground">Cambiar estado</Label>
                <Select value={selected.status} onValueChange={handleStatusChange}>
                  <SelectTrigger className="mt-1 h-8 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {allStatuses.map(s => (
                      <SelectItem key={s} value={s}>{statusConfig[s].label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {/* Client info */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Cliente</h3>
                <div className="grid grid-cols-1 gap-1.5 text-sm">
                  <div className="flex items-center gap-2 text-forest">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                    {selected.clientName}
                  </div>
                  <div className="flex items-center gap-2 text-forest">
                    <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                    <a href={`mailto:${selected.clientEmail}`} className="hover:text-gold">{selected.clientEmail}</a>
                  </div>
                  <div className="flex items-center gap-2 text-forest">
                    <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                    {selected.clientPhone}
                  </div>
                </div>
              </div>

              {/* Commission details */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Detalles del encargo</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Tipo</p>
                    <p className="text-forest capitalize">{selected.type}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Audiencia</p>
                    <p className="text-forest capitalize">{selected.audience}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Ruler className="w-3 h-3" /> Material</p>
                    <p className="text-forest">{selected.material}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Ruler className="w-3 h-3" /> Dimensiones</p>
                    <p className="text-forest">{selected.dimensions}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Wallet className="w-3 h-3" /> Presupuesto</p>
                    <p className="text-forest">{selected.budget}</p>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selected.notes && (
                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                    <FileText className="w-3 h-3" /> Notas del cliente
                  </h3>
                  <p className="text-sm text-forest bg-stone/30 p-3 border border-stone-border">{selected.notes}</p>
                </div>
              )}

              {/* Messages thread */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground">Mensajes</h3>
                <div className="space-y-2">
                  {selected.messages.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Sin mensajes todavía</p>
                  ) : (
                    selected.messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.from === 'client' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] p-2.5 text-sm ${
                            msg.from === 'client'
                              ? 'bg-gold text-white'
                              : 'bg-forest text-cream'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p className={`text-[10px] mt-1 ${msg.from === 'client' ? 'text-white/60' : 'text-cream/50'}`}>
                            {new Date(msg.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })} · {new Date(msg.date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Reply */}
                <div className="flex gap-2 pt-1">
                  <Input
                    placeholder="Escribir respuesta..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSendReply(); }}
                    className="text-sm"
                  />
                  <Button
                    size="icon"
                    onClick={handleSendReply}
                    disabled={!replyText.trim()}
                    className="bg-gold hover:bg-gold-hover text-white shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Internal notes */}
              <div className="space-y-1">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                  <StickyNote className="w-3 h-3" /> Notas internas
                </h3>
                <Textarea
                  placeholder="Notas internas del equipo..."
                  value={internalNotes || selected.internalNotes || ''}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="text-sm min-h-[80px]"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
