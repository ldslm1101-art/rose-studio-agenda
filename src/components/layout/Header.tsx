import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#sobre', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-ivory/90 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/80 transition-all duration-300 ease-out">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between gap-6">
          {/* Logo - imagen sola, sin texto duplicado junto al logotipo */}
          <a href="#" className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.png`}
              alt="Rose Studio Agenda"
              className="h-9 w-auto rounded-sm shadow-sm"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-ink">
              Rose<span className="text-rose-dusty">Studio</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-inkLight transition-colors hover:text-rose-dusty"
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

          {/* Mobile toggle */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 text-ink hover:bg-rose-pale rounded-sm transition-colors"
            aria-label="Abrir menú"
            onClick={() => setIsMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          aria-hidden="true"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      <nav
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ivory transform transition-transform duration-300 ease-out ${
          isMobileOpen ? 'translate-y-0' : 'translate-y-full'
        } sm:hidden`}
        aria-label="Menú móvil"
      >
        <div className="container mx-auto px-4 py-6 flex flex-col gap-1">
          <button
            className="flex items-center justify-between px-4 py-3 text-left text-ink font-medium hover:bg-rose-pale rounded-md transition-colors"
            onClick={() => setIsMobileOpen(false)}
          >
            <span>Menú</span>
            <X className="h-5 w-5" />
          </button>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-4 py-3 text-left text-sm font-medium text-inkLight hover:bg-rose-pale hover:text-rose-dusty rounded-md transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.yaturno.com/c/rose-studio"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 btn btn-primary btn-lg btn-full"
            onClick={() => setIsMobileOpen(false)}
          >
            Reservá tu turno
          </a>
        </div>
        <div className="px-4 py-4 grid grid-cols-2 gap-4 text-center">
          <a
            href="https://www.instagram.com/rose.studio.23"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-sm"
          >
            <span className="text-rose-dusty">📸</span>
            <span>Instagram</span>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61550964483883&mibextid=wwXIfr&rdid=cCzpzsmeag7TivnV&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ELqXuZTrf%2F%3Fmibextid%3DwwXIfr#"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 text-sm"
          >
            <span className="text-rose-dusty">📘</span>
            <span>Facebook</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
