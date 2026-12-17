import { Camera, MapPin } from 'lucide-react'
import { BrandMark } from './BrandMark'

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-16 text-cream sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-12 border-b border-cream/20 pb-14 lg:grid-cols-[1fr_0.65fr_0.65fr]">
          <div>
            <BrandMark light />
            <p className="mt-5 max-w-[380px] text-sm leading-6 text-cream/55">
              Loja de maquiagem e cosméticos, com atendimento em varejo e atacado em Piracaia - SP.
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-butter">Navegação</p>
            <div className="grid grid-cols-2 gap-3 text-sm text-cream/65">
              <a href="#inicio" className="hover:text-butter">Início</a>
              <a href="#produtos" className="hover:text-butter">Produtos</a>
              <a href="#sobre" className="hover:text-butter">A loja</a>
              <a href="#diferenciais" className="hover:text-butter">Diferenciais</a>
              <a href="#contato" className="hover:text-butter">Contato</a>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-butter">Contato</p>
            <a
              href="https://www.instagram.com/lojamakelu/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-cream/65 hover:text-butter"
            >
              <Camera size={18} /> @lojamakelu
            </a>
            <div className="mt-4 flex items-start gap-3 text-sm leading-6 text-cream/65">
              <MapPin size={18} className="mt-1 shrink-0" />
              <span>R. Mal. Deodoro, 178 - Centro<br />Piracaia - SP</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Makelu. Todos os direitos reservados.</p>
          <p>Maquiagem · Cosméticos · Beleza</p>
        </div>
      </div>
    </footer>
  )
}
