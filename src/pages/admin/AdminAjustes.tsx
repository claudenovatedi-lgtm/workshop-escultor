import { appUsers } from '@/data';
import type { AppUser } from '@/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Plus, Lock, FileText, Building2, Users, ShieldCheck } from 'lucide-react';

const roleColors: Record<AppUser['role'], string> = {
  administrador: 'bg-gold/10 text-gold border-gold/20',
  gerente: 'bg-blue-100 text-blue-700 border-blue-200',
  marketing: 'bg-purple-100 text-purple-700 border-purple-200',
  empleado: 'bg-green-100 text-green-700 border-green-200',
  cliente: 'bg-gray-100 text-gray-600 border-gray-200',
};

export default function AdminAjustes() {
  return (
    <div className="p-6">
      <Tabs defaultValue="empresa">
        <TabsList className="bg-stone/40">
          <TabsTrigger value="empresa" className="gap-1.5">
            <Building2 className="w-3.5 h-3.5" /> Empresa
          </TabsTrigger>
          <TabsTrigger value="usuarios" className="gap-1.5">
            <Users className="w-3.5 h-3.5" /> Usuarios
          </TabsTrigger>
          <TabsTrigger value="legal" className="gap-1.5">
            <FileText className="w-3.5 h-3.5" /> Legal
          </TabsTrigger>
          <TabsTrigger value="seguridad" className="gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Seguridad
          </TabsTrigger>
        </TabsList>

        {/* Empresa */}
        <TabsContent value="empresa" className="mt-4">
          <div className="bg-background border border-stone-border p-6 max-w-2xl">
            <h3 className="font-display text-lg text-forest mb-4">Datos de la empresa</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Nombre</Label>
                <Input defaultValue="Taller Escultor Carballo S.L." readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>CIF</Label>
                <Input defaultValue="B-32456789" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Dirección</Label>
                <Input defaultValue="Rúa do Cantero 12, San Cibrao das Viñas, 32970 Ourense" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>Teléfono</Label>
                <Input defaultValue="+34 988 340 122" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="info@escultorcarballo.com" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">Los datos de empresa son de solo lectura en este prototipo.</p>
          </div>
        </TabsContent>

        {/* Usuarios */}
        <TabsContent value="usuarios" className="mt-4">
          <div className="bg-background border border-stone-border">
            <div className="flex items-center justify-between p-4 border-b border-stone-border">
              <h3 className="font-display text-lg text-forest">Usuarios del sistema</h3>
              <Button className="bg-gold hover:bg-gold-hover text-white">
                <Plus className="w-4 h-4" /> Añadir usuario
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow className="bg-stone/30">
                  <TableHead>Nombre</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="w-28">Rol</TableHead>
                  <TableHead className="w-32">Registro</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appUsers.map(user => (
                  <TableRow key={user.id} className="hover:bg-stone/20">
                    <TableCell className="font-medium text-forest">{user.name}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] capitalize ${roleColors[user.role]}`}>
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {new Date(user.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        {/* Legal */}
        <TabsContent value="legal" className="mt-4">
          <div className="bg-background border border-stone-border p-6 max-w-2xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-stone/40 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-forest mb-1">Páginas legales</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Genera automáticamente las páginas legales requeridas: Aviso legal, Política de privacidad,
                  Política de cookies y Términos y condiciones.
                </p>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span tabIndex={0}>
                        <Button disabled className="bg-stone/40 text-muted-foreground cursor-not-allowed pointer-events-none">
                          <Lock className="w-4 h-4" /> Generar páginas legales
                        </Button>
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Próximamente</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Seguridad */}
        <TabsContent value="seguridad" className="mt-4">
          <div className="bg-background border border-stone-border p-6 max-w-md">
            <h3 className="font-display text-lg text-forest mb-4">Cambiar contraseña</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Contraseña actual</Label>
                <Input type="password" placeholder="••••••••" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>Nueva contraseña</Label>
                <Input type="password" placeholder="••••••••" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <div className="space-y-2">
                <Label>Confirmar contraseña</Label>
                <Input type="password" placeholder="••••••••" readOnly className="bg-stone/20 cursor-not-allowed" />
              </div>
              <Button disabled className="bg-stone/40 text-muted-foreground cursor-not-allowed w-full">
                Actualizar contraseña
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4 italic">Formulario de solo lectura en este prototipo.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
