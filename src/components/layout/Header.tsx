export default function Header() {
  const NAV_LINKS = [
    { href: '#catalogo', label: 'Catálogo' },
    { href: '#sobre', label: 'Sobre mí' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-beige/60 bg-crema/90 backdrop-blur-md supports-[backdrop-filter]:bg-crema/80 transition-normal">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.png`}
              alt="Rose Studio Agenda"
              className="h-9 w-auto rounded-sm shadow-sm"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-ink">
              Rose<span className="text-bordo">Studio</span>
            </span>
          </a>

          {/* Desktop nav + botón (oculto en móvil) */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-inkLight transition-fast hover:text-bordo"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.yaturno.com/c/rose-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Reservá tu turno
            </a>
          </nav>

          {/* Móvil: solo botón Reservá tu turno (sin menú hamburguesa) */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="https://www.yaturno.com/c/rose-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm px-4 py-2 text-xs"
            >
              Reservá tu turno
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
