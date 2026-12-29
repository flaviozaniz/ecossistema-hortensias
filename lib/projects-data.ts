import { LINKS } from './site'

export const CATEGORIES = ['Lei', 'Decreto', 'Projeto em Operação', 'Estudo / Projeto Futuro'] as const
export const STATUSES = [
  'Ativo/Publicado',
  'Em Análise Jurídica/Fazenda',
  'Em Elaboração',
  'Em Estudo',
] as const

export type Category = (typeof CATEGORIES)[number]
export type Status = (typeof STATUSES)[number]
export type Group = 'operacao' | 'tramitacao' | 'estudo'

export type ProjectItem = {
  id: string
  title: string
  reference: string
  category: Category
  status: Status
  group: Group
  summary: string
  details: string
  legalBasis: string
  responsible: string
  nextStep: string
  location?: string
  links?: { label: string; href: string }[]
}

export const GROUP_LABELS: Record<Group, { title: string; description: string }> = {
  operacao: {
    title: 'Em Operação / Publicados',
    description: 'Instrumentos vigentes e iniciativas já rodando no território.',
  },
  tramitacao: {
    title: 'Em Tramitação / Análise',
    description: 'Atos em andamento — com indicação de onde cada um está agora.',
  },
  estudo: {
    title: 'Em Estudo / Projetos Futuros',
    description: 'Ideias em análise, ainda não confirmadas. Podem mudar de escopo.',
  },
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'politica-inovacao',
    title: 'Política Municipal de Inovação e Conselho (CIG)',
    reference: 'Lei 4.296/2024',
    category: 'Lei',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Marco legal que institui a política de inovação de Gramado e cria o Conselho de Inovação (CIG).',
    details:
      'Estabelece princípios, instrumentos e a governança da inovação no município, criando o Conselho Municipal de Inovação de Gramado (CIG) com composição paritária na lógica da Quádrupla Hélice.',
    legalBasis: 'Lei Municipal 4.296/2024',
    responsible: 'Secretaria de Inovação e Desenvolvimento Econômico + CIG',
    nextStep: 'Regulamentação complementar (Regimento Interno do CIG e decreto do FMFI).',
  },
  {
    id: 'sandbox',
    title: 'Sandbox Regulatório de Gramado',
    reference: 'Decreto 2.273/2025',
    category: 'Decreto',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Ambiente para testar soluções inovadoras em condições reais: UBS, IA na Sala do Empreendedor e Droneportos.',
    details:
      'Permite que startups e empresas testem soluções por até 12 meses (renovável), sem ônus ao município. Testes já realizados incluem a Cabine de TeleMedicina na UBS Centro, IA na Sala do Empreendedor e o ciclo experimental de Droneportos.',
    legalBasis: 'Decreto Municipal 2.273/2025 (Art. 5º — formas de entrada)',
    responsible: 'Secretaria de Inovação + GT Sandbox/Startups do CIG',
    nextStep: 'Receber novas propostas em fluxo contínuo e preparar o caminho para contratação via CPSI.',
    links: [{ label: 'Propor teste na plataforma Gov.up', href: LINKS.sandboxProposal }],
  },
  {
    id: 'nova-centralidade',
    title: 'Nova Centralidade Região Norte (PUR)',
    reference: 'Lei Complementar 12/2026',
    category: 'Lei',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Cria Áreas de Inovação, Educação e Saúde na Região Norte do município.',
    details:
      'Plano urbanístico que reserva território para atividades de conhecimento, abrindo espaço para o futuro Distrito de Inovação e equipamentos de educação e saúde.',
    legalBasis: 'Lei Complementar Municipal 12/2026',
    responsible: 'Secretaria de Inovação + Planejamento Urbano',
    nextStep: 'Atrair projetos âncora para as Áreas de Inovação, Educação e Saúde.',
  },
  {
    id: 'prodese',
    title: 'PRODESE',
    reference: 'Lei 4.242/2023',
    category: 'Lei',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Programa de incentivos econômicos para instalação e expansão de empresas e geração de empregos.',
    details:
      'Instrumento de desenvolvimento econômico que concede incentivos vinculados a contrapartidas de investimento e geração de empregos no município.',
    legalBasis: 'Lei Municipal 4.242/2023',
    responsible: 'Secretaria de Inovação e Desenvolvimento Econômico',
    nextStep: 'Integração com o pacote de PLs de incentivos à inovação.',
  },
  {
    id: 'rede-vertice',
    title: 'Rede Vértice',
    reference: 'Rede de inovação local',
    category: 'Projeto em Operação',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Rede que conecta empreendedores, talentos e iniciativas de inovação de Gramado.',
    details:
      'Base do ecossistema: articula pessoas e organizações locais e alimenta o Gramado Futuro Lab com projetos e talentos.',
    legalBasis: 'Política Municipal de Inovação (Lei 4.296/2024)',
    responsible: 'Rede Vértice + Gramado Futuro Lab',
    nextStep: 'Ampliar conexões com a Região das Hortênsias.',
    links: [{ label: 'Visitar a Rede Vértice', href: LINKS.vertice }],
  },
  {
    id: 'morro-seguro',
    title: 'Morro Seguro / MITE',
    reference: 'Projeto estudantil',
    category: 'Projeto em Operação',
    status: 'Ativo/Publicado',
    group: 'operacao',
    summary: 'Projeto estudantil da MITE voltado à prevenção de riscos em encostas.',
    details:
      'Exemplo concreto de como a educação em tecnologia gera soluções para desafios reais do território, como a resiliência a eventos climáticos.',
    legalBasis: 'Política Municipal de Inovação (Lei 4.296/2024)',
    responsible: 'MITE + Comissão MITE do CIG',
    nextStep: 'Escalar o projeto e conectar a outras escolas.',
    links: [{ label: 'Conhecer o Morro Seguro', href: LINKS.morroSeguro }],
  },
  {
    id: 'fmfi',
    title: 'Decreto do Fundo Municipal de Fomento à Inovação (FMFI)',
    reference: 'Lei 4.520/2026',
    category: 'Decreto',
    status: 'Em Análise Jurídica/Fazenda',
    group: 'tramitacao',
    summary: 'Regulamenta o fundo que vai financiar projetos de inovação no município.',
    details:
      'O decreto define gestão, fontes e aplicação dos recursos do FMFI, criado pela Lei 4.520/2026.',
    legalBasis: 'Lei Municipal 4.520/2026',
    responsible: 'Secretaria de Inovação + Procuradoria-Geral do Município (PGM)',
    location: 'Protocolado na Procuradoria-Geral (PGM) para parecer.',
    nextStep: 'Parecer da PGM antes da abertura de conta e CNPJ do fundo.',
  },
  {
    id: 'regimento-cig',
    title: 'Decreto do Regimento Interno do CIG',
    reference: 'Regimento Interno',
    category: 'Decreto',
    status: 'Em Análise Jurídica/Fazenda',
    group: 'tramitacao',
    summary: 'Define as regras de funcionamento do Conselho de Inovação de Gramado.',
    details:
      'Estabelece reuniões, quóruns, papéis da Diretoria e funcionamento das Comissões e GTs temáticos.',
    legalBasis: 'Lei Municipal 4.296/2024',
    responsible: 'CIG + Gabinete do Executivo',
    location: 'Aprovado pelo Plenário do CIG.',
    nextStep: 'Referendo do Executivo e publicação do decreto.',
  },
  {
    id: 'cpsi-observatorio',
    title: '1º Edital CPSI (Observatório de Turismo)',
    reference: 'Contrato Público para Solução Inovadora',
    category: 'Projeto em Operação',
    status: 'Em Análise Jurídica/Fazenda',
    group: 'tramitacao',
    summary: 'Primeira contratação pública de solução inovadora: um Observatório de Turismo baseado em dados.',
    details:
      'Usa o modelo CPSI do Marco Legal das Startups para contratar o desenvolvimento e teste de um Observatório de Turismo.',
    legalBasis: 'Lei Complementar Federal 182/2021 (Marco Legal das Startups)',
    responsible: 'Secretaria de Inovação + Compras + PGM',
    location: 'Passou por Compras; aguardando aval jurídico na PGM.',
    nextStep: 'Aval jurídico e publicação do edital.',
  },
  {
    id: 'pacote-pls',
    title: 'Pacote de 3 PLs de Incentivos à Inovação',
    reference: 'PL 1 IPTU · PL 2 Taxas · PL 3 Incentivos Materiais e CEI',
    category: 'Lei',
    status: 'Em Análise Jurídica/Fazenda',
    group: 'tramitacao',
    summary: 'Incentivos de IPTU, taxas e materiais para empresas de inovação, incluindo o CEI.',
    details:
      'Três projetos de lei complementares: PL 1 (IPTU), PL 2 (Taxas) e PL 3 (Incentivos Materiais e CEI).',
    legalBasis: 'Lei Municipal 4.296/2024 + Lei de Responsabilidade Fiscal',
    responsible: 'Secretaria de Inovação + Secretaria da Fazenda',
    location: 'Revisão na Sec. de Inovação e cálculo de impacto na Fazenda.',
    nextStep: 'Envio à Câmara Municipal em 2027.',
  },
  {
    id: 'pmmaa',
    title: 'Marco Regulatório de Mobilidade Aérea Avançada (PMMAA)',
    reference: 'Minuta de lei/decreto',
    category: 'Lei',
    status: 'Em Elaboração',
    group: 'tramitacao',
    summary: 'Regras municipais para vertiportos, droneportos e logística aérea.',
    details:
      'Construído a partir do ciclo experimental de Droneportos e do protocolo de intenções com a Flybis (eVTOLs).',
    legalBasis: 'Decreto 2.273/2025 (Sandbox) + normas ANAC/DECEA',
    responsible: 'GT Marco Regulatório do CIG',
    location: 'Minuta em elaboração pelo GT.',
    nextStep: 'Concluir minuta e submeter à análise jurídica.',
    links: [{ label: 'Ver programa de Mobilidade Aérea', href: '/programas/mobilidade-aerea' }],
  },
  {
    id: 'endereco-fiscal',
    title: 'Liberação de Endereço Fiscal para Empresas Digitais e Startups',
    reference: 'Estudo regulatório',
    category: 'Estudo / Projeto Futuro',
    status: 'Em Estudo',
    group: 'estudo',
    summary: 'Facilitar o registro de empresas digitais sem exigência de sede física tradicional.',
    details: 'Estudo sobre a viabilidade de flexibilizar exigências de endereço fiscal para empresas digitais e startups.',
    legalBasis: 'A definir',
    responsible: 'Secretaria de Inovação',
    nextStep: 'Concluir estudo regulatório.',
  },
  {
    id: 'premio',
    title: 'Prêmio Municipal de Inovação',
    reference: 'Executivo / CIG',
    category: 'Estudo / Projeto Futuro',
    status: 'Em Estudo',
    group: 'estudo',
    summary: 'Reconhecimento público de iniciativas inovadoras do município.',
    details: 'Prêmio a ser instituído pelo Executivo em conjunto com o CIG.',
    legalBasis: 'A definir',
    responsible: 'Secretaria de Inovação + CIG',
    nextStep: 'Estruturação das categorias.',
  },
  {
    id: 'distrito',
    title: 'Distrito de Inovação / Cidade do Conhecimento e Hub Municipal',
    reference: 'PGIDE 2026–2035',
    category: 'Estudo / Projeto Futuro',
    status: 'Em Estudo',
    group: 'estudo',
    summary: 'Território e equipamento público dedicados à economia do conhecimento.',
    details: 'Visão de longo prazo conectada às Áreas de Inovação da Nova Centralidade Região Norte.',
    legalBasis: 'PGIDE 2026–2035 + LC 12/2026',
    responsible: 'Secretaria de Inovação + CIG',
    nextStep: 'Planejamento de longo prazo.',
  },
  {
    id: 'captacao-fmfi',
    title: 'Captação de Multas Judiciais/TACs e Emendas para o FMFI',
    reference: 'Programa de captação',
    category: 'Estudo / Projeto Futuro',
    status: 'Em Estudo',
    group: 'estudo',
    summary: 'Direcionar recursos de multas judiciais, TACs e emendas parlamentares ao fundo de inovação.',
    details: 'Articulação com Judiciário, Ministério Público e parlamentares para ampliar as fontes do FMFI.',
    legalBasis: 'Lei Municipal 4.520/2026',
    responsible: 'Comissão de Captação de Recursos do CIG',
    nextStep: 'Articulação institucional.',
  },
]
