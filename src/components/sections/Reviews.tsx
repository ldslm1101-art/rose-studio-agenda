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

    // Activar polling para actualizaciones periódicas (nuevas reseñas aprobadas)
    detenerPolling = crearPollingReseñas(() => {
      cargar();
    });

    return () => {
      montado = false;
      if (detenerPolling) detenerPolling();
    };
  }, []);

  const totalPaginas = Math.ceil(resenas.length / RES_POR_PAGINA);
  const resenasPagina = resenas.slice((pagina - 1) * RES_POR_PAGINA, pagina * RES_POR_PAGINA);

  const manejarEnvioExitoso = () => {
    setModalAbierta(false);
    // Actualizar automáticamente el listado, promedio y cantidad después de publicación aprobada
    if (cargarRef.current) {
      cargarRef.current();
    }
  };

  return (
    <section id="resenas" className="bg-crema pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="container mx-auto px-4">
        {/* Encabezado con estadísticas */}
        <div className="mb-10 lg:mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-bordo mb-4">
            Experiencias de <span className="text-oliva">nuestras clientas</span>
          </h2>

          {errorCarga ? (
            <div className="flex flex-col items-center justify-center gap-4 py-10">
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
                  <span className="text-2xl font-serif font-bold text-ink">
                    {estadisticas.promedio.toFixed(1)}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-ink">
                    {estadisticas.total} reseña{estadisticas.total !== 1 ? 's' : ''}
                  </p>
                  <div className="flex gap-1 mt-2">
                    {[5, 4, 3, 2, 1].map((estrella) => {
                      const cantidad = estadisticas.distribucion[estrella] || 0;
                      const porcentaje =
                        estadisticas.total > 0 ? (cantidad / estadisticas.total) * 100 : 0;
                      return (
                        <div key={estrella} className="w-full">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="w-4 text-[10px] text-inkLight">
                              {estrella}
                            </span>
                            <div className="flex-1 h-1 bg-beige rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#F5C518]"
                                style={{ width: `${porcentaje}%` }}
                              />
                            </div>
                            <span className="w-4 text-[10px] text-inkLight text-right">
                              {cantidad}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Botón para dejar reseña */}
        {!errorCarga && (
          <div className="flex justify-center lg:justify-end mb-8 lg:mb-12">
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

        {/* Tarjetas de reseñas */}
        {cargando && !errorCarga ? (
          <div className="flex justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-beige animate-pulse" />
              <p className="text-sm text-inkLight">Cargando reseñas...</p>
            </div>
          </div>
        ) : errorCarga || resenas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto mb-4">
              <StarIcon className="w-8 h-8 text-[#ECE2D7]" />
            </div>
            <h3 className="text-lg font-serif font-bold text-bordo mb-2">
              Todavía no hay reseñas
            </h3>
            <p className="text-sm text-inkLight max-w-xs">
              Sé la primera en compartir tu experiencia en Rose Studio Agenda.
            </p>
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
