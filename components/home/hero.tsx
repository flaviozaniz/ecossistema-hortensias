import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { ExternalLink } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

const PILLARS = [
  { label: 'Inovação', tone: 'bg-ruby text-ruby-foreground' },
  { label: 'Ciência', tone: 'bg-primary text-primary-foreground' },
  { label: 'Tecnologia', tone: 'bg-lavender text-foreground' },
]

const RESILIENCE = [
  'Atração de startups e empresas de base tecnológica (EBTs)',
  'Receita recorrente o ano todo, além da alta temporada',
  'Resiliência econômica que fortalece e complementa o turismo',
]

const PROFILES = ['Empresa local', 'Startup ou EBT', 'Universidade', 'Poder público']

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-3 pb-6 md:px-6 md:pt-4 md:pb-8 lg:grid-cols-[1.45fr_0.85fr]">
        <div className="flex flex-col gap-2.5">
          <p className="text-xs font-semibold tracking-wide text-ruby uppercase md:text-sm">
            Ecossistema Região das Hortênsias · Serra Gaúcha · RS
          </p>
          <h1 className="text-xl leading-[1.12] font-extrabold tracking-tight text-balance sm:text-2xl lg:text-[1.9rem]">
            Inovação, tecnologia e conexões, atraindo startups, empresas e investimentos: <span className="text-ruby">uma nova economia, lugar de inovar, investir e crescer o ano inteiro.</span>
          </h1>
          <p className="max-w-2xl text-sm leading-snug text-pretty text-muted-foreground md:text-[0.95rem]">
            Tecnologia, ciência e economia criativa somam forças ao turismo, mantendo as tradições, para gerar
            renda e receita o ano todo e tornar a região mais preparada para crises climáticas, bloqueios
            viários e pandemias.
          </p>
          <nav aria-label="Por onde começar" className="flex flex-col gap-2 rounded-xl border bg-secondary/40 p-3">
            <a href="#por-onde-comecar" className="flex items-center gap-2 text-sm font-semibold text-ruby">
              Por onde começar? Escolha o seu caminho
              <ChevronDown className="size-5 motion-safe:animate-bounce" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap gap-2">
              {PROFILES.map((p) => (
                <a
                  key={p}
                  href="#por-onde-comecar"
                  className="rounded-full border border-primary/30 bg-card px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-secondary md:text-sm"
                >
                  {p}
                </a>
              ))}
            </div>
          </nav>
          <ul className="flex flex-col gap-1 text-xs md:text-sm">
            {RESILIENCE.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="facet size-2 shrink-0 bg-ruby" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <Link
              href="/projetos"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explorar Projetos e Leis
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <ExternalLink
              href={LINKS.sandboxProposal}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-primary/30 px-5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              Propor Teste no Sandbox
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto hidden h-64 w-full max-w-sm items-center justify-center lg:flex lg:h-72">
          {PILLARS.map((p, i) => (
            <div
              key={p.label}
              className={`facet absolute flex h-full w-28 items-center justify-center xl:w-32 ${p.tone} animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-700`}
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
