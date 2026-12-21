export default function Hero() {
  return (
    <section className="relative pt-10 pb-[clamp(0.75rem,1.5vw,1rem)] lg:pt-12 lg:pb-[clamp(1rem,2vw,1.25rem)] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="space-y-5 lg:space-y-7">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.15em] uppercase bg-rose-pale/50 text-rose-dusty">
              Rose Studio Agenda · Estética profesional
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-[clamp(2.5rem,7vw,4.5rem)] font-serif font-semibold leading-[1.2] tracking-tight text-ink">
              Belleza que
            </h1>
            <span className="text-3xl md:text-4xl lg:text-[clamp(2.5rem,7vw,4.5rem)] font-serif tracking-[0.05em] text-rose-dusty leading-[1.2]">
              respira autenticidad
            </span>
            <p className="text-base text-inkLight leading-relaxed max-w-lg">
              Cejas, pestañas y tratamientos faciales en un espacio diseñado
              para que te sientas tú.
            </p>
            <a
              href="https://www.yaturno.com/c/rose-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              Reservá tu turno
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-rose-pale/40 rounded-2xl blur-[80px]" />
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-lg">
              <img
                src={`${import.meta.env.BASE_URL}assets/trabajadora.png`}
                alt="Espacio de Rose Studio Agenda"
                className="w-full h-auto object-cover aspect-[3/4] lg:aspect-none max-h-[560px] lg:max-h-[500px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
