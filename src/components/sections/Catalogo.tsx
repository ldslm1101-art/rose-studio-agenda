import { useState } from 'react';
import { SERVICIOS, CATEGORIAS } from '@/data/servicios';
import { ChevronRight } from 'lucide-react';

type Vista = 'categorias' | 'servicios' | 'detalle';

export default function Catalogo() {
  const [vista, setVista] = useState<Vista>('categorias');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<CategoriaServicio | null>(null);
  const [servicioSeleccionado, setServicioSeleccionado] = useState<Servicio | null>(null);

  const serviciosDeCategoria = categoriaSeleccionada
    ? SERVICIOS.filter((s) => s.categoria === categoriaSeleccionada)
    : [];

  const categoriaInfo = CATEGORIAS.find((c) => c.id === categoriaSeleccionada);
  const cantidadServicios = serviciosDeCategoria.length;

  const volverACategorias = () => {
    setVista('categorias');
    setCategoriaSeleccionada(null);
    setServicioSeleccionado(null);
  };

  const volverAServicios = () => {
    setVista('servicios');
    setServicioSeleccionado(null);
  };

  // Imagen representativa por categoría (nuevas imágenes de LOGOS)
  const baseUrl = import.meta.env.BASE_URL;
  const imagenPorCategoria: Record<string, string> = {
    cejas: `${baseUrl}assets/categorias/cejas-cover.jfif`,
    pestanas: `${baseUrl}assets/categorias/pestanas-cover.jfif`,
    extensiones: `${baseUrl}assets/categorias/extensiones-cover.jfif`,
    faciales: SERVICIOS.find((s) => s.categoria === 'faciales')?.imagen || '',
  };

  if (vista === 'categorias') {
    return (
      <section id="catalogo" className="bg-crema pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="container mx-auto px-4">
          <div className="section-header mb-8 lg:mb-10 space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-left text-bordo">
              Nuestro <span className="text-oliva">Catálogo</span>
            </h2>
            <p className="text-lg text-inkLight max-w-[60ch] text-left">
              Seleccioná una categoría para ver los servicios disponibles.
            </p>
          </div>

          {/* Tarjetas de categorías */}
          <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-2">
            {CATEGORIAS.map((cat) => {
              const serviciosCat = SERVICIOS.filter((s) => s.categoria === cat.id);
              return (
                <article
                  key={cat.id}
                  onClick={() => {
                    setCategoriaSeleccionada(cat.id);
                    setVista('servicios');
                  }}
                  className="card group relative overflow-hidden cursor-pointer"
                >
                  <div className="relative h-64 lg:h-80 overflow-hidden">
                    <img
                      src={imagenPorCategoria[cat.id] || '/assets/galeria/galeria-1.jpeg'}
                      alt={cat.nombre}
                      className="w-full h-full object-cover transition-normal group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-bordo/20 group-hover:bg-bordo/10 transition-normal" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-serif text-xl lg:text-2xl font-semibold text-bordo leading-tight">
                        {cat.nombre}
                      </h3>
                      <span className="w-8 h-8 rounded-full bg-oliva flex items-center justify-center text-crema text-xs font-bold transition-normal group-hover:scale-110">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="text-sm text-inkLight">
                      {serviciosCat.length} servicio{serviciosCat.length !== 1 ? 's' : ''} disponible{serviciosCat.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (vista === 'servicios') {
    return (
      <section id="catalogo" className="bg-crema pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-8 lg:mb-10">
            <div>
              <button
                onClick={volverACategorias}
                className="inline-flex items-center gap-2 text-sm font-medium text-bordo hover:text-oliva transition-fast"
              >
                ← Volver a categorías
              </button>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-bordo mt-2">
                {categoriaInfo?.nombre}
              </h2>
            </div>
            <p className="text-lg text-inkLight max-w-[60ch]">
              {cantidadServicios} servicio{cantidadServicios !== 1 ? 's' : ''} disponible{cantidadServicios !== 1 ? 's' : ''} en esta categoría.
            </p>
          </div>

          {serviciosDeCategoria.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <p className="text-inkLight">No hay servicios disponibles en esta categoría.</p>
            </div>
          ) : (
            <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {serviciosDeCategoria.map((servicio) => (
                <article
                  key={servicio.id}
                  onClick={() => {
                    setServicioSeleccionado(servicio);
                    setVista('detalle');
                  }}
                  className="card group relative overflow-hidden cursor-pointer"
                >
                  <div className="relative h-52 lg:h-60 overflow-hidden">
                    <img
                      src={servicio.imagen}
                      alt={servicio.nombre}
                      className="w-full h-full object-cover transition-normal group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-bordo/15 group-hover:bg-bordo/5 transition-normal" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-bordo/90 to-transparent">
                      <span className="text-crema text-sm font-medium">{servicio.duracion}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-semibold text-bordo mb-1 leading-tight">
                      {servicio.nombre}
                    </h3>
                    <p className="text-sm text-inkLight line-clamp-2 leading-relaxed">
                      {servicio.descripcion}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  // Vista detalle de servicio (modal/pantalla independiente)
  if (servicioSeleccionado && vista === 'detalle') {
    return (
      <section className="bg-crema min-h-screen flex flex-col">
        <div className="container mx-auto px-4 pt-6 pb-12">
          {/* Botón volver */}
          <button
            onClick={volverAServicios}
            className="inline-flex items-center gap-2 text-sm font-medium text-bordo hover:text-oliva transition-fast mb-8"
          >
            ← Volver a {categoriaInfo?.nombre}
          </button>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Fotografía completa */}
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden border border-beige shadow-md aspect-[4/5] lg:aspect-auto">
                <img
                  src={servicioSeleccionado.imagen}
                  alt={servicioSeleccionado.nombre}
                  className="w-full h-full object-contain bg-crema"
                  loading="lazy"
                />
              </div>
              {servicioSeleccionado.evaluacionPrevia && (
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-oliva text-crema text-xs font-semibold uppercase tracking-wider">
                  Evaluación profesional previa
                </div>
              )}
            </div>

            {/* Información del servicio */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-semibold text-oliva uppercase tracking-wider">
                  {categoriaInfo?.nombre}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-bordo leading-tight">
                  {servicioSeleccionado.nombre}
                </h2>
              </div>

              <div className="space-y-3">
                <p className="text-lg text-inkLight leading-relaxed">
                  {servicioSeleccionado.descripcion}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-inkLight">Duración estimada:</span>
                  <span className="text-lg font-semibold text-ink">{servicioSeleccionado.duracion}</span>
                </div>
                {servicioSeleccionado.precio && (
                  <div className="flex items-baseline gap-2">
                    <span className="text-inkLight">Precio:</span>
                    <span className="text-lg font-semibold text-bordo">${servicioSeleccionado.precio}</span>
                  </div>
                )}
              </div>

              {servicioSeleccionado.infoAdicional && (
                <div className="p-4 bg-beige rounded-lg border border-beige/50">
                  <p className="text-sm text-inkLight leading-relaxed">
                    {servicioSeleccionado.infoAdicional}
                  </p>
                </div>
              )}

              <a
                href="https://www.yaturno.com/c/rose-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg w-full md:w-auto"
              >
                Reservá tu turno
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}

interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaServicio;
  imagen: string;
  duracion: string;
  precio?: number;
  evaluacionPrevia?: boolean;
  infoAdicional?: string;
}

type CategoriaServicio = 'cejas' | 'pestanas' | 'extensiones' | 'faciales';
