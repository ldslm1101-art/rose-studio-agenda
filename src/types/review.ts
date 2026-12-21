export type EstadoReseña = 'pendiente' | 'aprobada' | 'ocultada';

export interface Reseña {
  id: string;
  nombre: string;
  email: string;
  calificacion: number;
  comentario: string;
  fecha: string;
  estado: EstadoReseña;
}

export interface FormularioReseña {
  nombre: string;
  email: string;
  calificacion: number;
  comentario: string;
  consentimiento: boolean;
}

export interface EstadisticasReseñas {
  promedio: number;
  total: number;
  distribucion: Record<number, number>; // clave: estrellas (1-5), valor: cantidad
}
