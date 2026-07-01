import { useState } from 'react';
import { blogPosts } from '@/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Pencil, Trash2, Sparkles, Clock, Plus } from 'lucide-react';

interface QueuedPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  generatedAt: string;
  source: string;
}

const mockQueue: QueuedPost[] = [
  {
    id: 'ai-1',
    title: 'El arte del cruceiro gallego: simbolismo y tradición',
    excerpt: 'Un recorrido por la historia y significado de los cruceiros en la cultura gallega, desde la Edad Media hasta hoy.',
    category: 'Patrimonio',
    generatedAt: '2024-12-08T10:00:00Z',
    source: 'ChatGPT',
  },
  {
    id: 'ai-2',
    title: 'Cómo elegir el granito adecuado para tu proyecto',
    excerpt: 'Guía práctica sobre los tipos de granito gallego: gris, rosado y azul. Cuál elegir según uso y presupuesto.',
    category: 'Materiales',
    generatedAt: '2024-12-07T15:00:00Z',
    source: 'Claude',
  },
  {
    id: 'ai-3',
    title: 'Restauración de hórreos: preservando el patrimonio',
    excerpt: 'El proceso de restauración de hórreos tradicionales en granito. Casos reales del taller Carballo.',
    category: 'Cantería',
    generatedAt: '2024-12-06T09:00:00Z',
    source: 'Gemini',
  },
];

export default function AdminBlog() {
  const [queue, setQueue] = useState(mockQueue);

  const handleApprove = (id: string) => {
    setQueue(prev => prev.filter(p => p.id !== id));
  };
  const handleDiscard = (id: string) => {
    setQueue(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Published posts */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="font-display text-lg text-forest">Artículos publicados</h2>
            <p className="text-xs text-muted-foreground">{blogPosts.length} artículos en vivo</p>
          </div>
          <Button className="bg-gold hover:bg-gold-hover text-white">
            <Plus className="w-4 h-4" /> Nuevo artículo
          </Button>
        </div>

        <div className="bg-background border border-stone-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-stone/30">
                <TableHead className="w-16">Imagen</TableHead>
                <TableHead>Título</TableHead>
                <TableHead className="w-28">Categoría</TableHead>
                <TableHead className="w-24">Autor</TableHead>
                <TableHead className="w-20">Fecha</TableHead>
                <TableHead className="w-24 text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blogPosts.map(post => (
                <TableRow key={post.id} className="hover:bg-stone/20">
                  <TableCell>
                    <div className="w-10 h-10 bg-stone overflow-hidden">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-forest text-sm">{post.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-[10px] bg-stone/50">{post.category}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{post.author}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {new Date(post.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 text-muted-foreground hover:text-gold transition-colors" title="Editar">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-muted-foreground hover:text-red-500 transition-colors" title="Eliminar">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* AI Queue */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-gold" />
          <h2 className="font-display text-lg text-forest">Cola de blog automático</h2>
          <Badge className="bg-gold/10 text-gold border border-gold/20 text-[10px]">{queue.length} pendientes</Badge>
        </div>

        <div className="space-y-3">
          {queue.length === 0 ? (
            <div className="bg-background border border-stone-border p-8 text-center text-sm text-muted-foreground">
              No hay artículos en cola. Los nuevos borradores generados por IA aparecerán aquí.
            </div>
          ) : (
            queue.map(post => (
              <div key={post.id} className="bg-background border border-stone-border p-4 flex items-start gap-4">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-forest">{post.title}</h3>
                    <Badge variant="outline" className="text-[10px] bg-stone/50">{post.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(post.generatedAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span>Generado por {post.source}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    size="sm"
                    onClick={() => handleApprove(post.id)}
                    className="bg-green-600 hover:bg-green-700 text-white h-7 text-xs"
                  >
                    <Check className="w-3 h-3" /> Aprobar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs"
                  >
                    <Pencil className="w-3 h-3" /> Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDiscard(post.id)}
                    className="h-7 text-xs text-muted-foreground hover:text-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
