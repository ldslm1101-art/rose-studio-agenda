import * as React from 'react';
import { X, Mail, Star as StarIcon } from 'lucide-react';
import { StarRating } from '@/components/ui/StarRating';
import { Button } from '@/components/ui/Button';
import { crearResena } from '@/services/reviewService';
import type { FormularioReseña } from '@/types/review';

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          size: string;
          callback: (token: string) => void;
          'error-callback': () => void;
          'expired-callback': () => void;
        }
      ) => string;
      execute: (widgetId: string) => void;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

interface ReviewModalProps {
  abierta: boolean;
  onCerrar: () => void;
  onExito?: () => void;
}

export function ReviewModal({ abierta, onCerrar, onExito }: ReviewModalProps) {
  const [form, setForm] = React.useState<FormularioReseña>({
    nombre: '',
    correo: '',
    calificacion: 0,
    comentario: '',
    consentimiento: false,
    token: '',
  });
  const [errores, setErrores] = React.useState<Record<string, string>>({});
  const [enviando, setEnviando] = React.useState(false);
  const [enviado, setEnviado] = React.useState(false);
  const [turnstileError, setTurnstileError] = React.useState(false);
  const [turnstileListo, setTurnstileListo] = React.useState(false);
  const [mensajeServidor, setMensajeServidor] = React.useState<{
    texto: string;
    tipo: 'exito' | 'pendiente' | 'error';
  } | null>(null);

  const widgetIdRef = React.useRef<string | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const scriptCargadoRef = React.useRef(false);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const validarEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const formularioValido = (): boolean => {
    const valido =
      !!form.nombre.trim() &&
      !!form.correo.trim() &&
      validarEmail(form.correo) &&
      form.calificacion >= 1 &&
      form.calificacion <= 5 &&
      !!form.comentario.trim() &&
      form.consentimiento &&
      !!form.token;
    return valido;
  };

  const validar = (): boolean => {
    const nuevos: Record<string, string> = {};

    if (!form.nombre.trim()) nuevos.nombre = 'El nombre es obligatorio.';
    if (!form.correo.trim()) nuevos.correo = 'El correo es obligatorio.';
    else if (!validarEmail(form.correo)) nuevos.correo = 'Ingresá un correo válido.';
    if (!form.calificacion || form.calificacion < 1 || form.calificacion > 5)
      nuevos.calificacion = 'Seleccioná una calificación de 1 a 5 estrellas.';
    if (!form.comentario.trim()) nuevos.comentario = 'El comentario es obligatorio.';
    if (!form.consentimiento)
      nuevos.consentimiento = 'Debés aceptar publicar tu nombre y comentario.';
    if (!form.token)
      nuevos.token = 'Completá la verificación de Turnstile.';

    setErrores(nuevos);
    return Object.keys(nuevos).length === 0;
  };

  const limpiarIntervalo = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const eliminarWidget = () => {
    if (window.turnstile && widgetIdRef.current !== null) {
      try {
        window.turnstile.remove(widgetIdRef.current);
      } catch {
        // widget ya eliminado
      }
      widgetIdRef.current = null;
    }
    setTurnstileListo(false);
    setTurnstileError(false);
    setForm((prev) => ({ ...prev, token: '' }));
  };

  // Cargar script de Turnstile una sola vez
  React.useEffect(() => {
    if (scriptCargadoRef.current) return;
    if (!TURNSTILE_SITE_KEY) return;

    const scriptExistente = document.getElementById('turnstile-script');
    if (!scriptExistente) {
      const script = document.createElement('script');
      script.id = 'turnstile-script';
      script.src =
        'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        scriptCargadoRef.current = true;
      };
      document.head.appendChild(script);
    } else {
      scriptCargadoRef.current = true;
    }

    return () => {
      // No remover el script al desmontar, puede ser reutilizado
    };
  }, [TURNSTILE_SITE_KEY]);

  // Ciclo de vida del widget: inicializar al abrir, eliminar al cerrar
  React.useEffect(() => {
    if (!abierta || !TURNSTILE_SITE_KEY || !scriptCargadoRef.current) {
      limpiarIntervalo();
      eliminarWidget();
      return;
    }

    // Si ya hay un widget inicializado, no hacer nada
    if (widgetIdRef.current !== null) {
      setTurnstileListo(true);
      return;
    }

    // Esperar a que el contenedor esté montado en el DOM
    const intentarRenderizar = () => {
      const contenedor = containerRef.current;
      if (!contenedor || !window.turnstile) return;

      limpiarIntervalo();

      try {
        widgetIdRef.current = window.turnstile.render(contenedor, {
          sitekey: TURNSTILE_SITE_KEY,
          size: 'invisible',
          callback: (token: string) => {
            setForm((prev) => ({ ...prev, token }));
            setTurnstileError(false);
            setTurnstileListo(true);
          },
          'error-callback': () => {
            setTurnstileError(true);
            setTurnstileListo(false);
            setForm((prev) => ({ ...prev, token: '' }));
          },
          'expired-callback': () => {
            setTurnstileListo(false);
            setForm((prev) => ({ ...prev, token: '' }));
          },
        });
      } catch {
        setTurnstileError(true);
        setTurnstileListo(false);
      }
    };

    // Reintentar cada 100ms hasta que el contenedor esté disponible
    intervalRef.current = setInterval(intentarRenderizar, 100);
    intentarRenderizar();

    return () => {
      limpiarIntervalo();
      eliminarWidget();
    };
  }, [abierta, TURNSTILE_SITE_KEY, scriptCargadoRef.current]);

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    setEnviando(true);
    setMensajeServidor(null);

    try {
      const respuesta = await crearResena(form);

      // Siempre reiniciar Turnstile después de un intento que consuma el token
      if (window.turnstile && widgetIdRef.current !== null) {
        window.turnstile.reset(widgetIdRef.current);
      }
      setForm((prev) => ({ ...prev, token: '' }));
      setTurnstileListo(false);

      if (respuesta.success) {
        if (respuesta.estado === 'aprobada') {
          setMensajeServidor({
            texto: '¡Gracias por compartir tu experiencia! Tu reseña se publicó correctamente',
            tipo: 'exito',
          });
          setEnviado(true);
          if (onExito) onExito();
        } else if (respuesta.estado === 'pendiente') {
          setMensajeServidor({
            texto: 'Tu reseña fue recibida y está pendiente de revisión',
            tipo: 'pendiente',
          });
          setEnviado(true);
          if (onExito) onExito();
        } else {
          setMensajeServidor({
            texto: respuesta.message || 'Reseña recibida',
            tipo: 'exito',
          });
          setEnviado(true);
          if (onExito) onExito();
        }
      } else {
        // Error HTTP: conservar datos del formulario, no resetear
        if (respuesta.codigo === 409) {
          setMensajeServidor({
            texto: 'Ya enviaste una reseña recientemente. Intentá nuevamente más tarde.',
            tipo: 'error',
          });
        } else if (respuesta.error) {
          setMensajeServidor({
            texto: respuesta.error,
            tipo: 'error',
          });
          // Mostrar errores de validación de correo en el campo correspondiente
          if (respuesta.error) {
            const msg = respuesta.error;
            if (msg.toLowerCase().includes('correo') || msg.toLowerCase().includes('email')) {
              setErrores((prev) => ({
                ...prev,
                correo: msg,
              }));
            }
          }
        } else {
          setMensajeServidor({
            texto: 'No se pudo enviar la reseña. Intentá nuevamente.',
            tipo: 'error',
          });
        }
      }
    } catch {
      setMensajeServidor({
        texto: 'No se pudo enviar la reseña. Intentá nuevamente.',
        tipo: 'error',
      });
    } finally {
      setEnviando(false);
    }
  };

  const resetFormulario = () => {
    setForm({
      nombre: '',
      correo: '',
      calificacion: 0,
      comentario: '',
      consentimiento: false,
      token: '',
    });
    setErrores({});
    setTurnstileError(false);
    setTurnstileListo(false);
    setMensajeServidor(null);
    if (window.turnstile && widgetIdRef.current !== null) {
      window.turnstile.reset(widgetIdRef.current);
      widgetIdRef.current = null;
    }
  };

  if (!abierta) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-titulo-resena"
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCerrar}
      />
      {/* Panel */}
      <div
        className="relative w-full max-w-lg mx-4 p-4 bg-crema rounded-xl border border-beige shadow-lg overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 id="modal-titulo-resena" className="text-2xl font-serif font-bold text-bordo">
              Dejá tu reseña
            </h2>
            <p className="mt-1 text-sm text-inkLight">
              Tu experiencia nos ayuda a seguir mejorando.
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="text-inkLight hover:text-bordo transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {!enviado && !mensajeServidor ? (
          <form onSubmit={manejarEnvio} className="space-y-5">
            <div className="grid gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink block">
                  Nombre y apellido
                </label>
                <input
                  type="text"
                  className="block w-full px-4 py-3 text-sm border-2 border-beige rounded-sm bg-white focus:outline-none focus:border-bordo focus:ring-1 focus:ring-bordo transition-colors"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  placeholder="Micaela Pérez"
                />
                {errores.nombre && (
                  <p className="text-xs text-red-600">{errores.nombre}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-ink block">
                  Correo electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-inkLight" />
                  <input
                    type="email"
                    className="block w-full pl-9 pr-4 py-3 text-sm border-2 border-beige rounded-sm bg-white focus:outline-none focus:border-bordo focus:ring-1 focus:ring-bordo transition-colors"
                    value={form.correo}
                    onChange={(e) => setForm({ ...form, correo: e.target.value })}
                    placeholder="mica@example.com"
                  />
                </div>
                {errores.correo && (
                  <p className="text-xs text-red-600">{errores.correo}</p>
                )}
                <p className="text-xs text-inkLight">
                  Tu correo se mantiene privado y nunca se muestra públicamente.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-ink block">
                Calificación
              </label>
              <StarRating
                valor={form.calificacion}
                onChange={(v) => setForm({ ...form, calificacion: v })}
                size="lg"
              />
              {errores.calificacion && (
                <p className="text-xs text-red-600">{errores.calificacion}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-ink block">
                Tu reseña
              </label>
              <textarea
                rows={4}
                className="block w-full px-4 py-3 text-sm border-2 border-beige rounded-sm bg-white focus:outline-none focus:border-bordo focus:ring-1 focus:ring-bordo transition-colors"
                value={form.comentario}
                onChange={(e) => setForm({ ...form, comentario: e.target.value })}
                placeholder="Cuéntanos tu experiencia en Rose Studio..."
              />
              {errores.comentario && (
                <p className="text-xs text-red-600">{errores.comentario}</p>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="consentimiento"
                checked={form.consentimiento}
                onChange={(e) =>
                  setForm({ ...form, consentimiento: e.target.checked })
                }
                className="w-4 h-4 text-bordo border-beige rounded bg-white focus:ring-bordo"
              />
              <label
                htmlFor="consentimiento"
                className="text-sm text-ink leading-relaxed cursor-pointer"
              >
                Acepto que mi nombre y comentario se publiquen públicamente.
                <span className="text-bordo font-medium"> (Tu correo no se muestra)</span>
              </label>
              {errores.consentimiento && (
                <p className="text-xs text-red-600 ml-1 mt-0.5">
                  {errores.consentimiento}
                </p>
              )}
            </div>

            {/* Widget de Cloudflare Turnstile */}
            <div
              ref={containerRef}
              id="turnstile-widget"
              className="flex justify-center mb-2"
            />
            {turnstileError && (
              <p className="text-xs text-red-600 text-center">
                Error de verificación. Intentá nuevamente.
              </p>
            )}
            {!turnstileListo && !turnstileError && TURNSTILE_SITE_KEY && (
              <p className="text-xs text-inkLight text-center">
                Verificando...
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={enviando}
              className="w-full"
              disabled={enviando || !formularioValido() || !TURNSTILE_SITE_KEY}
            >
              Publicar reseña
            </Button>

            {!TURNSTILE_SITE_KEY ? (
              <p className="text-xs text-inkLight text-center mt-2">
                ⚠ Configurá VITE_TURNSTILE_SITE_KEY para habilitar el envío.
              </p>
            ) : null}
          </form>
        ) : (
          <>
            {/* Mensaje del servidor (éxito, pendiente o error) */}
            <div className="text-center py-8">
              {mensajeServidor && mensajeServidor.tipo === 'exito' && (
                <>
                  <div className="w-16 h-16 rounded-full bg-oliva flex items-center justify-center mx-auto mb-4">
                    <StarIcon className="w-8 h-8 text-crema" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-bordo mb-2">
                    ¡Gracias por compartir tu experiencia!
                  </h3>
                  <p className="text-sm text-inkLight">
                    {mensajeServidor.texto}
                  </p>
                </>
              )}
              {mensajeServidor && mensajeServidor.tipo === 'pendiente' && (
                <>
                  <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto mb-4">
                    <StarIcon className="w-8 h-8 text-oliva" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-bordo mb-2">
                    Reseña recibida
                  </h3>
                  <p className="text-sm text-inkLight">
                    {mensajeServidor.texto}
                  </p>
                </>
              )}
              {mensajeServidor && mensajeServidor.tipo === 'error' && (
                <>
                  <div className="w-16 h-16 rounded-full bg-beige flex items-center justify-center mx-auto mb-4">
                    <StarIcon className="w-8 h-8 text-inkLight" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-bordo mb-2">
                    No se pudo enviar
                  </h3>
                  <p className="text-sm text-inkLight">
                    {mensajeServidor.texto}
                  </p>
                </>
              )}
              {!mensajeServidor && enviado && (
                <>
                  <div className="w-16 h-16 rounded-full bg-oliva flex items-center justify-center mx-auto mb-4">
                    <StarIcon className="w-8 h-8 text-crema" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-bordo mb-2">
                    ¡Gracias por tu reseña!
                  </h3>
                  <p className="text-sm text-inkLight">
                    Tu reseña ha sido enviada y quedará pendiente de aprobación
                    antes de publicarse.
                  </p>
                </>
              )}
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  setEnviado(false);
                  setMensajeServidor(null);
                  resetFormulario();
                  onCerrar();
                }}
              >
                Cerrar
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
