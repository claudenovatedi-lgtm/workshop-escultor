import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppProvider, useApp } from './context/AppContext';

// Layout
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

// Public pages (lazy loaded individually for clarity — small app so no issue)
import Home from './pages/public/Home';
import Obras from './pages/public/Obras';
import ObraCategoria from './pages/public/ObraCategoria';
import ObraDetalle from './pages/public/ObraDetalle';
import Encargo from './pages/public/Encargo';
import SobreNicanor from './pages/public/SobreNicanor';
import Servicios from './pages/public/Servicios';
import Exposicion from './pages/public/Exposicion';
import Prensa from './pages/public/Prensa';
import Contacto from './pages/public/Contacto';
import Blog from './pages/public/Blog';
import BlogPost from './pages/public/BlogPost';
import Legal from './pages/public/Legal';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminObras from './pages/admin/AdminObras';
import AdminCategorias from './pages/admin/AdminCategorias';
import AdminEncargos from './pages/admin/AdminEncargos';
import AdminServicios from './pages/admin/AdminServicios';
import AdminPrensa from './pages/admin/AdminPrensa';
import AdminBlog from './pages/admin/AdminBlog';
import AdminMensajes from './pages/admin/AdminMensajes';
import AdminAnalitica from './pages/admin/AdminAnalitica';
import AdminContenido from './pages/admin/AdminContenido';
import AdminAjustes from './pages/admin/AdminAjustes';

// Cuenta pages
import CuentaLayout from './pages/cuenta/CuentaLayout';
import CuentaHome from './pages/cuenta/CuentaHome';
import CuentaSolicitudes from './pages/cuenta/CuentaSolicitudes';
import CuentaSolicitudDetalle from './pages/cuenta/CuentaSolicitudDetalle';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function RequireAuth({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/admin" replace />;
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/admin/dashboard" replace />;
  return <>{children}</>;
}

function RequireClientAuth({ children }: { children: React.ReactNode }) {
  const { currentUser } = useApp();
  if (!currentUser || currentUser.role !== 'cliente') return <Navigate to="/admin" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* ── Public ── */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/obras" element={<PublicLayout><Obras /></PublicLayout>} />
      <Route path="/obras/:categoria" element={<PublicLayout><ObraCategoria /></PublicLayout>} />
      <Route path="/obra/:slug" element={<PublicLayout><ObraDetalle /></PublicLayout>} />
      <Route path="/encargo" element={<PublicLayout><Encargo /></PublicLayout>} />
      <Route path="/sobre-nicanor-carballo" element={<PublicLayout><SobreNicanor /></PublicLayout>} />
      <Route path="/servicios" element={<PublicLayout><Servicios /></PublicLayout>} />
      <Route path="/exposicion" element={<PublicLayout><Exposicion /></PublicLayout>} />
      <Route path="/prensa" element={<PublicLayout><Prensa /></PublicLayout>} />
      <Route path="/contacto" element={<PublicLayout><Contacto /></PublicLayout>} />
      <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
      <Route path="/blog/:slug" element={<PublicLayout><BlogPost /></PublicLayout>} />
      <Route path="/aviso-legal" element={<PublicLayout><Legal page="aviso-legal" /></PublicLayout>} />
      <Route path="/privacidad" element={<PublicLayout><Legal page="privacidad" /></PublicLayout>} />
      <Route path="/cookies" element={<PublicLayout><Legal page="cookies" /></PublicLayout>} />

      {/* ── Admin ── */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={
        <RequireAuth><AdminLayout><AdminDashboard /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/obras" element={
        <RequireAuth><AdminLayout><AdminObras /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/categorias" element={
        <RequireAuth><AdminLayout><AdminCategorias /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/encargos" element={
        <RequireAuth><AdminLayout><AdminEncargos /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/servicios" element={
        <RequireAuth><AdminLayout><AdminServicios /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/prensa" element={
        <RequireAuth><AdminLayout><AdminPrensa /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/blog" element={
        <RequireAuth><AdminLayout><AdminBlog /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/mensajes" element={
        <RequireAuth><AdminLayout><AdminMensajes /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/analitica" element={
        <RequireAuth><AdminLayout><AdminAnalitica /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/contenido" element={
        <RequireAuth><AdminLayout><AdminContenido /></AdminLayout></RequireAuth>
      } />
      <Route path="/admin/ajustes" element={
        <RequireAuth roles={['administrador']}><AdminLayout><AdminAjustes /></AdminLayout></RequireAuth>
      } />

      {/* ── Cuenta ── */}
      <Route path="/cuenta" element={
        <RequireClientAuth><CuentaLayout><CuentaHome /></CuentaLayout></RequireClientAuth>
      } />
      <Route path="/cuenta/solicitudes" element={
        <RequireClientAuth><CuentaLayout><CuentaSolicitudes /></CuentaLayout></RequireClientAuth>
      } />
      <Route path="/cuenta/:id" element={
        <RequireClientAuth><CuentaLayout><CuentaSolicitudDetalle /></CuentaLayout></RequireClientAuth>
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
        <Toaster position="top-right" richColors />
      </AppProvider>
    </BrowserRouter>
  );
}
