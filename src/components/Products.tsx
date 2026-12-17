import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

const products = [
  {
    title: 'Acessórios',
    text: 'Detalhes que completam o look e dão personalidade ao dia a dia.',
    image: '/images/makelu-01.jpg',
    alt: 'Colar e pingente em publicação real da Makelu',
    link: 'https://www.instagram.com/p/DcCLgXzDzP0/',
    className: 'lg:col-span-7',
  },
  {
    title: 'Produtos para cabelo',
    text: 'Novidades para cuidar e finalizar os cabelos com praticidade.',
    image: '/images/makelu-05.jpg',
    alt: 'Produtos para cabelo em publicação real da Makelu',
    link: 'https://www.instagram.com/p/DaF-4dYOYT8/',
    className: 'lg:col-span-5 lg:mt-32',
  },
  {
    title: 'Novidades',
    text: 'Acompanhe os lançamentos e escolhas especiais compartilhadas pela loja.',
    image: '/images/makelu-06.jpg',
    alt: 'Novidade de beleza em publicação real da Makelu',
    link: 'https://www.instagram.com/p/DaDW-pBx4Bv/',
    className: 'lg:col-span-5',
  },
]

export function Products() {
  return (
    <section id="produtos" className="bg-cream px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-rose">Seleção da Makelu</p>
            <h2 className="max-w-[760px] font-display text-[clamp(3rem,7vw,6.8rem)] leading-[0.91] tracking-[-0.055em] text-ink">
              Beleza em <em className="font-normal text-rose">detalhes.</em>
            </h2>
          </div>
          <p className="max-w-[520px] text-base leading-7 text-ink/65 lg:justify-self-end">
            Maquiagem, cosméticos e itens especiais aparecem na rotina da Makelu. Veja o que está em destaque no perfil oficial da loja.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20">
          {products.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={product.className}
            >
              <a
                href={product.link}
                target="_blank"
                rel="noreferrer"
                className="group block"
                aria-label={`Ver ${product.title} no Instagram da Makelu`}
              >
                <div className={`overflow-hidden ${index === 1 ? 'aspect-[4/5]' : 'aspect-[5/4]'}`}>
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between border-t border-ink/20 pt-5">
                  <div>
                    <h3 className="font-display text-3xl text-ink">{product.title}</h3>
                    <p className="mt-2 max-w-[420px] text-sm leading-6 text-ink/60">{product.text}</p>
                  </div>
                  <ArrowUpRight className="mt-1 shrink-0 text-rose transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
