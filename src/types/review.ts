export type EstadoReseña = 'pendiente' | 'aprobada' | 'ocultada';

export interface Reseña {
  id: string;
  nombre: string;
  calificacion: number;
  comentario: string;
  fecha: string; // fecha_creacion desde Supabase
  estado: EstadoReseña;
}

export interface ReseñaPublica extends Omit<Reseña, 'estado'> {
  estado: 'aprobada';
}

export interface FormularioReseña {
  nombre: string;
  correo: string;
  calificacion: number;
  comentario: string;
  consentimiento: boolean;
  token: string; // token de Cloudflare Turnstile
}

export interface EstadisticasReseñas {
  promedio: number;
  total: number;
  distribucion: Record<number, number>; // clave: estrellas (1-5), valor: cantidad
}

export interface RespuestaSubmitReview {
  success: boolean;
  estado?: 'pendiente' | 'aprobada' | 'ocultada';
  message?: string;
  error?: string;
  codigo?: number;
}
