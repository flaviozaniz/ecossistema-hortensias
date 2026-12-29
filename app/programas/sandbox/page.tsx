import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, Bot, FileSearch, HeartPulse, Inbox, Plane } from 'lucide-react'
import { ExternalLink, PageIntro, Section } from '@/components/page-intro'
import { LINKS } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sandbox Regulatório e Compras Inovadoras',
  description:
    'Teste sua solução em Gramado por até 12 meses, sem ônus ao município (Decreto 2.273/2025). Entrada via edital ou fluxo contínuo.',
}

const ENTRY_PATHS = [
  {
    icon: FileSearch,
    title: 'Chamamento Público (Editais)',
    description:
      'O município publica desafios específicos e convida startups e empresas a apresentarem soluções dentro de um edital, com prazos e critérios definidos.',
  },
  {
    icon: Inbox,
    title: 'Iniciativa Privada / Provocação Direta',
    description:
      'Fluxo contínuo, fora de edital: a própria empresa propõe um teste a qualquer momento, apresentando a solução e o problema público que ela resolve.',
  },
]

const CASES = [
  {
    icon: HeartPulse,
    title: 'Cabine TeleVida',
    place: 'UBS Centro',
    description: 'Cabine de telemedicina testada em unidade de saúde. PoC concluída com alta aprovação.',
  },
  {
    icon: Bot,
    title: 'IA na Sala do Empreendedor',
    place: 'Sala do Empreendedor',
    description: 'Atendimento com inteligência artificial para orientar empreendedores locais.',
  },
  {
    icon: Plane,
    title: 'Droneportos',
    place: 'Ciclo experimental dez/2025 – dez/2026',
    description: 'Testes de operação de drones e logística aérea no território.',
  },
]

const STEPS = ['Proposta', 'Avaliação técnica', 'Teste real (até 12 meses)', 'Resultados', 'Contratação via CPSI']

export default function SandboxPage() {
  return (
    <>
      <PageIntro
        eyebrow="Programa estruturante · Decreto 2.273/2025"
        title="Sandbox Regulatório e Compras Inovadoras"
        description="Startups e empresas podem testar soluções em condições reais em Gramado por até 12 meses, renováveis, sem ônus ao município. A cidade aprende, a empresa valida — e o caminho para a contratação pública fica aberto."
      />

      <Section
        title="Duas formas de entrada"
        description="Conforme o Art. 5º do Decreto 2.273/2025, um teste pode começar por edital ou por iniciativa da própria empresa."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {ENTRY_PATHS.map(({ icon: Icon, ...p }) => (
            <div key={p.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{p.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="text-sm font-semibold tracking-wide uppercase opacity-80">Fluxo contínuo · Gov.up</p>
            <h3 className="text-2xl font-bold text-balance md:text-3xl">
              Tem uma solução pronta para testar? Não espere um edital.
            </h3>
            <p className="leading-relaxed opacity-90">
              Envie sua proposta diretamente pela plataforma oficial do Gramado Futuro Lab.
            </p>
          </div>
          <ExternalLink
            href={LINKS.sandboxProposal}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-background px-6 font-semibold text-primary transition-colors hover:bg-secondary"
          >
            Propor Teste Fora de Edital (Plataforma Gov.up)
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ExternalLink>
        </div>
      </Section>

      <Section title="Casos reais já testados" description="O Sandbox já saiu do papel.">
        <div className="grid gap-5 md:grid-cols-3">
          {CASES.map(({ icon: Icon, ...c }) => (
            <article key={c.title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
              <Icon className="size-6 text-ruby" aria-hidden="true" />
              <h3 className="text-xl font-bold">{c.title}</h3>
              <p className="text-sm font-semibold text-primary">{c.place}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        title="Do teste à contratação: o caminho via CPSI"
        description="Soluções validadas no Sandbox podem ser contratadas pelo município por meio do Contrato Público para Solução Inovadora (CPSI), previsto no Marco Legal das Startups. O 1º Edital CPSI — Observatório de Turismo — já está em análise."
      >
        <ol className="flex flex-col gap-3 md:flex-row md:items-center">
          {STEPS.map((s, i) => (
            <li key={s} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
              <div className="flex w-full items-center gap-3 rounded-xl border bg-card p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                  {i + 1}
                </span>
                <span className="font-semibold">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <ArrowRight className="size-5 shrink-0 rotate-90 text-muted-foreground md:rotate-0" aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
