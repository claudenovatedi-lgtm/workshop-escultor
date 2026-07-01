import { useState } from 'react';
import { pressItems } from '@/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Eye, Pencil, Trash2 } from 'lucide-react';

export default function AdminPrensa() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{pressItems.length} entradas de prensa</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gold hover:bg-gold-hover text-white">
              <Plus className="w-4 h-4" /> Nueva entrada
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">Nueva entrada de prensa</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="outlet">Medio</Label>
                <Input id="outlet" placeholder="La Región — Ourense" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Año</Label>
                <Input id="year" type="number" placeholder="2024" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="headline">Titular</Label>
                <Input id="headline" placeholder="Titular de la noticia" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Resumen</Label>
                <Textarea id="summary" placeholder="Resumen de la noticia..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">URL (opcional)</Label>
                <Input id="url" placeholder="https://..." />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
              <Button className="bg-gold hover:bg-gold-hover text-white" onClick={() => setDialogOpen(false)}>
                Crear entrada
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-background border border-stone-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone/30">
              <TableHead className="w-40">Medio</TableHead>
              <TableHead className="w-16">Año</TableHead>
              <TableHead>Titular</TableHead>
              <TableHead className="w-24 text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pressItems.map(item => (
              <TableRow key={item.id} className="hover:bg-stone/20">
                <TableCell className="font-medium text-forest text-sm">{item.outlet}</TableCell>
                <TableCell className="text-muted-foreground">{item.year}</TableCell>
                <TableCell className="text-forest text-sm">{item.headline}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    {item.url && (
                      <button className="p-1.5 text-muted-foreground hover:text-gold transition-colors" title="Ver">
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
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
  );
}
