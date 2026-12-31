import Link from 'next/link'
import { ArrowRight, Building2, GraduationCap, Landmark, Rocket } from 'lucide-react'
import { Section } from '@/components/page-intro'

const TRACKS = [
  {
    icon: Building2,
    audience: 'Empresário Local',
    title: 'Menos burocracia, mais inovação no seu negócio',
    points: ['Desburocratização e incentivos (PRODESI)', 'Atendimento na Sala do Empreendedor', 'Programas de inovação aberta'],
    href: '/projetos',
    cta: 'Ver incentivos e leis',
  },
  {
    icon: Rocket,
    audience: 'Startups e Empresas de Base Tecnológica de Fora',
    title: 'Teste sua solução em uma vitrine turística real',
    points: ['Milhões de visitantes por ano como vitrine', 'Qualidade de vida para atrair talentos', 'Testes reais via Sandbox Regulatório', 'Aberto a empresas estrangeiras · International startups welcome', 'Traga seu CNPJ para Gramado'],
    href: '/programas/sandbox',
    cta: 'Conhecer o Sandbox',
  },
  {
    icon: GraduationCap,
    audience: 'Universidades e ICTs',
    title: 'Leve sua pesquisa para os desafios da cidade',
    points: ['Cidade como laboratório vivo', 'Formação de talentos com a MITE', 'Parcerias em pesquisa e inovação'],
    href: '/projetos',
    cta: 'Ver projetos',
  },
  {
    icon: Landmark,
    audience: 'Prefeito, Secretários, Vereadores e Cidadãos',
    title: 'Acompanhe leis, conselhos e indicadores',
    points: ['Transparência de leis e decretos', 'Onde cada projeto está tramitando', 'Composição do Conselho de Inovação'],
    href: '/governanca',
    cta: 'Conhecer o Conselho de Inovação',
    extra: { href: '/projetos', label: 'Conhecer Leis e Decretos' },
  },
]

export function AudienceTracks() {
  return (
    <Section
      id="por-onde-comecar"
      className="scroll-mt-20"
      title="Por onde começar?"
      description="Quatro caminhos de entrada, de acordo com quem você é e o que procura no ecossistema."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {TRACKS.map(({ icon: Icon, ...t }) => (
          <div
            key={t.audience}
            className="group relative flex flex-col gap-5 rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold text-ruby">{t.audience}</span>
            </div>
            <h3 className="text-xl font-bold text-balance">{t.title}</h3>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
              {t.points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col items-start gap-3">
            <Link href={t.href} className="inline-flex items-center gap-2 text-sm font-semibold text-primary after:absolute after:inset-0 after:rounded-2xl">
              {t.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            {t.extra && (
              <Link href={t.extra.href} className="relative inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4">
                {t.extra.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
