import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export type Review = {
  id: string;
  nombre: string;
  calificacion: number;
  comentario: string;
  fecha_creacion: string;
  estado: 'pendiente' | 'aprobada' | 'ocultada';
};

export type SubmitReviewPayload = {
  nombre: string;
  correo: string;
  calificacion: number;
  comentario: string;
  consentimiento: boolean;
  token: string;
};
