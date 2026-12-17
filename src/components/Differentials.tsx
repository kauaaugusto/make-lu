const points = [
  ['01', 'Varejo & atacado', 'Opções para compras no varejo e para quem procura atendimento no atacado.'],
  ['02', 'Beleza & cosméticos', 'Uma seleção ligada ao universo de maquiagem, beleza e cuidados.'],
  ['03', 'Presença em Piracaia', 'A Makelu está presente em Piracaia - SP, com mais de uma unidade indicada no perfil oficial.'],
  ['04', 'Contato direto', 'Dúvidas e novidades podem ser consultadas diretamente pelo Instagram da loja.'],
]

export function Differentials() {
  return (
    <section id="diferenciais" className="bg-blush px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <h2 className="font-display text-[clamp(3.2rem,6vw,6.2rem)] leading-[0.9] tracking-[-0.055em] text-ink">
            Por que <em className="font-normal text-rose">Makelu?</em>
          </h2>
          <p className="max-w-[500px] text-base leading-7 text-ink/65 lg:justify-self-end">
            Informações confirmadas no perfil oficial da loja, apresentadas de forma clara.
          </p>
        </div>

        <div className="grid border-t border-ink/25 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(([number, title, text]) => (
            <article key={number} className="border-b border-ink/25 py-8 sm:border-r sm:px-7 sm:first:pl-0 lg:border-b-0 lg:px-8">
              <span className="font-display text-sm text-rose">{number}</span>
              <h3 className="mt-12 font-display text-[2rem] leading-none text-ink">{title}</h3>
              <p className="mt-5 text-sm leading-6 text-ink/60">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
