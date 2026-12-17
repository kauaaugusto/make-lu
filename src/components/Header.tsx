import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandMark } from './BrandMark'

const links = [
  ['Início', '#inicio'],
  ['Produtos', '#produtos'],
  ['A loja', '#sobre'],
  ['Diferenciais', '#diferenciais'],
  ['Contato', '#contato'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 shadow-[0_1px_0_rgba(42,32,36,.12)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="Makelu - início" onClick={closeMenu}>
          <BrandMark />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[0.78rem] font-bold uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-rose"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#produtos"
          className="hidden border-b border-ink pb-1 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-rose hover:text-rose lg:inline-flex"
        >
          Conhecer produtos
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-ink lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-cream px-5 py-5 lg:hidden" aria-label="Menu mobile">
          <div className="flex flex-col">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="border-b border-ink/10 py-4 font-display text-2xl text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
