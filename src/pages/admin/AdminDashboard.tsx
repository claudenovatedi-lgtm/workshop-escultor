import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { works } from '@/data';
import type { Commission } from '@/data';
import { Badge } from '@/components/ui/badge';
import {
  ClipboardList,
  Mail,
  Image,
  Eye,
  Plus,
  Newspaper,
  BookOpen,
  Palette,
  ArrowRight,
} from 'lucide-react';

const statusColors: Record<Commission['status'], string> = {
  'nuevo': 'bg-red-100 text-red-700 border-red-200',
  'en-proceso': 'bg-amber-100 text-amber-700 border-amber-200',
  'presupuestado': 'bg-blue-100 text-blue-700 border-blue-200',
  'aceptado': 'bg-green-100 text-green-700 border-green-200',
  'en-produccion': 'bg-purple-100 text-purple-700 border-purple-200',
  'entregado': 'bg-gray-100 text-gray-600 border-gray-200',
  'cancelado': 'bg-red-50 text-red-400 border-red-100',
};

const statusLabels: Record<Commission['status'], string> = {
  'nuevo': 'Nuevo',
  'en-proceso': 'En proceso',
  'presupuestado': 'Presupuestado',
  'aceptado': 'Aceptado',
  'en-produccion': 'En producción',
  'entregado': 'Entregado',
  'cancelado': 'Cancelado',
};

export default function AdminDashboard() {
  const { commissions } = useApp();

  const newCommissions = commissions.filter(c => c.status === 'nuevo').length;
  const recentCommissions = [...commissions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const kpis = [
    { label: 'Encargos nuevos', value: newCommissions, icon: ClipboardList, accent: 'text-gold', bg: 'bg-gold/10', border: 'border-gold/20' },
    { label: 'Mensajes sin leer', value: 3, icon: Mail, accent: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { label: 'Obras publicadas', value: works.length, icon: Image, accent: 'text-forest', bg: 'bg-forest/5', border: 'border-forest/10' },
    { label: 'Visitas este mes', value: '1.247', icon: Eye, accent: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  ];

  const quickActions = [
    { to: '/admin/obras', label: 'Gestionar obras', icon: Image, desc: 'Añadir o editar obras del catálogo' },
    { to: '/admin/encargos', label: 'Ver encargos', icon: ClipboardList, desc: 'Revisar solicitudes de clientes' },
    { to: '/admin/blog', label: 'Gestionar blog', icon: BookOpen, desc: 'Artículos publicados y cola AI' },
    { to: '/admin/prensa', label: 'Añadir prensa', icon: Newspaper, desc: 'Nuevas apariciones en medios' },
    { to: '/admin/contenido', label: 'Editar contenido', icon: Palette, desc: 'Hero y textos de la home' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className={`bg-background border ${kpi.border} p-5`}>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${kpi.bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${kpi.accent}`} />
                </div>
              </div>
              <p className="font-display text-3xl text-forest">{kpi.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Recent commissions */}
        <div className="lg:col-span-2 bg-background border border-stone-border">
          <div className="flex items-center justify-between p-4 border-b border-stone-border">
            <h2 className="font-display text-lg text-forest">Encargos recientes</h2>
            <Link to="/admin/encargos" className="text-xs text-gold hover:underline flex items-center gap-1">
              Ver todos <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-stone-border">
            {recentCommissions.map(c => (
              <div key={c.id} className="flex items-center justify-between p-4 hover:bg-stone/30 transition-colors">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono text-muted-foreground">{c.reference}</span>
                    <Badge variant="outline" className={`text-[10px] py-0 ${statusColors[c.status]}`}>
                      {statusLabels[c.status]}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-forest truncate">{c.clientName}</p>
                  <p className="text-xs text-muted-foreground truncate">{c.type} · {c.material}</p>
                </div>
                <div className="text-xs text-muted-foreground ml-3 shrink-0">
                  {new Date(c.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick actions */}
        <div className="bg-background border border-stone-border">
          <div className="p-4 border-b border-stone-border">
            <h2 className="font-display text-lg text-forest">Acciones rápidas</h2>
          </div>
          <div className="p-3 space-y-1">
            {quickActions.map(action => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className="flex items-center gap-3 p-3 hover:bg-stone/30 transition-colors group"
                >
                  <div className="w-9 h-9 bg-forest/5 border border-forest/10 flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold/20 transition-colors">
                    <Icon className="w-4 h-4 text-forest group-hover:text-gold transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-forest">{action.label}</p>
                    <p className="text-xs text-muted-foreground truncate">{action.desc}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-gold transition-colors" />
                </Link>
              );
            })}
            <Link
              to="/admin/obras"
              className="flex items-center justify-center gap-2 p-3 mt-2 bg-gold hover:bg-gold-hover text-white text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nueva obra
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
