import { useState } from 'react';
import { SERVICIOS, CATEGORIAS } from '@/data/servicios';

export default function Catalogo() {
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaServicio | 'todas'>('todas');

  const serviciosFiltrados = categoriaActiva === 'todas'
    ? SERVICIOS
    : SERVICIOS.filter((s) => s.categoria === categoriaActiva);

  return (
    <section id="catalogo" className="bg-ivory pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="container mx-auto px-4">
        <div className="section-header mb-8 lg:mb-10 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-left">
            Nuestro <span className="text-rose-dusty">Catálogo</span>
          </h2>
          <p className="text-lg text-inkLight max-w-[60ch] text-left">
            Conocé todos los servicios que ofrecemos en Rose Studio Agenda.
            Cada uno incluye su descripción y duración estimada.
          </p>
        </div>

        {/* Pestañas dinámicas por categoría */}
        <div className="flex flex-wrap gap-2 mb-8 lg:mb-10">
          <button
            onClick={() => setCategoriaActiva('todas')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out ${
              categoriaActiva === 'todas'
                ? 'bg-rose-burgundy text-white shadow-sm'
                : 'bg-white text-ink border border-border hover:bg-rose-pale hover:text-rose-dusty'
            }`}
          >
            Todos los servicios
          </button>
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoriaActiva(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out ${
                categoriaActiva === cat.id
                  ? 'bg-rose-burgundy text-white shadow-sm'
                  : 'bg-white text-ink border border-border hover:bg-rose-pale hover:text-rose-dusty'
              }`}
            >
              {cat.nombre}
            </button>
          ))}
        </div>

        {/* Cuadrícula responsive de servicios */}
        <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {serviciosFiltrados.map((servicio) => (
            <article
              key={servicio.id}
              className="card group relative overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={servicio.imagen}
                  alt={servicio.nombre}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 ease-out" />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-semibold text-ink mb-1 leading-tight">
                  {servicio.nombre}
                </h3>
                <p className="text-sm text-inkLight mb-3 line-clamp-2 leading-relaxed">
                  {servicio.descripcion}
                </p>
                <div className="flex items-baseline gap-1 text-sm">
                  <span className="text-inkLight">⏱</span>
                  <span className="text-ink font-medium">{servicio.duracion}</span>
                </div>
              </div>
            </article>
          ))}
          {serviciosFiltrados.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
              <p className="text-inkLight">No hay servicios disponibles en esta categoría.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

type CategoriaServicio = 'cejas' | 'pestanas' | 'extensiones' | 'faciales';
