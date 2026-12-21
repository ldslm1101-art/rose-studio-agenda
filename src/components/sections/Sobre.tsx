export default function Sobre() {
  return (
    <section id="sobre" className="bg-beige pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative rounded-xl overflow-hidden border border-beige shadow-sm">
            <img
              src={`${import.meta.env.BASE_URL}assets/trabajadora.png`}
              alt="Mica - fundadora de Rose Studio Agenda"
              className="w-full h-auto object-cover aspect-[4/5] lg:aspect-none"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-bordo">
              ¿Quién está detrás de <span className="text-oliva">Rose Studio?</span>
            </h2>
            <p className="text-lg text-inkLight leading-relaxed">
              Soy Mica, técnica en el área de salud, lashista, lamimaker y
              cosmetóloga. Me apasionan la estética y el bienestar integral.
            </p>
            <p className="text-lg text-inkLight leading-relaxed">
              Fundé Rosé Studio para ofrecer un espacio de atención en el que
              cada persona pueda sentirse cómoda, segura y cuidada.
            </p>
            <p className="text-lg text-inkLight leading-relaxed">
              Mi trabajo se basa en la atención personalizada, la dedicación,
              el cuidado de los detalles y la elección de productos de calidad.
            </p>
            <p className="text-lg text-inkLight leading-relaxed">
              Busco brindar una experiencia agradable que respete el estilo y la
              personalidad de cada cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
