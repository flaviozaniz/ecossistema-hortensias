import { cn } from '@/lib/utils'

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-14 md:px-6 md:py-20">
        <p className="text-sm font-semibold tracking-wide text-ruby uppercase">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">{title}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        {children}
      </div>
    </section>
  )
}

export function Section({
  title,
  description,
  children,
  className,
  id,
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={cn('mx-auto max-w-7xl px-4 pt-20 md:px-6', className)}>
      <div className="mb-10 flex max-w-3xl flex-col gap-3">
        <h2 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{title}</h2>
        {description && <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  )
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
