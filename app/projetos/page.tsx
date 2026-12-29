import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { ProjectsBoard } from '@/components/projects/projects-board'

export const metadata: Metadata = {
  title: 'Projetos, Leis, Decretos e Estudos',
  description:
    'Painel de projetos, leis, decretos e estudos futuros do ecossistema de inovação de Gramado, com status e onde cada item está tramitando.',
}

export default function ProjetosPage() {
  return (
    <>
      <PageIntro
        eyebrow="Painel de transparência"
        title="Projetos, Leis, Decretos e Estudos Futuros"
        description="Acompanhe o que já está em operação, o que está tramitando — e onde — e o que ainda está em estudo. Clique em qualquer item para ver base legal, setor responsável e próximo passo."
      />
      <ProjectsBoard />
    </>
  )
}
