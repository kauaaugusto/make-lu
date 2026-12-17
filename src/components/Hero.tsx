import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden bg-cream pt-[76px]">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-[1380px] lg:grid-cols-[0.84fr_1.16fr]">
        <div className="relative z-10 flex flex-col justify-between px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <div className="max-w-[650px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-rose"
            >
              <span className="h-px w-10 bg-rose" />
              MakeLu · Piracaia-SP
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-[clamp(3.4rem,8vw,7.8rem)] leading-[0.86] tracking-[-0.065em] text-ink"
            >
              Maquiagem e cosméticos para <em className="font-normal text-rose">elevar</em> sua autoestima.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-10 flex flex-col gap-7 border-t border-ink/20 pt-7 sm:flex-row sm:items-end sm:justify-between"
          >
            <p className="max-w-[420px] text-sm leading-6 text-ink/70 sm:text-base">
              Varejo e atacado em Piracaia - SP. Conheça os produtos, acompanhe as novidades e converse diretamente com a loja.
            </p>
            <a
              href="#produtos"
              className="group inline-flex w-fit items-center gap-3 bg-ink px-5 py-4 text-sm font-bold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-rose"
            >
              Conhecer produtos
              <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-[68vh] overflow-hidden lg:min-h-full"
        >
          <img
            src="/images/makelu-03.jpg"
            alt="Unhas em destaque em uma publicação real da Makelu"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
          <div className="absolute bottom-6 right-6 bg-butter px-5 py-4 text-ink sm:bottom-10 sm:right-10">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.18em]">Varejo & atacado</p>
            <p className="mt-1 font-display text-xl">Makelu · Piracaia</p>
          </div>
          <a
            href="https://www.instagram.com/lojamakelu/"
            target="_blank"
            rel="noreferrer"
            className="absolute left-6 top-6 inline-flex items-center gap-2 bg-cream/95 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-butter sm:left-10 sm:top-10"
          >
            Ver Instagram <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
