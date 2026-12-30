import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { ExternalLink, PageIntro, Section } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Conselho de Inovação: CIG, Comissões e PGIDE',
  description:
    'Composição paritária do Conselho de Inovação de Gramado (CIG), Diretoria, Comissões temáticas e os 7 eixos do PGIDE 2026–2035.',
}

const HELIX = [
  { helix: 'Governo', tone: 'bg-primary text-primary-foreground', members: ['Poder Público Municipal'] },
  { helix: 'Academia', tone: 'bg-ruby text-ruby-foreground', members: ['UCS'] },
  { helix: 'Setor Produtivo', tone: 'bg-lavender text-foreground', members: ['Sindilojas', 'FIERGS/SESI', 'CREA-RS'] },
  { helix: 'Sociedade Civil', tone: 'bg-foreground text-background', members: ['VISÃO', 'Lions Club'] },
]

const BOARD = ['Presidência', 'Vice-Presidência', 'Secretaria-Executiva']

const COMMISSIONS = [
  { name: 'Captação de Recursos', text: 'Fontes para o FMFI: multas judiciais, TACs, emendas e parcerias.' },
  { name: 'MITE', text: 'Educação em tecnologia e projetos estudantis, como o Morro Seguro.' },
  { name: 'Sandbox / Startups', text: 'Acompanhamento dos testes e da atração de startups.' },
  { name: 'Marco Regulatório', text: 'Minutas legais, incluindo o PMMAA de Mobilidade Aérea.' },
  { name: 'Economia Criativa / Audiovisual', text: 'Cinema, eventos e indústrias criativas como vetor econômico.' },
]

const PGIDE_AXES = [
  'Ambiente Regulatório e Governança da Inovação',
  'Educação, Talentos e Capital Humano',
  'Financiamento e Fomento (FMFI)',
  'Territórios de Inovação e Infraestrutura',
  'Economia Criativa e Audiovisual',
  'Turismo Inteligente e Dados',
  'Mobilidade Avançada e Resiliência Climática',
]

export default function GovernancaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Conselho de Inovação"
        title="Conselho de Inovação (CIG), Comissões e PGIDE"
        description="O Conselho de Inovação de Gramado reúne, de forma paritária, governo, academia, setor produtivo e sociedade civil — a Quádrupla Hélice — para orientar a política de inovação do município."
      >
        <ExternalLink
          href={LINKS.secretariaPortal}
          className="inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Portal Oficial da Secretaria de Inovação
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </ExternalLink>
      </PageIntro>

      <Section
        title="Quádrupla Hélice do CIG"
        description="Composição paritária definida pela Portaria 1.156/2026."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HELIX.map((h) => (
            <div key={h.helix} className={`flex flex-col gap-4 rounded-2xl p-6 ${h.tone}`}>
              <h3 className="text-xl font-bold">{h.helix}</h3>
              <ul className="flex flex-col gap-1.5">
                {h.members.map((m) => (
                  <li key={m} className="font-medium">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Diretoria eleita" description="Eleita pelo Plenário do CIG para conduzir os trabalhos do Conselho.">
        <ul className="grid gap-4 sm:grid-cols-3">
          {BOARD.map((role) => (
            <li key={role} className="rounded-2xl border bg-card p-6">
              <p className="text-sm font-semibold text-ruby">Cargo</p>
              <p className="mt-1 font-heading text-lg font-bold">{role}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="5 Comissões e GTs temáticos">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COMMISSIONS.map((c) => (
            <li key={c.name} className="flex flex-col gap-2 rounded-2xl border bg-card p-6">
              <h3 className="text-lg font-bold">{c.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="Os 7 Eixos do PGIDE 2026–2035"
        description="Plano Geral de Inovação e Desenvolvimento Estratégico: o roteiro de longo prazo do ecossistema."
      >
        <ol className="grid gap-3 md:grid-cols-2">
          {PGIDE_AXES.map((axis, i) => (
            <li key={axis} className="flex items-center gap-4 rounded-xl border bg-card p-4">
              <span className="facet flex size-10 shrink-0 items-center justify-center bg-primary text-sm font-bold text-primary-foreground">
                {i + 1}
              </span>
              <span className="font-semibold">{axis}</span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
