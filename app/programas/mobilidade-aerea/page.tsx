import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileText, Handshake, Package, Sparkles } from 'lucide-react'
import { PageIntro, Section } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Mobilidade Aérea Avançada',
  description:
    'Droneportos, eVTOLs, espetáculos de drones e o marco regulatório para vertiportos e logística aérea em Gramado.',
}

const TIMELINE = [
  { when: 'Dez/2025', title: 'Início do ciclo experimental', text: 'Droneportos entram em teste no âmbito do Sandbox Regulatório.' },
  { when: '2026', title: 'Operações e aprendizado', text: 'Testes de rotas, logística e segurança, com coleta de dados para a regulação.' },
  { when: 'Dez/2026', title: 'Encerramento do ciclo', text: 'Avaliação dos resultados e consolidação das regras no marco regulatório.' },
]

const FRONTS = [
  {
    icon: Package,
    title: 'Droneportos e logística aérea',
    text: 'Bases para pouso, decolagem e recarga de drones, viabilizando entregas e serviços rápidos — inclusive em cenários de bloqueio viário.',
  },
  {
    icon: Handshake,
    title: 'Protocolo de intenções com a Flybis',
    text: 'Cooperação para estudar a operação de eVTOLs (veículos elétricos de pouso e decolagem vertical) conectando a Serra a outros polos.',
  },
  {
    icon: Sparkles,
    title: 'Espetáculos de drones',
    text: 'Shows de luzes com drones somam tecnologia à vocação turística e criativa de Gramado.',
  },
  {
    icon: FileText,
    title: 'Marco regulatório (PMMAA)',
    text: 'Minuta de lei/decreto em elaboração pelo GT para vertiportos, droneportos e logística aérea.',
  },
]

export default function MobilidadeAereaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Programa estruturante"
        title="Mobilidade Aérea Avançada"
        description="Gramado se prepara para a próxima camada do transporte: drones, eVTOLs e vertiportos. Uma alternativa logística para a Serra e uma nova vitrine tecnológica para o turismo."
      />

      <Section
        title="Ciclo experimental de Droneportos"
        description="De dezembro de 2025 a dezembro de 2026, em ambiente de Sandbox Regulatório."
      >
        <ol className="grid gap-5 md:grid-cols-3">
          {TIMELINE.map((t) => (
            <li key={t.when} className="flex flex-col gap-2 border-t-4 border-primary bg-card p-6">
              <span className="font-heading text-2xl font-extrabold text-ruby">{t.when}</span>
              <h3 className="text-lg font-bold">{t.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Frentes do programa">
        <div className="grid gap-5 md:grid-cols-2">
          {FRONTS.map(({ icon: Icon, ...f }) => (
            <article key={f.title} className="flex gap-4 rounded-2xl border bg-card p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
        <Link
          href="/projetos"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          Acompanhar o status do PMMAA no painel de projetos
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Section>
    </>
  )
}
