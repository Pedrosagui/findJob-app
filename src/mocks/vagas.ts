export type Vaga = {
  id: string;
  title: string;
  company: string;
  location: string;
  salaryRange: string;
  matchPercent: number;
  postedAt: string;
  descriptionSnippet: string;
  tags: string[];
  skills: string[];
  isFeatured?: boolean;
  category?: string;
};

/** Conteúdo extra da tela Detalhes da Vaga */
export type VagaDetalheExtra = {
  aiMatchText: string;
  statsMatch: { habilidades: string; experiencia: string; salario: string };
  sobreVaga: string;
  informacoesRows: { label: string; value: string }[];
  requisitos: string[];
  empresaTagline: string;
};

export const FEED_VAGAS: Vaga[] = [
  {
    id: 'vd-1',
    isFeatured: true,
    category: 'DESIGN & TECNOLOGIA',
    title: 'Senior Product Designer',
    company: 'Nexus Tech Solutions',
    location: 'Remoto (Global)',
    salaryRange: 'R$ 18k - 24k',
    matchPercent: 98,
    postedAt: 'Postado há 2 horas',
    descriptionSnippet:
      'Liderar visão de produto e design systems em squads globais, com foco em acessibilidade e métricas de negócio.',
    tags: ['FULL-TIME', 'SÊNIOR'],
    skills: ['Design Systems', 'Figma', 'Liderança'],
  },
  {
    id: 'vd-2',
    title: 'Senior Data Architect',
    company: 'Nexus Analytics',
    location: 'Remoto',
    salaryRange: 'R$ 16k - 22k',
    matchPercent: 85,
    postedAt: 'há 5 horas',
    descriptionSnippet: 'Arquitetura de dados em nuvem, pipelines e governança para analytics em tempo real.',
    tags: ['SÊNIOR'],
    skills: ['Big Data', 'AWS', 'Snowflake'],
  },
  {
    id: 'vd-3',
    title: 'Growth Manager',
    company: 'ScaleUp Labs',
    location: 'São Paulo',
    salaryRange: 'R$ 14k - 18k',
    matchPercent: 72,
    postedAt: 'há 1 dia',
    descriptionSnippet: 'Estratégia de aquisição, experimentação e parcerias B2B em SaaS.',
    tags: ['PJ'],
    skills: ['Marketing', 'SaaS', 'Growth'],
  },
  {
    id: 'vd-4',
    title: 'Engenheiro de DevOps',
    company: 'CloudForge',
    location: 'Remoto (Global)',
    salaryRange: 'R$ 18k - 26k',
    matchPercent: 91,
    postedAt: 'há 3 horas',
    descriptionSnippet: 'Kubernetes, GitOps e observabilidade para plataforma crítica.',
    tags: ['FULL-TIME'],
    skills: ['K8s', 'Terraform', 'CI/CD'],
  },
];

const DETALHES: Record<string, VagaDetalheExtra> = {
  'vd-1': {
    aiMatchText:
      'Identificamos que suas competências em **Design Systems** e **Arquitetura de Informação** superam as expectativas para esta posição.',
    statsMatch: {
      habilidades: 'Excelente',
      experiencia: 'Compatível',
      salario: 'Na Faixa',
    },
    sobreVaga:
      'Buscamos um designer sênior para co-criar roadmap de produto, evoluir o design system corporativo e elevar padrões de UX em squads distribuídos. Ambiente data-driven, cultura de experimentação e autonomia técnica.',
    informacoesRows: [
      { label: 'Previsão Salarial', value: 'R$ 18k - 24k' },
      { label: 'Benefícios', value: 'Full Remote + Equity' },
      { label: 'Postado há', value: '2 horas' },
    ],
    requisitos: [
      '5+ anos em design de produto digital B2B/B2C',
      'Domínio de design systems e documentação para dev',
      'Inglês fluente para squads globais',
      'Experiência com métricas de produto e discovery contínuo',
    ],
    empresaTagline: 'TECNOLOGIA APLICADA À EXPERIÊNCIA',
  },
  'vd-2': {
    aiMatchText:
      'Seu perfil em **dados em nuvem** e **governança** está alinhado ao que esta vaga exige.',
    statsMatch: {
      habilidades: 'Muito bom',
      experiencia: 'Compatível',
      salario: 'Na Faixa',
    },
    sobreVaga:
      'Definir arquitetura de dados em ambiente multi-cloud, padrões de qualidade e observabilidade de pipelines críticos.',
    informacoesRows: [
      { label: 'Previsão Salarial', value: 'R$ 16k - 22k' },
      { label: 'Benefícios', value: 'VR + Saúde + Home office' },
      { label: 'Postado há', value: '5 horas' },
    ],
    requisitos: [
      'Experiência com modelagem dimensional e lakehouse',
      'AWS ou GCP em produção',
      'SQL avançado e orquestração (Airflow, dbt ou similar)',
    ],
    empresaTagline: 'ANALYTICS EM ESCALA',
  },
  'vd-3': {
    aiMatchText: 'Há **compatibilidade** com growth e **experimentação** em SaaS.',
    statsMatch: {
      habilidades: 'Bom',
      experiencia: 'Parcial',
      salario: 'A combinar',
    },
    sobreVaga:
      'Liderar squads de growth com foco em aquisição, retenção e parcerias estratégicas em mercado B2B.',
    informacoesRows: [
      { label: 'Previsão Salarial', value: 'R$ 14k - 18k' },
      { label: 'Benefícios', value: 'Híbrido + PLR' },
      { label: 'Postado há', value: '1 dia' },
    ],
    requisitos: ['Experiência em funil B2B', 'Testes A/B e analytics', 'Gestão de budget de mídia'],
    empresaTagline: 'SCALE-UP BRASILEIRA',
  },
  'vd-4': {
    aiMatchText: 'Match forte em **Kubernetes**, **IaC** e cultura **DevOps**.',
    statsMatch: {
      habilidades: 'Excelente',
      experiencia: 'Compatível',
      salario: 'Na Faixa',
    },
    sobreVaga:
      'Construir plataforma de entrega contínua, SRE practices e automação de infraestrutura em escala.',
    informacoesRows: [
      { label: 'Previsão Salarial', value: 'R$ 18k - 26k' },
      { label: 'Benefícios', value: '100% remoto + equipamento' },
      { label: 'Postado há', value: '3 horas' },
    ],
    requisitos: [
      'Kubernetes e service mesh em produção',
      'Terraform / Ansible',
      'Observabilidade (Prometheus, Grafana, OpenTelemetry)',
    ],
    empresaTagline: 'CLOUD-NATIVE DELIVERY',
  },
};

export function getVagaById(id: string): Vaga | undefined {
  return FEED_VAGAS.find((v) => v.id === id);
}

export function getVagaDetalheExtra(id: string): VagaDetalheExtra | undefined {
  return DETALHES[id];
}
