import * as React from 'react';
import { ChevronRight, Star as StarIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DisplayStarRating } from '@/components/ui/StarRating';
import { ReviewModal } from '@/components/ui/ReviewModal';
import {
  listarAprobadas,
  obtenerEstadisticas,
  crearPollingReseñas,
} from '@/services/reviewService';
import type { EstadisticasReseñas } from '@/types/review';

const RES_POR_PAGINA = 6;

type Orden = 'recientes' | 'antiguas' | 'mayor' | 'menor';

const ORDENES: { valor: Orden; label: string }[] = [
  { valor: 'recientes', label: 'Más recientes' },
  { valor: 'antiguas', label: 'Más antiguas' },
  { valor: 'mayor', label: 'Mayor calificación' },
  { valor: 'menor', label: 'Menor calificación' },
];

export default function Reviews() {
  const [resenas, setResenas] = React.useState<any[]>([]);
  const [estadisticas, setEstadisticas] = React.useState<EstadisticasReseñas>({
    promedio: 0,
    total: 0,
    distribucion: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  });
  const [modalAbierta, setModalAbierta] = React.useState(false);
  const [pagina, setPagina] = React.useState(1);
  const [cargando, setCargando] = React.useState(true);
  const [errorCarga, setErrorCarga] = React.useState(false);
  const [orden, setOrden] = React.useState<Orden>('recientes');

  const cargarRef = React.useRef<(() => Promise<void>) | null>(null);

  React.useEffect(() => {
    let montado = true;
    let detenerPolling: (() => void) | null = null;

    const cargar = async () => {
      try {
        const [lista, stats] = await Promise.all([
          listarAprobadas(),
          obtenerEstadisticas(),
        ]);
        if (montado) {
          setResenas(lista);
          setEstadisticas(stats);
          setErrorCarga(false);
        }
      } catch {
        if (montado) setErrorCarga(true);
      } finally {
        if (montado) setCargando(false);
      }
    };

    cargarRef.current = cargar;

    cargar();

    detenerPolling = crearPollingReseñas(() => {
      cargar();
    });

    return () => {
      montado = false;
      if (detenerPolling) detenerPolling();
    };
  }, []);

  // Aplicar ordenamiento al listado
  const resenasOrdenadas = React.useMemo(() => {
    const copia = [...resenas].sort((a, b) => {
      if (orden === 'recientes') {
        return new Date(b.fecha).getTime() - new Date(a.fecha).getTime();
      }
      if (orden === 'antiguas') {
        return new Date(a.fecha).getTime() - new Date(b.fecha).getTime();
      }
      if (orden === 'mayor') {
        return b.calificacion - a.calificacion;
      }
      if (orden === 'menor') {
        return a.calificacion - b.calificacion;
      }
      return 0;
    });
    return copia;
  }, [resenas, orden]);

  const totalPaginas = Math.ceil(resenasOrdenadas.length / RES_POR_PAGINA);
  const resenasPagina = resenasOrdenadas.slice(
    (pagina - 1) * RES_POR_PAGINA,
    pagina * RES_POR_PAGINA
  );

  const manejarEnvioExitoso = () => {
    setModalAbierta(false);
    setPagina(1);
    if (cargarRef.current) {
      cargarRef.current();
    }
  };

  const inicialNombre = (nombre: string) => {
    return nombre.trim().charAt(0).toUpperCase();
  };

  // Promedio con coma como separador decimal y un decimal
  const promedioFormateado = estadisticas.promedio
    .toFixed(1)
    .replace('.', ',');

  return (
    <section id="resenas" className="bg-crema pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="container mx-auto px-4">
        {/* Encabezado con estadísticas */}
        <div className="mb-8 lg:mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-bordo mb-4">
            Experiencias de <span className="text-oliva">nuestras clientas</span>
          </h2>

          {errorCarga ? (
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto">
                <StarIcon className="w-8 h-8 text-[#ECE2D7]" />
              </div>
              <p className="text-sm text-inkLight max-w-xs text-center">
                No se pudieron cargar las reseñas. Verificá la configuración de Supabase.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
                <div className="flex flex-col items-center gap-2">
                  <DisplayStarRating
                    valor={estadisticas.promedio}
                    size="lg"
                    className="mb-1"
                  />
                  <span className="text-3xl font-serif font-bold text-ink">
                    {promedioFormateado}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-ink">
                    {estadisticas.total} reseña{estadisticas.total !== 1 ? 's' : ''}
                  </p>
                  {/* Distribución de calificaciones en filas verticales */}
                  <div className="mt-4 lg:mt-6 w-full max-w-xs">
                    {[5, 4, 3, 2, 1].map((estrella) => {
                      const cantidad = estadisticas.distribucion[estrella] || 0;
                      const porcentaje =
                        estadisticas.total > 0 ? (cantidad / estadisticas.total) * 100 : 0;
                      return (
                        <div
                          key={estrella}
                          className="flex items-center gap-3 h-7"
                        >
                          <span className="w-5 text-sm font-semibold text-ink">
                            {estrella}
                          </span>
                          <span className="w-3 h-3 text-[#F5C518] shrink-0">
                            <StarIcon className="w-3 h-3 fill-[#F5C518]" />
                          </span>
                          <div
                            className="flex-1 h-1.5 bg-beige rounded-full overflow-hidden shrink-0"
                          >
                            <div
                              className="h-full bg-[#F5C518]"
                              style={{ width: `${porcentaje}%` }}
                            />
                          </div>
                          <span className="w-5 text-sm font-semibold text-ink text-right">
                            {cantidad}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Botón dejar reseña (único, sin duplicación) */}
        {!errorCarga && (
          <div className="flex justify-center mb-8 lg:mb-12">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setModalAbierta(true)}
              className="flex items-center gap-2"
            >
              <StarIcon className="w-4 h-4 fill-[#FFF8EF]" />
              Dejá tu reseña
            </Button>
          </div>
        )}

        {/* Selector de ordenamiento (solo cuando hay reseñas) */}
        {!errorCarga && estadisticas.total > 0 && (
          <div className="flex justify-center mb-10 lg:mb-14">
            <div className="flex items-center gap-3">
              <span className="text-sm text-inkLight">Ordenar por:</span>
              <select
                value={orden}
                onChange={(e) => {
                  setOrden(e.target.value as Orden);
                  setPagina(1);
                }}
                className="block w-auto px-3 py-2 text-sm border-2 border-beige rounded-sm bg-white focus:outline-none focus:border-bordo transition-colors"
              >
                {ORDENES.map((o) => (
                  <option key={o.valor} value={o.valor}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Tarjetas de reseñas */}
        {cargando && !errorCarga ? (
          <div className="flex justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-beige animate-pulse" />
              <p className="text-sm text-inkLight">Cargando reseñas...</p>
            </div>
          </div>
        ) : errorCarga || resenasOrdenadas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto mb-4">
              <StarIcon className="w-8 h-8 text-[#ECE2D7]" />
            </div>
            <h3 className="text-lg font-serif font-bold text-bordo mb-2">
              Todavía no hay reseñas
            </h3>
            <p className="text-sm text-inkLight max-w-xs">
              Sé la primera en compartir tu experiencia en Rosé Studio.
            </p>
            {!errorCarga && (
              <Button
                variant="secondary"
                size="md"
                className="mt-6 flex items-center gap-2"
                onClick={() => setModalAbierta(true)}
              >
                <StarIcon className="w-4 h-4 fill-[#FFF8EF]" />
                Dejá tu reseña
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="grid gap-8 lg:gap-10 md:grid-cols-2 lg:grid-cols-3">
              {resenasPagina.map((resena: any) => (
                <article
                  key={resena.id}
                  className="card group p-6 flex flex-col hover:border-bordo/50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-bordo flex items-center justify-center text-crema text-xs font-bold">
                        {inicialNombre(resena.nombre)}
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-bold text-bordo leading-tight">
                          {resena.nombre}
                        </h3>
                        <div className="mt-1 flex items-center gap-1">
                          <DisplayStarRating
                            valor={resena.calificacion}
                            size="sm"
                          />
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-inkLight">
                      {new Date(resena.fecha).toLocaleDateString('es-AR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-inkLight leading-relaxed mb-6 flex-grow">
                    {/* Texto seguro: no se inyecta HTML del visitante */}
                    {resena.comentario}
                  </p>
                </article>
              ))}
            </div>

            {/* Paginación / Ver más */}
            {totalPaginas > 1 && (
              <div className="flex justify-center mt-10 lg:mt-12">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() =>
                    setPagina((p) => (p < totalPaginas ? p + 1 : 1))
                  }
                  disabled={pagina === totalPaginas}
                  className="flex items-center gap-2"
                >
                  {pagina < totalPaginas ? 'Ver más reseñas' : 'Ver todas'}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </>
        )}

        {/* Modal */}
        <ReviewModal
          abierta={modalAbierta}
          onCerrar={() => setModalAbierta(false)}
          onExito={manejarEnvioExitoso}
        />
      </div>
    </section>
  );
}
