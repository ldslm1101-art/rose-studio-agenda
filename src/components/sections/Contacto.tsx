export default function Contacto() {
  return (
    <section id="contacto" className="bg-crema pt-[clamp(0.75rem,1.5vw,1rem)] lg:pt-[clamp(1rem,2vw,1.25rem)] pb-[clamp(2.5rem,5vw,4rem)]">
      <div className="container mx-auto px-4">
        <div className="section-header mb-8 lg:mb-10 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-left text-bordo">
            Contacto &amp; <span className="text-oliva">Ubicación</span>
          </h2>
          <p className="text-lg text-inkLight max-w-[60ch] text-left">
            Estamos en Chile 4868, Villa Nueva, Guaymallén, Mendoza. Atendemos solo con turno
            previo. Para reservar, hacé clic abajo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Columna 1: Información de contacto y datos del establecimiento */}
          <div className="lg:col-span-6 space-y-6">
            <div className="card p-6">
              <h4 className="font-serif text-xl font-bold text-bordo mb-4">Información del establecimiento</h4>
              <ul className="space-y-5">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-beige flex items-center justify-center text-oliva text-xs">
                    🕘
                  </span>
                  <div>
                    <p className="text-xs text-inkLight uppercase tracking-wider">Horarios</p>
                    <p className="text-sm text-ink">Lunes a Sábado: 9:00-12:00 · 15:00-19:00</p>
                    <p className="text-xs text-inkLight">Domingo: cerrado</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-beige flex items-center justify-center text-oliva text-xs">
                    📍
                  </span>
                  <div>
                    <p className="text-xs text-inkLight uppercase tracking-wider">Dirección</p>
                    <p className="text-sm text-ink">Chile 4868, Villa Nueva, Guaymallén, Mendoza</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-beige flex items-center justify-center text-oliva text-xs">
                    📱
                  </span>
                  <div>
                    <p className="text-xs text-inkLight uppercase tracking-wider">WhatsApp</p>
                    <a
                      href="https://wa.me/5492614711034"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-bordo hover:text-oliva transition-fast"
                    >
                      +54 9 261 471 1034
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-beige flex items-center justify-center text-oliva text-xs">
                    📸
                  </span>
                  <div>
                    <p className="text-xs text-inkLight uppercase tracking-wider">Instagram</p>
                    <a
                      href="https://www.instagram.com/rose.studio.23"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-bordo hover:text-oliva transition-fast"
                    >
                      @rose.studio.23
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-beige flex items-center justify-center text-oliva text-xs">
                    📘
                  </span>
                  <div>
                    <p className="text-xs text-inkLight uppercase tracking-wider">Facebook</p>
                    <a
                      href="https://www.facebook.com/profile.php?id=61550964483883&mibextid=wwXIfr&rdid=cCzpzsmeag7TivnV&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ELqXuZTrf%2F%3Fmibextid%3DwwXIfr#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-bordo hover:text-oliva transition-fast"
                    >
                      Facebook
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card p-6">
              <h4 className="font-serif text-xl font-bold text-bordo mb-4">Reservá tu turno</h4>
              <p className="text-sm text-inkLight mb-6">
                Reservá tu turno online a través de YaTurno. Te confirmaremos
                disponibilidad por WhatsApp.
              </p>
              <a
                href="https://www.yaturno.com/c/rose-studio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-bordo text-crema px-8 py-3 rounded-sm font-medium hover:bg-oliva transition-colors w-full md:w-auto"
              >
                Ir a YaTurno
              </a>
            </div>
          </div>

          {/* Columna 2: Mapa de ubicación */}
          <div className="lg:col-span-6">
            <div className="h-[400px] rounded-xl overflow-hidden shadow-sm border border-beige">
              <iframe
                src="https://www.google.com/maps?q=Chile+4868,+Villa+Nueva,+Guaymall%C3%A9n,+Mendoza&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Rosé Studio - Chile 4868, Villa Nueva, Guaymallén, Mendoza"
              />
            </div>
            <p className="mt-3 text-center">
              <a
                href="https://www.google.com/maps/search/Chile+4868,+Villa+Nueva,+Guaymall%C3%A9n,+Mendoza"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-bordo hover:text-oliva transition-fast underline underline-offset-2"
              >
                Abrir ubicación en Google Maps
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
