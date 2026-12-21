import * as React from 'react';
import { X, Mail, Star as StarIcon } from 'lucide-react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        selector: string | HTMLElement,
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
import { StarRating } from '@/components/ui/StarRating';
import { Button } from '@/components/ui/Button';
import { crearResena } from '@/services/reviewService';
import type { FormularioReseña } from '@/types/review';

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
  const widgetRef = React.useRef<string | null>(null);

  const validarEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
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

  // Inicializar Turnstile cuando el modal se abre
  React.useEffect(() => {
    if (!abierta || !TURNSTILE_SITE_KEY) return;

    // Cargar script de Turnstile si no está cargado
    if (!document.getElementById('turnstile-script')) {
      const script = document.createElement('script');
      script.id = 'turnstile-script';
      script.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const renderTurnstile = () => {
      if (window.turnstile && widgetRef.current === null) {
        widgetRef.current = window.turnstile.render('turnstile-widget', {
          sitekey: TURNSTILE_SITE_KEY,
          size: 'invisible',
          callback: (token: string) => {
            setForm({ ...form, token });
            setTurnstileError(false);
          },
          'error-callback': () => {
            setTurnstileError(true);
            setForm({ ...form, token: '' });
          },
          'expired-callback': () => {
            setForm({ ...form, token: '' });
          },
        });
      }
    };

    // Esperar a que el script cargue
    const checkTurnstile = setInterval(() => {
      if (window.turnstile) {
        clearInterval(checkTurnstile);
        renderTurnstile();
      }
    }, 100);

    return () => {
      if (window.turnstile && widgetRef.current !== null) {
        window.turnstile.remove(widgetRef.current);
        widgetRef.current = null;
      }
    };
  }, [abierta, TURNSTILE_SITE_KEY]);

  const resetTurnstile = () => {
    if (window.turnstile && widgetRef.current !== null) {
      window.turnstile.reset(widgetRef.current);
    }
    setForm({ ...form, token: '' });
    setTurnstileError(false);
  };

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    // Ejecutar verificación de Turnstile antes de enviar
    if (window.turnstile && widgetRef.current !== null) {
      window.turnstile.execute(widgetRef.current);
    } else {
      setTurnstileError(true);
      return;
    }

    // Pequeña pausa para que Turnstile genere el token
    await new Promise((r) => setTimeout(r, 500));

    if (!form.token) {
      setTurnstileError(true);
      return;
    }

    setEnviando(true);
    try {
      const respuesta = await crearResena(form);
      if (respuesta.success) {
        setEnviado(true);
        if (onExito) onExito();
      } else {
        setErrores({ servidor: respuesta.error || 'No se pudo enviar la reseña.' });
      }
    } catch {
      setErrores({ servidor: 'No se pudo enviar la reseña. Intentá nuevamente.' });
    } finally {
      setEnviando(false);
      resetTurnstile();
    }
  };

  const resetFormulario = () => {
    setForm({ nombre: '', correo: '', calificacion: 0, comentario: '', consentimiento: false, token: '' });
    setErrores({});
    setTurnstileError(false);
    resetTurnstile();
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

        {!enviado ? (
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
              id="turnstile-widget"
              className="flex justify-center mb-2"
            />
            {turnstileError && (
              <p className="text-xs text-red-600 text-center">
                Verificá que no seas un robot. Intentá nuevamente.
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={enviando}
              className="w-full"
              disabled={enviando || !TURNSTILE_SITE_KEY || TURNSTILE_SITE_KEY.startsWith('REEMPLAZAR')}
            >
              Publicar reseña
            </Button>

            {!TURNSTILE_SITE_KEY || TURNSTILE_SITE_KEY.startsWith('REEMPLAZAR') ? (
              <p className="text-xs text-inkLight text-center mt-2">
                ⚠ Configurá VITE_TURNSTILE_SITE_KEY para habilitar el envío.
              </p>
            ) : null}
          </form>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-oliva flex items-center justify-center mx-auto mb-4">
              <StarIcon className="w-8 h-8 text-crema" />
            </div>
            <h3 className="text-xl font-serif font-bold text-bordo mb-2">
              ¡Gracias por tu reseña!
            </h3>
            <p className="text-sm text-inkLight">
              Tu reseña ha sido enviada y quedará pendiente de aprobación antes
              de publicarse.
            </p>
            <Button
              variant="outline"
              size="md"
              onClick={() => {
                setEnviado(false);
                resetFormulario();
                onCerrar();
              }}
            >
              Cerrar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
