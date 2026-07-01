import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Mail, Inbox, Trash2, Archive } from 'lucide-react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
}

const mockMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Carmen Vázquez',
    email: 'carmen.vazquez@gmail.com',
    subject: 'Consulta sobre cruceiro para jardín',
    body: 'Hola, me gustaría saber si hacen cruceiros de tamaño reducido para jardín particular. Vivo en Pontevedra y me encantaría tener uno. ¿Cuál sería el presupuesto aproximado? Gracias.',
    date: '2024-12-09T14:30:00Z',
    read: false,
  },
  {
    id: 'msg-2',
    name: 'Ayuntamiento de Allariz',
    email: 'cultura@allariz.gal',
    subject: 'Restauración de fuente municipal',
    body: 'Desde el Ayuntamiento de Allariz nos ponemos en contacto para solicitar presupuesto de restauración de la fuente de la Plaza Mayor. La pieza es de granito del siglo XVIII y necesita urgente intervención.',
    date: '2024-12-08T10:15:00Z',
    read: false,
  },
  {
    id: 'msg-3',
    name: 'Roberto Méndez',
    email: 'roberto.mendez@arquitectura.es',
    subject: 'Colaboración en proyecto de vivienda',
    body: 'Soy arquitecto y estoy diseñando una vivienda en Baiona que incluirá elementos de cantería. Me gustaría concertar una reunión para valorar la colaboración con vuestro taller.',
    date: '2024-12-05T16:45:00Z',
    read: true,
  },
  {
    id: 'msg-4',
    name: 'Laura Castro',
    email: 'laura.castro@hotmail.com',
    subject: 'Lápida familiar — consulta urgente',
    body: 'Necesito presupuesto para lápida en granito negro. Es para mi madre, fallecida recientemente. El cementerio da plazo hasta finales de mes. ¿Podrían atenderme con urgencia?',
    date: '2024-12-03T09:20:00Z',
    read: true,
  },
  {
    id: 'msg-5',
    name: 'Estudio Paisajismo Verde',
    email: 'info@paisajismoverde.com',
    subject: 'Decoración de jardines — proyecto hotel',
    body: 'Estamos diseñando los jardines de un hotel rural en Ourense y nos gustaría incluir elementos decorativos en granito: fuentes, maceteros, bancos. ¿Tienen catálogo disponible?',
    date: '2024-11-28T11:00:00Z',
    read: true,
  },
];

export default function AdminMensajes() {
  const [messages, setMessages] = useState(mockMessages);
  const [selectedId, setSelectedId] = useState<string | null>(mockMessages[0]?.id ?? null);
  const [replyText, setReplyText] = useState('');

  const selected = messages.find(m => m.id === selectedId) ?? null;
  const unreadCount = messages.filter(m => !m.read).length;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const handleSendReply = () => {
    if (!selected || !replyText.trim()) return;
    setReplyText('');
  };

  const handleArchive = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    if (selectedId === id) {
      setSelectedId(messages.find(m => m.id !== id)?.id ?? null);
    }
  };

  return (
    <div className="flex h-full">
      {/* LEFT: List */}
      <div className="w-2/5 border-r border-stone-border bg-background flex flex-col">
        <div className="p-4 border-b border-stone-border">
          <h2 className="font-display text-lg text-forest">Mensajes</h2>
          <p className="text-xs text-muted-foreground">{unreadCount} sin leer · {messages.length} total</p>
        </div>
        <div className="flex-1 overflow-auto">
          {messages.map(msg => {
            const isSelected = msg.id === selectedId;
            return (
              <button
                key={msg.id}
                onClick={() => handleSelect(msg.id)}
                className={`w-full text-left p-4 border-b border-stone-border transition-colors relative ${
                  isSelected ? 'bg-gold/5 border-l-2 border-l-gold' : 'hover:bg-stone/20'
                }`}
              >
                {!msg.read && <span className="absolute top-4 right-3 w-2 h-2 bg-gold" />}
                <div className="flex items-center justify-between mb-1 pr-4">
                  <p className={`text-sm ${msg.read ? 'text-forest' : 'text-forest font-semibold'}`}>{msg.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(msg.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                  </p>
                </div>
                <p className={`text-xs ${msg.read ? 'text-muted-foreground' : 'text-forest font-medium'} truncate`}>
                  {msg.subject}
                </p>
                <p className="text-xs text-muted-foreground truncate mt-0.5">{msg.body}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Detail */}
      <div className="w-3/5 bg-background flex flex-col overflow-hidden">
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-8">
            <Inbox className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">Selecciona un mensaje para verlo</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-4 border-b border-stone-border shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl text-forest">{selected.subject}</h2>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <span className="font-medium text-forest">{selected.name}</span>
                    <span>·</span>
                    <a href={`mailto:${selected.email}`} className="hover:text-gold flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {selected.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!selected.read && <Badge className="bg-gold/10 text-gold border border-gold/20 text-[10px]">Nuevo</Badge>}
                  <button
                    onClick={() => handleArchive(selected.id)}
                    className="p-1.5 text-muted-foreground hover:text-gold transition-colors"
                    title="Archivar"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleArchive(selected.id)}
                    className="p-1.5 text-muted-foreground hover:text-red-500 transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {new Date(selected.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })} · {new Date(selected.date).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-auto p-4">
              <div className="bg-stone/20 border border-stone-border p-4 text-sm text-forest leading-relaxed whitespace-pre-wrap">
                {selected.body}
              </div>
            </div>

            {/* Reply */}
            <div className="p-4 border-t border-stone-border shrink-0">
              <div className="flex gap-2">
                <Input
                  placeholder={`Responder a ${selected.name}...`}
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
          </>
        )}
      </div>
    </div>
  );
}
