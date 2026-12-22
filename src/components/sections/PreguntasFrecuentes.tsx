import * as React from 'react';
import { ChevronDown as ChevronOpen, ChevronUp as ChevronClosed } from 'lucide-react';

interface Pregunta {
  id: number;
  pregunta: string;
  respuesta: string;
}

const PREGUNTAS: Pregunta[] = [
  {
    id: 1,
    pregunta: '¿Cómo puedo reservar un turno?',
    respuesta:
      'Podés reservar tu turno de manera fácil y rápida a través de nuestra página de YaTurno o enviándonos un mensaje por WhatsApp. ¡Estaremos encantadas de ayudarte!',
  },
  {
    id: 2,
    pregunta: '¿Es necesario reservar con anticipación?',
    respuesta:
      '¡Sí! Trabajamos con turnos programados, por lo que te recomendamos reservar con al menos 48 horas de anticipación, sujeto a disponibilidad.',
  },
  {
    id: 3,
    pregunta: '¿Se necesita una seña para confirmar el turno?',
    respuesta:
      'Sí. Para confirmar tu reserva solicitamos una seña del 30% del valor del servicio, que se descontará del importe total al momento de realizar el tratamiento. El turno quedará confirmado una vez acreditado el pago.',
  },
  {
    id: 4,
    pregunta: '¿Qué medios de pago se aceptan?',
    respuesta: 'Aceptamos pagos en efectivo y transferencia bancaria.',
  },
  {
    id: 5,
    pregunta: '¿Cómo puedo cancelar o reprogramar mi turno?',
    respuesta:
      'Para cancelar o modificar tu turno, deberás comunicarte por WhatsApp con un mínimo de 24 horas de anticipación. Las cancelaciones o modificaciones fuera de ese plazo implican la pérdida de la seña abonada.',
  },
  {
    id: 6,
    pregunta: '¿Qué sucede si necesito cancelar o reprogramar por una emergencia?',
    respuesta:
      'Entendemos que pueden surgir imprevistos. Si tenés una situación de fuerza mayor, enfermedad o emergencia, te pedimos que nos contactes por WhatsApp lo antes posible para evaluar tu situación y encontrar la mejor solución. Cada caso será considerado de manera particular.',
  },
  {
    id: 7,
    pregunta: '¿Qué sucede si Rosé Studio necesita cancelar o modificar mi turno?',
    respuesta:
      'Si por algún imprevisto necesitamos cancelar tu turno, podrás elegir entre reprogramarlo para otra fecha disponible o solicitar el reintegro total de la seña abonada. Tu tranquilidad y confianza son muy importantes para nosotras.',
  },
  {
    id: 8,
    pregunta: '¿Dónde está ubicado Rosé Studio?',
    respuesta:
      'Nos encontramos en Villa Nueva, Guaymallén, Mendoza. La dirección exacta se comparte al momento de confirmar tu reserva.',
  },
  {
    id: 9,
    pregunta: '¿Cómo puedo ponerme en contacto con el estudio?',
    respuesta:
      'Podés comunicarte con nosotras a través de nuestros canales oficiales: Instagram, Facebook y WhatsApp. ¡Será un placer acompañarte en tu experiencia Rosé Studio!',
  },
];

export default function PreguntasFrecuentes() {
  const [abierta, setAbierta] = React.useState<number | null>(null);

  const toggle = (id: number) => {
    setAbierta(abierta === id ? null : id);
  };

  return (
    <section
      id="preguntas-frecuentes"
      className="bg-beige pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]"
    >
      <div className="container mx-auto px-4">
        <div className="section-header mb-10 lg:mb-14 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-bordo mb-4">
            Preguntas <span className="text-oliva">frecuentes</span>
          </h2>
          <p className="text-lg text-inkLight max-w-[60ch] mx-auto">
            Si tenés alguna duda que no esté acá, escribénos por WhatsApp o
            por Instagram y te respondemos a la brevedad.
          </p>
        </div>

        <div className="space-y-3 lg:space-y-4 max-w-2xl mx-auto">
          {PREGUNTAS.map((p) => {
            const esAbierta = abierta === p.id;
            return (
              <article
                key={p.id}
                className="card overflow-hidden transition-normal"
              >
                <button
                  onClick={() => toggle(p.id)}
                  aria-expanded={esAbierta}
                  aria-controls={`faq-respuesta-${p.id}`}
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-bordo focus:ring-offset-2 rounded-sm"
                >
                  <h3
                    className="font-serif text-lg font-semibold text-bordo leading-tight"
                  >
                    {p.pregunta}
                  </h3>
                  {esAbierta ? (
                    <ChevronOpen className="w-5 h-5 text-oliva transition-transform transform rotate-180" />
                  ) : (
                    <ChevronClosed className="w-5 h-5 text-oliva transition-transform" />
                  )}
                </button>
                <div
                  id={`faq-respuesta-${p.id}`}
                  hidden={!esAbierta}
                  className="px-6 pb-4"
                >
                  <p className="text-sm text-inkLight leading-relaxed">
                    {p.respuesta}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
