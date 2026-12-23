export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bordo text-crema">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4 lg:grid-cols-4">
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <img
                src={`${import.meta.env.BASE_URL}assets/logo.png`}
                alt="Rosé Studio"
                className="h-8 w-auto rounded-sm shadow-sm"
              />
              <span className="font-serif text-xl font-bold tracking-tight text-crema">
                Rosé<span className="text-beige">Studio</span>
              </span>
            </a>
            <p className="text-sm text-crema/80 leading-relaxed max-w-xs">
              Centro de estética en Mendoza. Realzá tu belleza natural con
              tratamientos profesionales y atención personalizada.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="font-serif text-base font-bold text-crema tracking-tight mb-6">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#catalogo"
                  className="text-sm text-crema/80 hover:text-beige transition-fast"
                >
                  Catálogo
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="text-sm text-crema/80 hover:text-beige transition-fast"
                >
                  Sobre mí
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="text-sm text-crema/80 hover:text-beige transition-fast"
                >
                  Contacto
                </a>
              </li>
              <li>
                <a
                  href="https://www.yaturno.com/c/rose-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-beige hover:text-crema transition-fast underline underline-offset-2"
                >
                  Reservá tu turno
                </a>
              </li>
            </ul>
          </div>

          {/* Redes sociales */}
          <div>
            <h4 className="font-serif text-base font-bold text-crema tracking-tight mb-6">Síganos</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/rose.studio.23"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#5A2C37] flex items-center justify-center text-crema hover:bg-oliva transition-colors text-[16px]"
              >
                📸
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61550964483883&mibextid=wwXIfr&rdid=cCzpzsmeag7TivnV&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ELqXuZTrf%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#5A2C37] flex items-center justify-center text-crema hover:bg-oliva transition-colors text-[16px]"
              >
                📘
              </a>
              <a
                href="https://wa.me/5492614711034"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#5A2C37] flex items-center justify-center text-crema hover:bg-oliva transition-colors text-[16px]"
              >
                📱
              </a>
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-serif text-base font-bold text-crema tracking-tight mb-6">Contacto</h4>
            <ul className="space-y-3 text-sm text-crema/80">
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">📍</span>
                <span>Calle Chile, Villa Nueva, Guaymallén, Mendoza</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">🕘</span>
                <span>
                  Lunes a Sábado: 9:00-12:00 · 15:00-19:00
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">🕘</span>
                <span className="text-xs">Domingo: cerrado</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">📱</span>
                <a
                  href="https://wa.me/5492614711034"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-beige hover:text-crema transition-fast underline underline-offset-2"
                >
                  +54 9 261 471 1034
                </a>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">📸</span>
                <a
                  href="https://www.instagram.com/rose.studio.23"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-beige hover:text-crema transition-fast underline underline-offset-2"
                >
                  @rose.studio.23
                </a>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 text-[14px]">📘</span>
                <a
                  href="https://www.facebook.com/profile.php?id=61550964483883&mibextid=wwXIfr&rdid=cCzpzsmeag7TivnV&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ELqXuZTrf%2F%3Fmibextid%3DwwXIfr#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-beige hover:text-crema transition-fast underline underline-offset-2"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#5A2C37] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-crema/50">
          <p>© {year} Rosé Studio. Todos los derechos reservados.</p>
          <p>Diseñado con <span className="text-beige">❤</span> en Mendoza.</p>
        </div>
      </div>
    </footer>
  );
}
