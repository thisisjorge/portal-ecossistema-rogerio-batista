export type TriageTrackId =
  | "eletrico_solar"
  | "laudo_pericia"
  | "eletroposto_tcharge"
  | "curso_montador";

export interface VerticalItem {
  id: string;
  name: string;
  handle: string;
  tagline: string;
  coverage: string;
  accent: "amber" | "green" | "navy" | "teal";
  defaultTrack: TriageTrackId;
  summary: string;
  services: string[];
  highlights: string[];
  officialUrl: string;
  officialLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
}

export const VERTICALS: VerticalItem[] = [
  {
    id: "rj-solucoes",
    name: "RJ Soluções",
    handle: "@rjsolucoes_",
    tagline: "Engenharia Elétrica, Energia Solar e Automação",
    coverage: "SE · BA · AL · PE · PB",
    accent: "amber",
    defaultTrack: "eletrico_solar",
    summary:
      "Mais de 15 anos de atuação em projetos e execuções elétricas de baixa e média tensão, usinas solares, subestações e automação para imóveis residenciais, comerciais e industriais.",
    services: [
      "Projetos e instalações elétricas residenciais, comerciais e industriais",
      "Subestações e adequação de entrada de energia",
      "Sistemas de energia solar fotovoltaica",
      "Automação elétrica e suporte técnico especializado",
    ],
    highlights: [
      "+15 anos de engenharia em campo",
      "Atuação em 5 estados do Nordeste",
      "Responsável técnica pela engenharia do Eletroposto Padrão",
    ],
    officialUrl: "https://linktr.ee/rjsolucoes_",
    officialLabel: "Acessar canais RJ Soluções",
    secondaryUrl: "https://rjsolucoesbr.com.br",
    secondaryLabel: "rjsolucoesbr.com.br",
  },
  {
    id: "mea-solutions",
    name: "m&a solutions",
    handle: "@measolutions",
    tagline: "Energia Solar, Redes Estruturadas e Segurança Eletrônica",
    coverage: "Aracaju/SE (Jabotiana) · Todo Sergipe",
    accent: "teal",
    defaultTrack: "eletrico_solar",
    summary:
      "Unidade focada em geração própria de energia solar dimensionada pela fatura real da Energisa, combinada com infraestrutura de TI, cabeamento estruturado, CFTV e controle de acesso em uma única equipe.",
    services: [
      "Projeto e instalação de energia solar (residencial, comercial e industrial)",
      "Redes estruturadas, cabeamento, racks e Wi-Fi corporativo",
      "Projetos e instalação de câmeras de segurança (CFTV)",
      "Controle de acesso e locação de impressoras",
    ],
    highlights: [
      "Equipe própria do projeto à manutenção",
      "Homologação junto à Energisa",
      "Condições via cartão (até 18x) ou financiamento Banco BV (até 72x)",
    ],
    officialUrl: "https://www.measolutions.com.br/",
    officialLabel: "Visitar site m&a solutions",
    secondaryUrl: "https://beacons.ai/measolutions",
    secondaryLabel: "beacons.ai/measolutions",
  },
  {
    id: "tcharge",
    name: "TCharge",
    handle: "@tcharge.br",
    tagline: "Rede, Equipamentos e Franquia de Recarga Veicular",
    coverage: "Operação Nacional · Brasil",
    accent: "green",
    defaultTrack: "eletroposto_tcharge",
    summary:
      "Plataforma de mobilidade elétrica que reúne equipamentos de recarga, aplicativo Tcharge+ para motoristas e modelo de franquia para investidores e estabelecimentos montarem seu próprio eletroposto.",
    services: [
      "Modelo de franquia: seja dono de um Eletroposto TCharge",
      "Fornecimento de carregadores veiculares e loja oficial",
      "Aplicativo Tcharge+ (Google Play e App Store) para localização e recarga",
      "Expansão de pontos de recarga em corredores comerciais e urbanos",
    ],
    highlights: [
      "App Tcharge+ integrado à rede de estações",
      "Equipamentos homologados usados no Eletroposto Padrão",
      "Foco em rentabilização de vagas e mobilidade limpa",
    ],
    officialUrl: "https://tcharge.com.br/links/",
    officialLabel: "Acessar links TCharge",
  },
  {
    id: "eletroposto-padrao",
    name: "Eletroposto Padrão",
    handle: "@eletroposto.padrao",
    tagline: "Implantação Técnica e Formação de Montadores",
    coverage: "Aracaju/SE · Capacitação Nacional",
    accent: "navy",
    defaultTrack: "curso_montador",
    summary:
      "Frente dedicada à implantação padronizada de eletropostos — unindo equipamentos TCharge e engenharia elétrica da RJ Soluções — além do programa de extensão universitária para formação de montadores.",
    services: [
      "Implantação completa de eletropostos para condomínios e comércios",
      "Adequação técnica com engenharia RJ Soluções e hardware TCharge",
      "Programa de Extensão de Montadores de Carregadores Veiculares (UniFuturo)",
      "Apoio executivo em estruturação jurídica e de investimentos",
    ],
    highlights: [
      "Cases instalados: Cond. Groelândia, B&M, Les Alphes e China In Box",
      "Integração nativa entre equipamento e engenharia",
      "Certificação em extensão para instaladores elétricos",
    ],
    officialUrl:
      "https://unifuturo.edu.br/curso-extensao-programa-de-montadores-e-carregadores-veiculares-eletricos",
    officialLabel: "Programa de Extensão UniFuturo",
  },
];

