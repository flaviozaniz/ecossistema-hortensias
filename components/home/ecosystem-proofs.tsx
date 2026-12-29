import Link from 'next/link'
import { ArrowRight, ArrowUpRight, HeartPulse, Mountain, Network, Plane, FlaskConical } from 'lucide-react'
import { ExternalLink, Section } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

type Proof = {
  icon: typeof Network
  tag: string
  title: string
  description: string
  href: string
  external?: boolean
  cta: string
}

const PROOFS: Proof[] = [
  {
    icon: Network,
    tag: 'Rede',
    title: 'Rede Vértice',
    description: 'A rede que conecta empreendedores e talentos de Gramado ao ecossistema.',
    href: LINKS.vertice,
    external: true,
    cta: 'Visitar site',
  },
  {
    icon: Mountain,
    tag: 'Projeto estudantil · MITE',
    title: 'Morro Seguro',
    description: 'Estudantes da MITE criando tecnologia para a segurança em encostas.',
    href: LINKS.morroSeguro,
    external: true,
    cta: 'Visitar site',
  },
  {
    icon: HeartPulse,
    tag: 'PoC concluída',
    title: 'Cabine de TeleMedicina',
    description: 'Prova de conceito concluída na UBS Centro, com alta aprovação dos usuários.',
    href: '/programas/sandbox',
    cta: 'Ver casos do Sandbox',
  },
  {
    icon: FlaskConical,
    tag: 'Programa estruturante',
    title: 'Sandbox Regulatório',
    description: 'Testes reais por até 12 meses, sem ônus ao município (Decreto 2.273/2025).',
    href: '/programas/sandbox',
    cta: 'Conhecer o programa',
  },
  {
    icon: Plane,
    tag: 'Programa estruturante',
    title: 'Mobilidade Aérea Avançada',
    description: 'Droneportos, eVTOLs e o marco regulatório para vertiportos.',
    href: '/programas/mobilidade-aerea',
    cta: 'Conhecer o programa',
  },
]

export function EcosystemProofs() {
  return (
    <Section
      title="Provas reais do ecossistema"
      description="Não é só plano: estas iniciativas já estão rodando no território."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROOFS.map(({ icon: Icon, ...p }) => {
          const className =
            'group flex flex-col gap-4 rounded-2xl border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-md'
          const body = (
            <>
              <div className="flex items-center justify-between">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  {p.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                {p.cta}
                {p.external ? (
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                ) : (
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                )}
              </span>
            </>
          )
          return p.external ? (
            <ExternalLink key={p.title} href={p.href} className={className}>
              {body}
            </ExternalLink>
          ) : (
            <Link key={p.title} href={p.href} className={className}>
              {body}
            </Link>
          )
        })}
      </div>
    </Section>
  )
}
