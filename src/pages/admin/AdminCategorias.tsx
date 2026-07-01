import { categories } from '@/data';

export default function AdminCategorias() {
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{categories.length} categorías · Vista de solo lectura</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map(cat => (
          <div key={cat.id} className="bg-background border border-stone-border group">
            <div className="aspect-[4/3] overflow-hidden bg-stone">
              <img
                src={cat.coverImage}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-display text-lg text-forest">{cat.namePlural}</h3>
                <span className="text-xs font-mono text-gold bg-gold/10 px-2 py-0.5">
                  {cat.workCount}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{cat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