export interface TriageTrackConfig {
  id: TriageTrackId;
  label: string;
  shortLabel: string;
  routedBrand: string;
  responsibleTeam: string;
  sla: string;
  profiles: string[];
  needs: string[];
  requiredDocs: string[];
  synergySuggestion: {
    targetBrand: string;
    title: string;
    description: string;
  };
}

export const TRIAGE_TRACKS: Record<TriageTrackId, TriageTrackConfig> = {
  eletrico_solar: {
    id: "eletrico_solar",
    label: "Projeto Elétrico / Energia Solar",
    shortLabel: "Elétrico & Solar",
    routedBrand: "RJ Soluções + m&a solutions",
    responsibleTeam: "Comercial Técnico (Jéssica / Engenharia RJ)",
    sla: "Retorno técnico em até 2h úteis",
    profiles: [
      "Residencial (casa / alto consumo)",
      "Condomínio",
      "Comercial (loja / clínica / escritório)",
      "Industrial / Galpão",
    ],
    needs: [
      "Redução de conta de luz com Energia Solar",
      "Projeto elétrico ou adequação de carga / subestação",
      "Energia Solar + Rede Estruturada / CFTV na mesma obra",
      "Manutenção ou ampliação de sistema existente",
    ],
    requiredDocs: [
      "Foto da última fatura de energia (Energisa ou distribuidora local)",
      "Tipo de telhado ou área disponível para instalação",
    ],
    synergySuggestion: {
      targetBrand: "Eletroposto Padrão + TCharge",
      title: "Viabilidade de ponto de recarga veicular inclusa",
      description:
        "Aproveitar a visita técnica do dimensionamento solar ou elétrico para deixar a pré-disposição de carga para carregador veicular.",
    },
  },
  laudo_pericia: {
    id: "laudo_pericia",
    label: "Laudo Técnico / Perícia Elétrica",
    shortLabel: "Laudo & Perícia",
    routedBrand: "Eng. Rogério Batista · RJ Soluções",
    responsibleTeam: "Atendimento Direto — Eng. Rogério Batista",
    sla: "Triagem prioritária com o engenheiro",
    profiles: [
      "Escritório Jurídico / Processo Judicial",
      "Condomínio / Síndico",
      "Empresa / Indústria",
      "Proprietário de Imóvel",
    ],
    needs: [
      "Perícia elétrica judicial ou assistência técnica",
      "Laudo de conformidade (NBR 5410 / SPDA / Subestação)",
      "Diagnóstico de falha, sinistro ou sobrecarga elétrica",
      "Vistoria técnica para liberação de carregadores em condomínio",
    ],
    requiredDocs: [
      "Breve relato técnico ou número de processo/demanda",
      "Plantas elétricas ou fotos do quadro geral (se disponíveis)",
    ],
    synergySuggestion: {
      targetBrand: "RJ Soluções",
      title: "Execução imediata das adequações apontadas no laudo",
      description:
        "Após a emissão do diagnóstico ou laudo, a equipe da RJ Soluções pode orçar e executar as correções normativas sem retrabalho.",
    },
  },
  eletroposto_tcharge: {
    id: "eletroposto_tcharge",
    label: "Carregador Veicular / Eletroposto",
    shortLabel: "Eletroposto & TCharge",
    routedBrand: "Eletroposto Padrão + TCharge",
    responsibleTeam: "Especialista Mobilidade Elétrica + Engenharia RJ",
    sla: "Estudo preliminar em até 4h úteis",
    profiles: [
      "Investidor / Franqueado TCharge",
      "Estabelecimento Comercial (restaurante, clínica, shopping)",
      "Condomínio Residencial",
      "Residência Particular",
    ],
    needs: [
      "Montar um Eletroposto comercial / Franquia TCharge",
      "Instalar carregador(es) em condomínio com medição individual",
      "Instalação residencial com adequação do quadro elétrico",
      "Compra de equipamento carregador + instalação homologada",
    ],
    requiredDocs: [
      "Foto do quadro geral de distribuição e disjuntor de entrada",
      "Quantidade inicial de vagas previstas para recarga",
    ],
    synergySuggestion: {
      targetBrand: "m&a solutions + RJ Soluções",
      title: "Geração solar + CFTV + conectividade do ponto",
      description:
        "Integrar energia solar para abater o custo de recarga e instalar CFTV/Wi-Fi estruturado da m&a solutions na área do eletroposto.",
    },
  },
  curso_montador: {
    id: "curso_montador",
    label: "Curso de Montador (Extensão)",
    shortLabel: "Curso de Montador",
    routedBrand: "Eletroposto Padrão · Extensão UniFuturo",
    responsibleTeam: "Coordenação Acadêmica e Turmas",
    sla: "Envio imediato de ementa e próximas turmas",
    profiles: [
      "Eletricista / Técnico em Eletrotécnica",
      "Engenheiro Eletricista / Estudante de Engenharia",
      "Integrador de Energia Solar buscando nova receita",
      "Empresa querendo capacitar equipe própria",
    ],
    needs: [
      "Inscrição na próxima turma do Programa de Extensão UniFuturo",
      "Receber grade curricular, carga horária e investimento",
      "Turma fechada / treinamento corporativo para equipe",
      "Parceria técnica para atuação como montador credenciado",
    ],
    requiredDocs: [
      "Formação ou experiência atual na área elétrica",
      "Preferência de formato e cidade de atuação",
    ],
    synergySuggestion: {
      targetBrand: "TCharge + Eletroposto Padrão",
      title: "Conexão com rede prática de instalações",
      description:
        "Profissionais formados passam a conhecer o padrão técnico de instalação dos equipamentos TCharge utilizados nas obras do grupo.",
    },
  },
};

