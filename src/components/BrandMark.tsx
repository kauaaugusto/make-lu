interface BrandMarkProps {
  light?: boolean
}

export function BrandMark({ light = false }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-baseline gap-[0.08em] font-display text-[1.45rem] font-bold tracking-[-0.055em] ${
        light ? 'text-cream' : 'text-ink'
      }`}
      aria-label="Makelu"
    >
      Make
      <span className={light ? 'text-butter' : 'text-rose'}>Lu</span>
      <span className="ml-1 h-1.5 w-1.5 rounded-full bg-butter" aria-hidden="true" />
    </span>
  )
}
