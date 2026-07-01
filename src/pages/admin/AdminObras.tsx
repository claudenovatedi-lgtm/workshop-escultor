import { useState, useMemo } from 'react';
import { works, categories } from '@/data';
import type { Work } from '@/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Search, Eye, Pencil, Image as ImageIcon } from 'lucide-react';

const statusConfig: Record<Work['status'], { label: string; className: string }> = {
  disponible: { label: 'Disponible', className: 'bg-green-100 text-green-700 border-green-200' },
  reproducible: { label: 'Reproducible', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  encargo: { label: 'Encargo', className: 'bg-blue-100 text-blue-700 border-blue-200' },
};

export default function AdminObras() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = useMemo(() => {
    return works.filter(w => {
      const matchesSearch = w.title.toLowerCase().includes(search.toLowerCase()) ||
        w.material.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || w.categoryId === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [search, categoryFilter]);

  const categoryName = (id: string) => categories.find(c => c.id === id)?.name ?? id;

  return (
    <div className="p-6 space-y-4">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="flex flex-1 gap-2">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar obra..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {categories.map(c => (
                <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gold hover:bg-gold-hover text-white">
              <Plus className="w-4 h-4" /> Nueva obra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-xl">Nueva obra</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="title">Título</Label>
                <Input id="title" placeholder="Nombre de la obra" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoría</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(c => (
                      <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Año</Label>
                <Input id="year" type="number" placeholder="2024" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="material">Material</Label>
                <Input id="material" placeholder="Granito gris" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dimensions">Dimensiones</Label>
                <Input id="dimensions" placeholder="3 m de altura" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Estado</Label>
                <Select>
                  <SelectTrigger id="status">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="disponible">Disponible</SelectItem>
                    <SelectItem value="reproducible">Reproducible</SelectItem>
                    <SelectItem value="encargo">Encargo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Ubicación</Label>
                <Input id="location" placeholder="Ourense" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea id="description" placeholder="Descripción de la obra..." />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Imágenes</Label>
                <div className="border border-dashed border-stone-border p-8 text-center text-sm text-muted-foreground cursor-pointer hover:bg-stone/20 transition-colors">
                  <ImageIcon className="w-6 h-6 mx-auto mb-2 opacity-40" />
                  Arrastrar imágenes o hacer clic para subir
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
              <Button className="bg-gold hover:bg-gold-hover text-white" onClick={() => setDialogOpen(false)}>
                Crear obra
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="bg-background border border-stone-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-stone/30">
              <TableHead className="w-16">Imagen</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Material</TableHead>
              <TableHead className="w-20">Año</TableHead>
              <TableHead className="w-28">Estado</TableHead>
              <TableHead className="w-24 text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(work => (
              <TableRow key={work.id} className="hover:bg-stone/20">
                <TableCell>
                  <div className="w-10 h-10 bg-stone overflow-hidden">
                    <img
                      src={work.images[0]}
                      alt={work.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-medium text-forest">{work.title}</TableCell>
                <TableCell className="text-muted-foreground">{categoryName(work.categoryId)}</TableCell>
                <TableCell className="text-muted-foreground">{work.material}</TableCell>
                <TableCell className="text-muted-foreground">{work.year}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={`text-[10px] ${statusConfig[work.status].className}`}>
                    {statusConfig[work.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-1">
                    <button
                      className="p-1.5 text-muted-foreground hover:text-gold transition-colors"
                      title="Ver"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1.5 text-muted-foreground hover:text-gold transition-colors"
                      title="Editar"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">
            No se encontraron obras con los filtros aplicados.
          </div>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{filtered.length} de {works.length} obras</p>
    </div>
  );
}
