/** Mock para dashboard Status (próxima etapa do app) */

export type HistoricoItem = {
  id: string;
  title: string;
  company: string;
  location: string;
  status: 'ENTREVISTA' | 'EM ANÁLISE' | 'ENCERRADO';
  date: string;
  subtitle?: string;
};

export type EventoProximo = {
  id: string;
  dayLabel: string;
  monthLabel: string;
  title: string;
  detail: string;
};

export const STATUS_RESUMO = {
  totalAplicadas: 42,
  variacaoMes: '+12%',
  entrevistas: 8,
  entrevistasSemana: '3 agendadas para esta semana',
  relevanciaPercent: 94,
};

export const STATUS_GREETING = {
  label: 'STATUS DO CANDIDATO',
  /** Sem nome fictício — complemento neutro */
  title: 'Olá, candidato.',
  subtitle: 'Sua jornada está em movimento — continue aplicando e acompanhando cada etapa.',
};

export const CONCIERGE_TIP = {
  title: 'Dica do Concierge',
  body: 'Atualize seu portfólio com cases de **Senior Product Designer** para aumentar convites de entrevista nesta semana.',
};

export const HISTORICO_RECENTE: HistoricoItem[] = [
  {
    id: 'h1',
    title: 'Senior Product Designer',
    company: 'Nexus Tech',
    location: 'Remoto',
    status: 'ENTREVISTA',
    date: '24 mar',
    subtitle: 'Inscrito para: Liderança Técnica',
  },
  {
    id: 'h2',
    title: 'Product Manager',
    company: 'Orbit Co',
    location: 'São Paulo',
    status: 'EM ANÁLISE',
    date: '22 mar',
  },
  {
    id: 'h3',
    title: 'UX Lead',
    company: 'Studio North',
    location: 'Híbrido',
    status: 'ENCERRADO',
    date: '10 mar',
  },
];

export const PROXIMOS_EVENTOS: EventoProximo[] = [
  {
    id: 'e1',
    dayLabel: '18',
    monthLabel: 'OUT',
    title: 'Entrevista técnica — Rodada 2',
    detail: '14:30 · Google Meet',
  },
];