export const REGIONS = [
  "Aracaju / SE",
  "Interior de Sergipe (SE)",
  "Bahia (BA)",
  "Alagoas (AL)",
  "Pernambuco (PE)",
  "Paraíba (PB)",
  "Outro estado (Brasil)",
];

export interface DemoPreset {
  label: string;
  track: TriageTrackId;
  profile: string;
  region: string;
  need: string;
  contactName: string;
  extraNote: string;
}

export const DEMO_PRESETS: DemoPreset[] = [
  {
    label: "Empresário em Aracaju (Solar + Eletroposto)",
    track: "eletrico_solar",
    profile: "Comercial (loja / clínica / escritório)",
    region: "Aracaju / SE",
    need: "Redução de conta de luz com Energia Solar",
    contactName: "Carlos Eduardo (Clínica Jardins)",
    extraNote: "Conta média Energisa ~R$ 4.800/mês e estacionamento com 12 vagas.",
  },
  {
    label: "Síndico interessado em Eletroposto",
    track: "eletroposto_tcharge",
    profile: "Condomínio Residencial",
    region: "Aracaju / SE",
    need: "Instalar carregador(es) em condomínio com medição individual",
    contactName: "Marina Costa (Cond. Atalaia)",
    extraNote: "4 moradores já possuem híbridos/elétricos e pediram estudo de carga.",
  },
  {
    label: "Indústria na BA (Subestação / Laudo)",
    track: "laudo_pericia",
    profile: "Empresa / Indústria",
    region: "Bahia (BA)",
    need: "Laudo de conformidade (NBR 5410 / SPDA / Subestação)",
    contactName: "Roberto Lima (Logística Feira)",
    extraNote: "Expansão de galpão prevista para o próximo trimestre.",
  },
  {
    label: "Integrador Solar (Curso UniFuturo)",
    track: "curso_montador",
    profile: "Integrador de Energia Solar buscando nova receita",
    region: "Pernambuco (PE)",
    need: "Inscrição na próxima turma do Programa de Extensão UniFuturo",
    contactName: "Thiago Moura",
    extraNote: "Já instala sistemas fotovoltaicos e quer atender demandas de wallbox.",
  },
];

