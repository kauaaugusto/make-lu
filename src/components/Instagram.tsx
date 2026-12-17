import { ArrowUpRight, Camera } from 'lucide-react'

const posts = [
  ['makelu-01.jpg', 'https://www.instagram.com/p/DcCLgXzDzP0/'],
  ['makelu-02.jpg', 'https://www.instagram.com/p/DcEYjfduNvf/'],
  ['makelu-03.jpg', 'https://www.instagram.com/p/DbEdmq_vn9x/'],
  ['makelu-04.jpg', 'https://www.instagram.com/p/DabNqKvzgD3/'],
  ['makelu-05.jpg', 'https://www.instagram.com/p/DaF-4dYOYT8/'],
  ['makelu-06.jpg', 'https://www.instagram.com/p/DaDW-pBx4Bv/'],
]

export function Instagram() {
  return (
    <section id="instagram" className="bg-cream px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-rose">Do perfil oficial</p>
            <h2 className="font-display text-[clamp(3.2rem,6vw,6.2rem)] leading-[0.9] tracking-[-0.055em] text-ink">
              Makelu no <em className="font-normal text-rose">Instagram.</em>
            </h2>
          </div>
          <a
            href="https://www.instagram.com/lojamakelu/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-3 border-b border-ink pb-2 text-sm font-bold uppercase tracking-[0.12em] text-ink hover:border-rose hover:text-rose"
          >
            <Camera size={18} />
            @lojamakelu
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:gap-4">
          {posts.map(([image, link], index) => (
            <a
              key={image}
              href={link}
              target="_blank"
              rel="noreferrer"
              className={`group relative overflow-hidden ${index === 0 ? 'sm:row-span-2' : ''}`}
              aria-label={`Abrir publicação da Makelu no Instagram`}
            >
              <img
                src={`/images/${image}`}
                alt={`Publicação real da Makelu no Instagram`}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.035] ${
                  index === 0 ? 'aspect-[4/5] sm:h-full' : 'aspect-square'
                }`}
              />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 text-cream opacity-0 transition-all group-hover:bg-ink/45 group-hover:opacity-100">
                <ArrowUpRight size={28} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
