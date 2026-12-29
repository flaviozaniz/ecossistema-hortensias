import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ExternalLink, Section } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

const LAYERS = [
  {
    scope: 'Camada 1 · Comunidade',
    name: 'Vértice',
    description: 'Rede local de pessoas, talentos e iniciativas.',
    tone: 'bg-ruby text-ruby-foreground',
    href: LINKS.vertice,
  },
  {
    scope: 'Camada 2 · Habitat',
    name: 'Gramado Futuro Lab',
    description: 'Habitat de inovação (V. Habitat) e Sandbox Regulatório.',
    tone: 'bg-primary text-primary-foreground',
  },
  {
    scope: 'Camada 3 · Regional',
    name: 'Ecossistema Região das Hortênsias',
    description: 'Articulação entre os municípios da região.',
    tone: 'bg-lavender text-foreground',
  },
  {
    scope: 'Camada 4 · Estadual',
    name: 'Ecossistema Serra Gaúcha',
    description: 'Integração com o programa Inova RS.',
    tone: 'bg-foreground text-background',
  },
]

export function LayerArchitecture() {
  return (
    <Section
      title="Arquitetura em camadas"
      description="Cada camada fortalece a seguinte: da comunidade local até o ecossistema estadual."
    >
      <ol className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {LAYERS.map((layer, i) => {
          const content = (
            <>
              <span className="text-xs font-semibold tracking-wide uppercase opacity-80">{layer.scope}</span>
              <span className="flex items-center gap-1 font-heading text-lg font-bold leading-tight">
                {layer.name}
                {layer.href && <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />}
              </span>
              <span className="text-sm leading-relaxed opacity-90">{layer.description}</span>
            </>
          )
          return (
            <li key={layer.name} className="flex flex-1 flex-col items-center gap-3 lg:flex-row">
              {layer.href ? (
                <ExternalLink
                  href={layer.href}
                  className={`flex w-full flex-col gap-2 rounded-2xl p-5 transition-transform hover:-translate-y-1 lg:min-h-44 ${layer.tone}`}
                >
                  {content}
                </ExternalLink>
              ) : (
                <div className={`flex w-full flex-col gap-2 rounded-2xl p-5 lg:min-h-44 ${layer.tone}`}>{content}</div>
              )}
              {i < LAYERS.length - 1 && (
                <ArrowRight
                  className="size-5 shrink-0 rotate-90 text-muted-foreground lg:rotate-0"
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
