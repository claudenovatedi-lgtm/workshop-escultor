import { Hammer, Truck, Shield, Sparkles } from 'lucide-react';

const services = [
  {
    icon: Hammer,
    title: 'Cantería tradicional',
    description: 'Trabajo manual de granito siguiendo técnicas heredadas de generaciones de canteros gallegos. Cada pieza se talla con cincel y maza.',
    features: ['Tallado manual', 'Restauración de piezas', 'Diseño personalizado', 'Asesoramiento técnico'],
  },
  {
    icon: Truck,
    title: 'Transporte e instalación',
    description: 'Logística completa desde nuestro taller en Ourense hasta cualquier punto de la Península. Instalación profesional con equipo propio.',
    features: ['Transporte peninsular', 'Instalación certificada', 'Cimentación incluida', 'Seguro de transporte'],
  },
  {
    icon: Shield,
    title: 'Garantía y mantenimiento',
    description: 'Todas nuestras obras cuentan con garantía de por vida sobre la piedra. Servicio de mantenimiento y restauración posterior.',
    features: ['Garantía vitalicia', 'Limpieza profesional', 'Restauración', 'Consultoría'],
  },
  {
    icon: Sparkles,
    title: 'Diseño y proyectos',
    description: 'Diseño asistido por ordenador y maquetas a escala para proyectos complejos. Colaboración con arquitectos y estudios de diseño.',
    features: ['Diseño 3D', 'Maquetas a escala', 'Planos técnicos', 'Colaboración con arquitectos'],
  },
];

export default function AdminServicios() {
  return (
    <div className="p-6 space-y-4">
      <p className="text-sm text-muted-foreground">4 servicios · Vista de solo lectura (prototipo)</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {services.map(service => {
          const Icon = service.icon;
          return (
            <div key={service.title} className="bg-background border border-stone-border p-5">
              <div className="flex items-start gap-4 mb-3">
                <div className="w-10 h-10 bg-forest/5 border border-forest/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-forest" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-forest">{service.title}</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
              <div className="space-y-1">
                {service.features.map(f => (
                  <div key={f} className="flex items-center gap-2 text-sm text-forest">
                    <span className="w-1 h-1 bg-gold" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
