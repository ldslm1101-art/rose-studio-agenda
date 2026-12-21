import type {
  EstadisticasReseñas,
  FormularioReseña,
  Reseña,
  RespuestaSubmitReview,
} from '@/types/review';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const HEADERS = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

// Intervalo de actualización periódica (30 segundos) para detectar
// nuevas reseñas aprobadas sin recargar la página.
const POLL_INTERVAL_MS = 30_000;

/** Obtiene solo reseñas aprobadas, ordenadas de la más reciente a la más antigua. */
export async function listarAprobadas(): Promise<Reseña[]> {
  const url = `${SUPABASE_URL}/rest/v1/reviews?select=id,nombre,calificacion,comentario,fecha_creacion,estado&estado=eq.aprobada&order=fecha_creacion.desc`;
  const res = await fetch(url, { headers: HEADERS });

  if (!res.ok) {
    throw new Error(`Error al cargar reseñas: ${res.status}`);
  }

  const data = await res.json();
  return data.map((r: any) => ({
    id: r.id,
    nombre: r.nombre,
    calificacion: r.calificacion,
    comentario: r.comentario,
    fecha: r.fecha_creacion,
    estado: r.estado,
  }));
}

/** Obtiene estadísticas de reseñas aprobadas (promedio, total, distribución). */
export async function obtenerEstadisticas(): Promise<EstadisticasReseñas> {
  const url = `${SUPABASE_URL}/rest/v1/reviews?select=calificacion&estado=eq.aprobada`;
  const res = await fetch(url, { headers: HEADERS });

  if (!res.ok) {
    throw new Error(`Error al obtener estadísticas: ${res.status}`);
  }

  const data = await res.json();
  const total = data.length;

  const promedio =
    total > 0
      ? Math.round(
          (data.reduce((sum: number, r: any) => sum + r.calificacion, 0) /
            total) *
            10
        ) / 10
      : 0;

  const distribucion: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  data.forEach((r: any) => {
    distribucion[r.calificacion] = (distribucion[r.calificacion] || 0) + 1;
  });

  return { promedio, total, distribucion };
}

/**
 * Envía una nueva reseña a la Edge Function submit-review de Supabase.
 * Incluye el token de Cloudflare Turnstile para protección contra spam.
 */
export async function crearResena(
  datos: FormularioReseña
): Promise<RespuestaSubmitReview> {
  const url = `${SUPABASE_URL}/functions/v1/submit-review`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
    },
    body: JSON.stringify({
      nombre: datos.nombre.trim(),
      correo: datos.correo.trim().toLowerCase(),
      calificacion: datos.calificacion,
      comentario: datos.comentario.trim(),
      consentimiento: datos.consentimiento,
      token: datos.token,
    }),
  });

  const respuesta: RespuestaSubmitReview = {
    success: res.ok,
    codigo: res.status,
  };

  if (res.ok) {
    const data = (await res.json().catch(() => ({}))) as {
      estado?: string;
      message?: string;
    };
    respuesta.estado = data.estado as 'pendiente' | 'aprobada' | 'ocultada';
    respuesta.message = data.message;
  } else {
    const errorData = (await res.json().catch(() => ({}))) as {
      error?: string;
      message?: string;
    };
    respuesta.error = errorData.error || errorData.message || 'Error al enviar la reseña';
  }

  return respuesta;
}

/**
 * Crea un listener de actualizaciones periódicas (polling) que ejecuta
 * el callback cada vez que detecta un cambio en la cantidad de reseñas
 * aprobadas. Retorna una función para detener el polling.
 */
export function crearPollingReseñas(
  onCambio: () => void,
  intervaloMs: number = POLL_INTERVAL_MS
): () => void {
  let ultimoTotal = -1;

  const verificar = async () => {
    try {
      const stats = await obtenerEstadisticas();
      if (ultimoTotal === -1) {
        ultimoTotal = stats.total;
      } else if (stats.total !== ultimoTotal) {
        ultimoTotal = stats.total;
        onCambio();
      }
    } catch {
      // silencioso: se reintenta en el siguiente ciclo
    }
  };

  const timer = setInterval(verificar, intervaloMs);
  return () => clearInterval(timer);
}
