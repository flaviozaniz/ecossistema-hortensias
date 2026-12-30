import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

const PILLARS = [
  { label: 'Tecnologia', tone: 'bg-ruby text-ruby-foreground' },
  { label: 'Conhecimento', tone: 'bg-primary text-primary-foreground' },
  { label: 'Economia Criativa', tone: 'bg-lavender text-foreground' },
]

const RESILIENCE = [
  'Atração de startups e empresas de base tecnológica (EBTs)',
  'Receitas o ano todo, além da alta temporada',
  'Resiliência econômica que fortalece e complementa o turismo',
]

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-7">
          <p className="text-sm font-semibold tracking-wide text-ruby uppercase">
            Ecossistema Região das Hortênsias · Serra Gaúcha · RS
          </p>
          <h1 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-balance md:text-5xl">
            Um ecossistema completo em crescimento: tecnologia, inovação, startups, academia, economia criativa e audiovisual fortalecendo uma nova matriz econômica — sem abandonar nossas origens e tradições.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Conectamos startups, empresas de base tecnológica, universidades e gestão pública para gerar
            receita o ano inteiro, superar a sazonalidade e proteger a região contra crises climáticas,
            bloqueios viários e pandemias, valorizando o turismo e a cultura que nos trouxeram até aqui.
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            {RESILIENCE.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span aria-hidden="true" className="facet size-3 shrink-0 bg-ruby" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projetos"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explorar Projetos e Leis
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <ExternalLink
              href={LINKS.sandboxProposal}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-primary/30 px-6 font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Propor Teste no Sandbox
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center md:h-96">
          {PILLARS.map((p, i) => (
            <div
              key={p.label}
              className={`facet absolute flex h-full w-36 items-end justify-center pb-16 md:w-40 ${p.tone} animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-700`}
              style={{ left: `${8 + i * 26}%`, animationDelay: `${i * 150}ms`, opacity: 1 - i * 0.04 }}
            >
              <span className="font-heading text-xs font-bold tracking-widest uppercase [writing-mode:vertical-rl] rotate-180">
                {p.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
