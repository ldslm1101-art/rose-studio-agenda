import type { Reseña, FormularioReseña, EstadisticasReseñas, EstadoReseña } from '@/types/review';

export type ReseñaSinEmail = Omit<Reseña, 'email'> & { email?: string };

const STORAGE_KEY = 'rose_studio_resenas';

// Simula un retraso de red para comportamiento realista
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// ---- Capa de persistencia (placeholder para backend real) ----
// En producción, reemplazar estas funciones por llamadas HTTP a la API
// (ej. fetch('/api/resenas', ...)). Mientras tanto, se usa localStorage
// solo como demostración funcional. Los correos electrónicos nunca se
// exponen públicamente: el servicio devuelve reseñas sin el campo email.

function cargarResenas(): Reseña[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function guardarResenas(resenas: Reseña[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resenas));
}

export const reviewService = {
  /** Obtiene solo reseñas aprobadas, ordenadas por fecha descendente */
  async listarAprobadas(): Promise<ReseñaSinEmail[]> {
    await delay(300);
    const todas = cargarResenas();
    return todas
      .filter((r) => r.estado === 'aprobada')
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
      .map(({ email, ...r }) => r); // email nunca se expone públicamente
  },

  /** Obtiene estadísticas de reseñas aprobadas */
  async obtenerEstadisticas(): Promise<EstadisticasReseñas> {
    await delay(300);
    const aprobadas = await this.listarAprobadas();
    const total = aprobadas.length;
    const promedio =
      total > 0
        ? Math.round((aprobadas.reduce((sum, r) => sum + r.calificacion, 0) / total) * 10) / 10
        : 0;
    const distribucion: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    aprobadas.forEach((r) => {
      distribucion[r.calificacion] = (distribucion[r.calificacion] || 0) + 1;
    });
    return { promedio, total, distribucion };
  },

  /** Crea una nueva reseña (estado pendiente por moderación) */
  async crear(datos: FormularioReseña): Promise<ReseñaSinEmail> {
    await delay(500);
    const todas = cargarResenas();
    const nueva: Reseña = {
      id: crypto.randomUUID?.() ?? `resena_${Date.now()}`,
      nombre: datos.nombre.trim(),
      email: datos.email.trim().toLowerCase(),
      calificacion: datos.calificacion,
      comentario: datos.comentario.trim(),
      fecha: new Date().toISOString(),
      estado: 'pendiente',
    };
    guardarResenas([...todas, nueva]);
    const { email, ...sinEmail } = nueva;
    return sinEmail as ReseñaSinEmail; // email no se devuelve al cliente
  },

  /** (Admin) Obtiene todas las reseñas con su estado */
  async listarTodasAdmin(): Promise<Reseña[]> {
    await delay(300);
    return cargarResenas().sort(
      (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
  },

  /** (Admin) Cambia el estado de una reseña */
  async cambiarEstado(id: string, estado: EstadoReseña): Promise<void> {
    await delay(300);
    const todas = cargarResenas();
    const idx = todas.findIndex((r) => r.id === id);
    if (idx !== -1) {
      todas[idx].estado = estado;
      guardarResenas(todas);
    }
  },

  /** (Admin) Elimina una reseña */
  async eliminar(id: string): Promise<void> {
    await delay(300);
    const todas = cargarResenas().filter((r) => r.id !== id);
    guardarResenas(todas);
  },
};
