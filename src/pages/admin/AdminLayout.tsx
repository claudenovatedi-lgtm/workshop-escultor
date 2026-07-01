import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import type { AppUser } from '@/data';
import { appUsers } from '@/data';
import {
  LayoutDashboard,
  Image,
  Grid,
  ClipboardList,
  Wrench,
  Newspaper,
  BookOpen,
  MessageSquare,
  BarChart3,
  Palette,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  LogOut,
  Moon,
  Sun,
  Mountain,
  Users,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: AppUser['role'][];
}

const navItems: NavItem[] = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['gerente', 'administrador'] },
  { to: '/admin/obras', label: 'Obras', icon: Image, roles: ['administrador', 'gerente', 'empleado'] },
  { to: '/admin/categorias', label: 'Categorías', icon: Grid, roles: ['administrador', 'gerente'] },
  { to: '/admin/encargos', label: 'Encargos', icon: ClipboardList, roles: ['administrador', 'gerente', 'empleado'] },
  { to: '/admin/servicios', label: 'Servicios', icon: Wrench, roles: ['administrador', 'gerente'] },
  { to: '/admin/prensa', label: 'Prensa', icon: Newspaper, roles: ['marketing', 'administrador'] },
  { to: '/admin/blog', label: 'Blog', icon: BookOpen, roles: ['marketing', 'administrador'] },
  { to: '/admin/mensajes', label: 'Mensajes', icon: MessageSquare, roles: ['administrador', 'gerente', 'empleado'] },
  { to: '/admin/analitica', label: 'Estadísticas', icon: BarChart3, roles: ['gerente', 'marketing', 'administrador'] },
  { to: '/admin/contenido', label: 'Contenido', icon: Palette, roles: ['marketing', 'administrador'] },
  { to: '/admin/ajustes', label: 'Ajustes', icon: Settings, roles: ['administrador'] },
];

const pageTitleMap: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/obras': 'Obras',
  '/admin/categorias': 'Categorías',
  '/admin/encargos': 'Encargos',
  '/admin/servicios': 'Servicios',
  '/admin/prensa': 'Prensa',
  '/admin/blog': 'Blog',
  '/admin/mensajes': 'Mensajes',
  '/admin/analitica': 'Estadísticas',
  '/admin/contenido': 'Contenido',
  '/admin/ajustes': 'Ajustes',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout, commissions, darkMode, toggleDarkMode, login } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  if (!currentUser) return null;

  const visibleNav = navItems.filter(item => item.roles.includes(currentUser.role));
  const newCommissionsCount = commissions.filter(c => c.status === 'nuevo').length;
  const pageTitle = pageTitleMap[location.pathname] || 'Admin';

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleRoleSwitch = (email: string, password: string) => {
    login(email, password);
  };

  const isDev = import.meta.env.DEV;

  return (
    <div className="flex h-screen bg-stone/30 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${collapsed ? 'w-14' : 'w-56'} bg-forest flex flex-col transition-all duration-200 shrink-0 border-r border-forest-light`}
      >
        {/* Logo + collapse */}
        <div className="h-16 flex items-center justify-between px-3 border-b border-forest-light shrink-0">
          <Link to="/admin/dashboard" className="flex items-center gap-2 overflow-hidden">
            <Mountain className="w-6 h-6 text-gold shrink-0" />
            {!collapsed && (
              <span className="font-display text-lg text-cream whitespace-nowrap">Carballo</span>
            )}
          </Link>
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              className="text-cream/40 hover:text-gold transition-colors"
              aria-label="Contraer sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2 scrollbar-hide">
          {collapsed && (
            <button
              onClick={() => setCollapsed(false)}
              className="w-full flex items-center justify-center py-2 text-cream/40 hover:text-gold transition-colors"
              aria-label="Expandir sidebar"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
          {visibleNav.map(item => {
            const isActive = location.pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 mx-2 text-sm transition-colors group relative ${
                  isActive
                    ? 'text-gold bg-forest-light'
                    : 'text-cream/60 hover:text-cream hover:bg-forest-light/50'
                }`}
                title={collapsed ? item.label : undefined}
              >
                {isActive && <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold" />}
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Dev role switcher */}
        {isDev && !collapsed && (
          <div className="px-2 pb-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-full flex items-center gap-2 px-2 py-1.5 text-[11px] text-cream/40 hover:text-gold border border-forest-light hover:border-gold/30 transition-colors">
                  <Users className="w-3 h-3" />
                  Cambiar rol (dev)
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-52">
                <DropdownMenuLabel className="text-xs text-muted-foreground">Cambiar a usuario demo</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {appUsers.filter(u => u.role !== 'cliente').map(u => (
                  <DropdownMenuItem
                    key={u.id}
                    onClick={() => handleRoleSwitch(u.email, u.password)}
                    className="flex flex-col items-start gap-0.5 py-1.5"
                  >
                    <span className="text-sm font-medium">{u.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wide">{u.role}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}

        {/* Bottom: user + actions */}
        <div className="border-t border-forest-light p-2 shrink-0">
          <div className={`flex items-center gap-2 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
              <span className="text-gold text-xs font-semibold">
                {currentUser.name.charAt(0)}
              </span>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-cream text-xs font-medium truncate">{currentUser.name}</p>
                <p className="text-cream/40 text-[10px] uppercase tracking-wide truncate">{currentUser.role}</p>
              </div>
            )}
          </div>
          <div className={`flex ${collapsed ? 'flex-col' : 'flex-row'} gap-1 mt-2`}>
            <button
              onClick={toggleDarkMode}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 text-cream/50 hover:text-gold hover:bg-forest-light transition-colors text-xs"
              title="Modo oscuro"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {!collapsed && <span>{darkMode ? 'Claro' : 'Oscuro'}</span>}
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 text-cream/50 hover:text-red-400 hover:bg-forest-light transition-colors text-xs"
              title="Cerrar sesión"
            >
              <LogOut className="w-3.5 h-3.5" />
              {!collapsed && <span>Salir</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-background border-b border-stone-border flex items-center justify-between px-6 shrink-0">
          <h1 className="font-display text-xl text-forest">{pageTitle}</h1>
          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="relative text-forest/60 hover:text-forest transition-colors" aria-label="Notificaciones">
                  <Bell className="w-5 h-5" />
                  {newCommissionsCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-white text-[9px] font-bold flex items-center justify-center">
                      {newCommissionsCount}
                    </span>
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wide">Notificaciones</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {commissions.filter(c => c.status === 'nuevo').length > 0 ? (
                  commissions.filter(c => c.status === 'nuevo').map(c => (
                    <DropdownMenuItem key={c.id} className="flex flex-col items-start gap-0.5 py-2" onClick={() => navigate('/admin/encargos')}>
                      <span className="text-sm font-medium">Nuevo encargo: {c.reference}</span>
                      <span className="text-xs text-muted-foreground">{c.clientName}</span>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="px-2 py-3 text-sm text-muted-foreground text-center">Sin notificaciones</div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-forest flex items-center justify-center">
                <span className="text-cream text-xs font-semibold">
                  {currentUser.name.charAt(0)}
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-forest leading-tight">{currentUser.name}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{currentUser.role}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-stone/30">
          {children}
        </main>
      </div>
    </div>
  );
}
