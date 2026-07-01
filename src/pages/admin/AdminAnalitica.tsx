import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Eye, FileText, TrendingDown, Clock, MapPin, Bot, Globe } from 'lucide-react';

const visitData = [
  { month: 'Jul', visitas: 650 },
  { month: 'Ago', visitas: 820 },
  { month: 'Sep', visitas: 770 },
  { month: 'Oct', visitas: 940 },
  { month: 'Nov', visitas: 1100 },
  { month: 'Dic', visitas: 1247 },
];

const pageData = [
  { page: 'Inicio', views: 4823 },
  { page: 'Encargo', views: 2104 },
  { page: 'Obras', views: 1876 },
  { page: 'Cruceiros', views: 1432 },
  { page: 'Sobre', views: 987 },
];

const aiMentions = [
  { query: 'escultor cantero Ourense', source: 'ChatGPT', date: '2024-12-08' },
  { query: 'cruceiros personalizados Galicia', source: 'Perplexity', date: '2024-12-06' },
  { query: 'taller piedra Galicia presupuesto', source: 'Claude', date: '2024-12-03' },
];

const kpis = [
  { label: 'Visitas', value: '12.847', icon: Eye, accent: 'text-gold', bg: 'bg-gold/10' },
  { label: 'Páginas vistas', value: '38.241', icon: FileText, accent: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Tasa de rebote', value: '34%', icon: TrendingDown, accent: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Duración media', value: '2:47', icon: Clock, accent: 'text-purple-600', bg: 'bg-purple-50' },
];

export default function AdminAnalitica() {
  return (
    <div className="p-6 space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(kpi => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-background border border-stone-border p-5">
              <div className={`w-9 h-9 ${kpi.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <p className="font-display text-2xl text-forest">{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line chart */}
        <div className="bg-background border border-stone-border p-5">
          <h3 className="font-display text-lg text-forest mb-1">Visitas últimos 6 meses</h3>
          <p className="text-xs text-muted-foreground mb-4">Tendencia de tráfico mensual</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={visitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3DDD2" />
              <XAxis dataKey="month" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ border: '1px solid #E3DDD2', borderRadius: 0, fontSize: 12 }}
                labelStyle={{ color: '#0E1A14', fontWeight: 600 }}
              />
              <Line
                type="monotone"
                dataKey="visitas"
                stroke="#A9843C"
                strokeWidth={2}
                dot={{ fill: '#A9843C', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar chart */}
        <div className="bg-background border border-stone-border p-5">
          <h3 className="font-display text-lg text-forest mb-1">Top páginas</h3>
          <p className="text-xs text-muted-foreground mb-4">Páginas más visitadas</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={pageData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E3DDD2" horizontal={false} />
              <XAxis type="number" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis dataKey="page" type="category" stroke="#888" fontSize={12} tickLine={false} axisLine={false} width={70} />
              <Tooltip
                contentStyle={{ border: '1px solid #E3DDD2', borderRadius: 0, fontSize: 12 }}
                labelStyle={{ color: '#0E1A14', fontWeight: 600 }}
              />
              <Bar dataKey="views" fill="#0E1A14" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Map + AI mentions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map placeholder */}
        <div className="bg-forest border border-forest-light p-5 min-h-[200px] flex flex-col items-center justify-center">
          <MapPin className="w-10 h-10 text-gold/40 mb-3" />
          <h3 className="font-display text-lg text-cream">Mapa de visitas</h3>
          <p className="text-cream/40 text-sm">Distribución geográfica de visitantes</p>
          <div className="flex gap-4 mt-4 text-xs">
            <div className="text-center">
              <p className="text-gold font-display text-xl">68%</p>
              <p className="text-cream/40">Galicia</p>
            </div>
            <div className="text-center">
              <p className="text-gold font-display text-xl">18%</p>
              <p className="text-cream/40">Resto España</p>
            </div>
            <div className="text-center">
              <p className="text-gold font-display text-xl">14%</p>
              <p className="text-cream/40">Internacional</p>
            </div>
          </div>
        </div>

        {/* AI Mentions */}
        <div className="bg-background border border-gold/30 p-5">
          <div className="flex items-center gap-2 mb-1">
            <Bot className="w-5 h-5 text-gold" />
            <h3 className="font-display text-lg text-forest">Menciones en IA</h3>
          </div>
          <p className="text-xs text-muted-foreground mb-4">
            Menciones detectadas en ChatGPT / Claude / Perplexity / Gemini
          </p>

          <div className="space-y-2">
            {aiMentions.map((m, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-stone/20 border border-stone-border">
                <Globe className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-forest font-medium">"{m.query}"</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gold bg-gold/10 px-1.5 py-0.5">{m.source}</span>
                    <span className="text-[10px] text-muted-foreground">{m.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-stone-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Total menciones detectadas</span>
            <span className="font-display text-2xl text-gold">3</span>
          </div>
        </div>
      </div>
    </div>
  );
}