export interface SynergyCase {
  id: string;
  title: string;
  entryBrand: string;
  entryAction: string;
  expansionBrands: string[];
  expansionAction: string;
  businessImpact: string;
  flowSteps: {
    stage: string;
    brand: string;
    detail: string;
  }[];
}

export const SYNERGY_CASES: SynergyCase[] = [
  {
    id: "solar-para-eletroposto",
    title: "De Energia Solar para Mobilidade Elétrica",
    entryBrand: "m&a solutions / RJ Soluções",
    entryAction:
      "Cliente solicita projeto fotovoltaico para residência de alto padrão ou empresa.",
    expansionBrands: ["Eletroposto Padrão", "TCharge"],
    expansionAction:
      "Na mesma visita técnica, o engenheiro entrega o estudo de viabilidade e pré-disposição para carregador veicular abastecido pela própria usina solar.",
    businessImpact:
      "Eleva o ticket médio da obra sem custo adicional de prospecção e posiciona o cliente dentro do ecossistema TCharge.",
    flowSteps: [
      {
        stage: "Entrada",
        brand: "m&a solutions",
        detail: "Dimensionamento solar pela fatura Energisa + financiamento Banco BV.",
      },
      {
        stage: "Engenharia",
        brand: "RJ Soluções",
        detail: "Verificação do quadro de carga e reserva de circuito dedicado.",
      },
      {
        stage: "Expansão",
        brand: "Eletroposto Padrão + TCharge",
        detail: "Instalação do carregador veicular com equipamento homologado.",
      },
    ],
  },
  {
    id: "obra-para-infra-ti",
    title: "De Adequação Elétrica para Infraestrutura Completa",
    entryBrand: "RJ Soluções",
    entryAction:
      "Comércio, clínica ou galpão contrata reforma elétrica, subestação ou automação.",
    expansionBrands: ["m&a solutions"],
    expansionAction:
      "Aproveitando eletrocalhas e equipe em campo, a m&a solutions executa cabeamento estruturado, Wi-Fi corporativo, CFTV e controle de acesso.",
    businessImpact:
      "O cliente resolve toda a infraestrutura técnica com um único responsável e o grupo retém uma receita que normalmente iria para terceiros.",
    flowSteps: [
      {
        stage: "Entrada",
        brand: "RJ Soluções",
        detail: "Projeto elétrico, subestação e adequação normativa da obra.",
      },
      {
        stage: "Integração",
        brand: "m&a solutions",
        detail: "Passagem simultânea de rede estruturada, rack e câmeras CFTV.",
      },
      {
        stage: "Continuidade",
        brand: "Ecossistema Unificado",
        detail: "Manutenção preventiva e suporte único para o gestor do imóvel.",
      },
    ],
  },
  {
    id: "franquia-para-engenharia",
    title: "De Franquia TCharge para Entrega Chave na Mão",
    entryBrand: "TCharge",
    entryAction:
      "Investidor ou estabelecimento decide instalar um ponto de recarga comercial TCharge.",
    expansionBrands: ["RJ Soluções", "Eletroposto Padrão", "m&a solutions"],
    expansionAction:
      "RJ Soluções assina a adequação elétrica e ART; Eletroposto Padrão executa a montagem; m&a solutions garante conectividade e monitoramento por câmeras.",
    businessImpact:
      "Reduz o prazo entre o fechamento do ponto e o início da operação no App Tcharge+, com controle total de qualidade técnica.",
    flowSteps: [
      {
        stage: "Entrada",
        brand: "TCharge",
        detail: "Definição do equipamento e modelo de operação no App Tcharge+.",
      },
      {
        stage: "Implantação",
        brand: "RJ Soluções + Eletroposto Padrão",
        detail: "Estudo de carga, adequação elétrica, montagem e comissionamento.",
      },
      {
        stage: "Operação Segura",
        brand: "m&a solutions",
        detail: "Conectividade estável, CFTV na baia de recarga e opção de usina solar.",
      },
    ],
  },
];
