import { ArrowUpRight } from 'lucide-react'

export function Conversion() {
  return (
    <section id="contato" className="bg-butter px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1380px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-ink/60">Fale com a Makelu</p>
            <h2 className="max-w-[900px] font-display text-[clamp(3.5rem,8vw,8.2rem)] leading-[0.84] tracking-[-0.065em] text-ink">
              Quer ver o que chegou por <em className="font-normal text-rose">lá?</em>
            </h2>
          </div>
          <div className="lg:pb-3">
            <p className="mb-7 max-w-[480px] text-base leading-7 text-ink/65">
              Entre no Instagram oficial da Makelu para consultar produtos, novidades e atendimento.
            </p>
            <a
              href="https://www.instagram.com/lojamakelu/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 bg-ink px-6 py-5 text-sm font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-rose"
            >
              Visitar Instagram
              <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
