import * as React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  valor: number;
  max?: number;
  readonly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onChange?: (valor: number) => void;
  className?: string;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function StarRating({
  valor,
  max = 5,
  readonly = false,
  size = 'md',
  onChange,
  className,
}: StarRatingProps) {
  const [valorSeleccionado, setValorSeleccionado] = React.useState(valor);

  const manejarSeleccion = (nuevoValor: number) => {
    setValorSeleccionado(nuevoValor);
    if (!readonly && onChange) onChange(nuevoValor);
  };

  return (
    <div
      className={`flex items-center gap-1 ${className ?? ''}`}
      role="radiogroup"
      aria-label="Calificación de estrellas"
    >
      {Array.from({ length: max }).map((_, i) => {
        const estrella = i + 1;
        const seleccionado = estrella <= valorSeleccionado;
        const claseBase = `transition-colors duration-200 cursor-pointer ${SIZE_CLASSES[size]}`;
        const claseColor = seleccionado
          ? 'text-[#F5C518] fill-[#F5C518]'
          : 'text-[#ECE2D7] fill-[#ECE2D7] hover:text-[#F5C518] hover:fill-[#F5C518]';

        return (
          <button
            key={estrella}
            type="button"
            onClick={() => manejarSeleccion(estrella)}
            onMouseEnter={() => setValorSeleccionado(estrella)}
            onMouseLeave={() => setValorSeleccionado(valor)}
            aria-label={`${estrella} estrella${estrella > 1 ? 's' : ''}`}
            aria-checked={seleccionado || estrella <= valor}
            className={`${claseBase} ${claseColor} ${readonly ? '' : 'active:scale-95'}`}
            disabled={readonly}
          >
            <Star />
          </button>
        );
      })}
    </div>
  );
}

interface DisplayRatingProps {
  valor: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function DisplayStarRating({
  valor,
  max = 5,
  size = 'md',
  className,
}: DisplayRatingProps) {
  const entero = Math.floor(valor);
  const decimal = valor - entero;

  return (
    <div className={`flex items-center gap-1 ${className ?? ''}`}>
      {Array.from({ length: max }).map((_, i) => {
        const estrella = i + 1;
        if (estrella <= entero) {
          return (
            <button
              key={estrella}
              type="button"
              disabled
              className={`${SIZE_CLASSES[size]} text-[#F5C518] fill-[#F5C518]`}
            >
              <Star />
            </button>
          );
        }
        if (estrella === entero + 1 && decimal > 0) {
          return (
            <button
              key={estrella}
              type="button"
              disabled
              className={`${SIZE_CLASSES[size]} relative text-[#F5C518] fill-[#F5C518]`}
            >
              <Star className="absolute inset-0 fill-[#F5C518]" />
              <Star
                className="absolute inset-0 fill-[#ECE2D7]"
                style={{
                  clipPath: `inset(0 ${100 - decimal * 100}% 0 0)`,
                }}
              />
            </button>
          );
        }
        return (
          <button
            key={estrella}
            type="button"
            disabled
            className={`${SIZE_CLASSES[size]} text-[#ECE2D7] fill-[#ECE2D7]`}
          >
            <Star />
          </button>
        );
      })}
    </div>
  );
}
