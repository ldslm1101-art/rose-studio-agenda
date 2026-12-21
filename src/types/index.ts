export type CategoriaServicio =
  | 'cejas'
  | 'pestanas'
  | 'extensiones'
  | 'faciales';

export interface ServicioAdicional {
  id: string;
  nombre: string;
  precio: number;
  duracion: number; // minutos
  activo: boolean;
}

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaServicio;
  imagen: string; // ruta relativa en /assets
  precio: number; // ARS
  duracion: number; // minutos (usamos el valor medio o típico)
  duracionTexto: string; // texto original del catálogo (ej. "30-60 minutos")
  profesionalesHabilitados: string[];
  activo: boolean;
  adicionalesCompatibles: string[]; // ids de adicionales
  requiereEvaluacion: boolean;
}

export interface Profesional {
  id: string;
  nombre: string;
  especialidades: CategoriaServicio[];
  imagen: string;
  activo: boolean;
}

export interface ReservaEstado {
  paso: number; // 1-6
  serviciosSeleccionados: { id: string; cantidad: number }[];
  profesionalId?: string;
  fecha?: string; // YYYY-MM-DD
  hora?: string; // HH:mm
  cliente?: {
    nombre: string;
    apellido: string;
    telefono: string;
    email: string;
    observaciones?: string;
  };
}

export type EstadoTurno =
  | 'pendiente'
  | 'pendiente_seña'
  | 'confirmado'
  | 'reprogramado'
  | 'cancelado'
  | 'completado'
  | 'ausente'
  | 'vencido';

export interface Turno {
  id: string;
  clienteId: string;
  profesionalId: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: EstadoTurno;
  señaRequerida: number;
  señaPagada: boolean;
  total: number;
  detalles: {
    servicioId: string;
    servicioNombre: string;
    precio: number;
    duracion: number;
  }[];
  createdAt: string;
}
