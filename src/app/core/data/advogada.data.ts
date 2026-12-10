export interface AreaAtuacao {
  id: string;
  titulo: string;
  resumo: string;
}

export const ADVOGADA_INFO = {
  nomeExibicao: 'Flávia Bergman',
  nomeCompleto: 'Flávia Stella Milione Silva Bergman',
  oab: 'OAB/MG 176.598',
  cidade: 'Araxá, Minas Gerais',
  slogan: 'Segurança jurídica estratégica para empresas.',
  bioResumo:
    'Advogada atuante em Araxá/MG com foco em direito preventivo empresarial, compliance, adequação à LGPD e consultoria trabalhista.',
  contato: {
    whatsappNumero: '', // Ex: '5534999999999' (deixado em branco por enquanto)
    whatsappMensagem: 'Olá, Dra. Flávia! Vim pelo site e gostaria de agendar uma consultoria.',
    instagram: 'https://www.instagram.com/flaviabergman.adv/',
    linkedin: 'https://www.linkedin.com/in/nucomply/',
  },
  areasAtuacao: [
    {
      id: 'preventivo-empresarial',
      titulo: 'Direito Preventivo Empresarial',
      resumo:
        'Análise de riscos, revisão contratual e estruturação jurídica para proteger o patrimônio e evitar litígios.',
    },
    {
      id: 'compliance',
      titulo: 'Compliance',
      resumo:
        'Implementação de programas de integridade, códigos de conduta e governança corporativa alinhados às normas vigentes.',
    },
    {
      id: 'lgpd',
      titulo: 'LGPD (Lei Geral de Proteção de Dados)',
      resumo:
        'Mapeamento de dados, adequação de processos internos, elaboração de políticas de privacidade e gestão de incidentes.',
    },
    {
      id: 'consultivo-trabalhista',
      titulo: 'Advocacia Consultiva Trabalhista',
      resumo:
        'Orientação estratégica na gestão de equipes, auditoria de rotinas de RH e redução de passivos trabalhistas.',
    },
  ] as AreaAtuacao[],
} as const;

export function getWhatsAppUrl(mensagemCustomizada?: string): string | null {
  const { whatsappNumero, whatsappMensagem } = ADVOGADA_INFO.contato;
  if (!whatsappNumero.trim()) return null;

  const texto = mensagemCustomizada?.trim() || whatsappMensagem;
  return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(texto)}`;
}