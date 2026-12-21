export default function Sobre() {
  return (
    <section id="sobre" className="section bg-rose-pale">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-border">
            <img
              src="/assets/trabajadora.png"
              alt="Interior de Rose Studio Agenda"
              className="w-full h-auto object-cover aspect-[4/3] lg:aspect-none"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              Sobre <span className="text-rose-dusty">mí</span>
            </h2>
            <p className="text-lg text-inkLight leading-relaxed">
              Soy una esteticista profesional con experiencia en el cuidado de
              cejas, pestañas y tratamientos faciales. Mi objetivo es brindar un
              servicio de calidad con atención personalizada.
            </p>
            <p className="text-lg text-inkLight leading-relaxed">
              Rose Studio Agenda es un estudio de estética profesional en
              Mendoza, dedicado al cuidado de cejas, pestañas y tratamientos
              faciales con atención personalizada y productos de calidad.
            </p>
            <p className="text-lg text-inkLight leading-relaxed">
              Trabajamos con turnos previos para garantizarte el tiempo y la
              tranquilidad que mereces. Reservá tu turno a través de YaTurno.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
