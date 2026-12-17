import { MapPin } from 'lucide-react'

export function About() {
  return (
    <section id="sobre" className="bg-ink px-5 py-24 text-cream sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1380px] gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="relative">
          <img
            src="/images/makelu-02.jpg"
            alt="Pulseiras douradas em publicação real da Makelu"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="absolute -bottom-5 right-5 bg-butter px-5 py-4 text-ink sm:-right-5">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em]">Makelu</p>
            <p className="mt-1 font-display text-xl">Elevando sua autoestima</p>
          </div>
        </div>

        <div className="lg:pl-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-butter">A loja</p>
          <h2 className="font-display text-[clamp(3.2rem,6vw,6.2rem)] leading-[0.9] tracking-[-0.055em]">
            Uma loja de beleza com <em className="font-normal text-butter">personalidade.</em>
          </h2>
          <div className="mt-10 max-w-[560px] space-y-5 text-base leading-7 text-cream/70">
            <p>
              A Makelu é uma loja de maquiagem e cosméticos em Piracaia - SP, com opções para varejo e atacado.
            </p>
            <p>
              A marca apresenta uma proposta simples e direta: elevar a autoestima com escolhas de beleza que acompanham o seu jeito.
            </p>
          </div>
          <div className="mt-10 flex items-start gap-3 border-t border-cream/20 pt-6">
            <MapPin size={20} className="mt-1 shrink-0 text-butter" />
            <p className="text-sm leading-6 text-cream/70">
              R. Mal. Deodoro, 178 - Centro
              <br />
              Piracaia - SP
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
