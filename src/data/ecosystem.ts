export type TriageTrackId =
  | "eletrico_solar"
  | "laudo_pericia"
  | "eletroposto_tcharge"
  | "curso_montador";

export const UNIFUTURO_COURSE_URL =
  "https://unifuturo.edu.br/curso-extensao-programa-de-montadores-e-carregadores-veiculares-eletricos";

export const LINKEDIN_URL = "https://www.linkedin.com/in/rogeriobatistadejesus";

export const PERSONAL_CREDENTIALS = [
  "Engenheiro Eletricista (UNINASSAU)",
  "Técnico em Automação e Eletrotécnica",
  "Técnico em Mecânica Industrial",
  "Técnico em Instrumentação e Controle de Processos Industriais (SENAI)",
];

export interface PersonalPillar {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  actionLabel: string;
  actionTrack?: TriageTrackId;
  externalUrl?: string;
}

export const PERSONAL_PILLARS: PersonalPillar[] = [
  {
    id: "pericias",
    code: "01",
    title: "Perícias técnicas e laudos de engenharia elétrica",
    description:
      "Atuação direta como perito e assistente técnico para processos judiciais, condomínios, empresas e seguradoras. O foco é apurar causas técnicas com medições de campo e documentação normativa clara.",
    deliverables: [
      "Perícia judicial e assistência técnica em engenharia elétrica",
      "Laudos de conformidade (NBR 5410, SPDA e subestações)",
      "Análise de qualidade de energia em quadros gerais (QGB)",
      "Vistorias técnicas para liberação de carregadores em condomínios",
    ],
    actionLabel: "Solicitar laudo ou perícia",
    actionTrack: "laudo_pericia",
  },
  {
    id: "projetos",
    code: "02",
    title: "Consultoria, projetos e implantação em campo",
    description:
      "Condução técnica de obras elétricas de baixa e média tensão, usinas solares, automação industrial com CLP e estações de recarga AC/DC. A experiência acumulada em 7 anos na Energisa e 5 anos na indústria orienta cada especificação.",
    deliverables: [
      "Subestações, aumento de carga e adequação de entrada",
      "Projetos e comissionamento de sistemas solares fotovoltaicos",
      "Automação industrial, painéis elétricos e controle de processos",
      "Implantação de carregadores veiculares rápidos (até 120 kW e 240 kW)",
    ],
    actionLabel: "Orçar projeto ou consultoria",
    actionTrack: "eletrico_solar",
  },
  {
    id: "formacao",
    code: "03",
    title: "Formação prática e extensão universitária",
    description:
      "Transferência de conhecimento técnico para eletricistas, técnicos e integradores que querem atuar com segurança em instalações elétricas modernas, comissionamento e mobilidade elétrica.",
    deliverables: [
      "Programa de Extensão de Montadores e Carregadores Veiculares Elétricos (UniFuturo)",
      "Imersões práticas de comissionamento em BT, fotovoltaico, BESS e eletromobilidade",
      "Palestras e treinamentos técnicos em escolas e eventos do setor (Grau Técnico, ABGD)",
      "Padronização de procedimentos para equipes de campo",
    ],
    actionLabel: "Ver curso de extensão na UniFuturo",
    externalUrl: UNIFUTURO_COURSE_URL,
  },
];

export interface GalleryProject {
  id: string;
  image: string;
  alt: string;
  category: string;
  location: string;
  title: string;
  caption: string;
  featured?: boolean;
}

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "el-viso",
    image: "/images/eletroposto-el-viso.jpg",
    alt: "Eletroposto 24h no Condomínio El Viso em Aracaju com carregador rápido DC 60 kW e AC 7 kW",
    category: "Eletromobilidade",
    location: "Aracaju / SE",
    title: "Eletroposto Condomínio El Viso (DC 60 kW + AC 7 kW)",
    caption:
      "Duas vagas sinalizadas para recarga 24h com carregador rápido DC de 60 kW e carregador AC de 7 kW. Obra executada em parceria entre RJ Soluções e TCharge.",
    featured: true,
  },
  {
    id: "carregador-120kw",
    image: "/images/eletroposto-120kw-pe.jpg",
    alt: "Eng. Rogério Batista ao lado de carregador rápido TCharge de 120 kW em Pernambuco",
    category: "Recarga rápida",
    location: "Pernambuco",
    title: "Implantação de carregador rápido 120 kW",
    caption:
      "Comissionamento e entrega de estação rápida TCharge+ de até 120 kW em pátio comercial no Nordeste.",
  },
  {
    id: "imersao-comissionamento",
    image: "/images/imersao-comissionamento.jpg",
    alt: "Turma da 1ª Imersão de Comissionamento em Baixa Tensão, Fotovoltaico, BESS e Eletromobilidade em Aracaju",
    category: "Capacitação",
    location: "Aracaju / SE",
    title: "1ª Imersão de Comissionamento (BT, FV, BESS e Eletromobilidade)",
    caption:
      "Treinamento prático em sala e bancada com instrumentos de medição, certificação técnica e foco em segurança de campo.",
  },
  {
    id: "solar-inacio-barbosa",
    image: "/images/solar-inacio-barbosa.jpg",
    alt: "Vista aérea de instalação solar fotovoltaica de 4,96 kWp no bairro Inácio Barbosa em Aracaju",
    category: "Energia Solar",
    location: "Inácio Barbosa, Aracaju / SE",
    title: "Usina fotovoltaica residencial de 4,96 kWp",
    caption:
      "Oito módulos de 620 Wp com microinversor Hoymiles instalados sobre telhado cerâmico pela equipe da RJ Soluções.",
  },
  {
    id: "qgb-qualidade",
    image: "/images/obra-qgb-qualidade.jpg",
    alt: "Quadro Geral de Baixa Tensão aberto com analisador de qualidade de energia instalado",
    category: "Diagnóstico elétrico",
    location: "Sergipe",
    title: "Análise de qualidade de energia em QGB",
    caption:
      "Instrumentação em barramento trifásico para apurar oscilações, sobrecarga e balanço de fases em quadros gerais.",
  },
  {
    id: "ufpb-cear",
    image: "/images/ufpb-cear.jpg",
    alt: "Eng. Rogério Batista no Centro de Energias Alternativas e Renováveis da UFPB",
    category: "Pesquisa e parceria",
    location: "João Pessoa / PB",
    title: "Intercâmbio técnico no CEAR / UFPB",
    caption:
      "Conexão com o Centro de Energias Alternativas e Renováveis da UFPB em projetos ligados à gestão dinâmica de carga e transição energética.",
  },
];

export interface CareerEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    period: "2021 até hoje",
    role: "Fundador e Engenheiro Eletricista",
    organization: "R&J Engenharia e Automação (RJ Soluções)",
    location: "Aracaju / SE",
    summary:
      "Fundada em julho de 2021 com Jéssica Santos Silva Batista. Conduz projetos elétricos, consultorias, usinas solares, automação, laudos e engenharia de eletropostos em cinco estados do Nordeste.",
  },
  {
    period: "2015 a 2022 (7 anos)",
    role: "Técnico em Automação e Telecomunicações (I e II)",
    organization: "Energisa",
    location: "Sergipe, Acre e Rondônia",
    summary:
      "Atuação na automação da rede de distribuição de média tensão: configuração de proteção, lógicas e comissionamento de religadores Schneider, NOJA Power, Tavrida, Eaton, Arteche, reguladores e bancos de capacitores.",
  },
  {
    period: "2010 a 2015 (5 anos)",
    role: "Eletricista Especializado a Técnico Eletrônico III (Instrumentação e Automação)",
    organization: "Santista S.A.",
    location: "Nossa Senhora do Socorro / SE",
    summary:
      "Manutenção de subestações e máquinas industriais, calibração de instrumentação, programação de CLP e IHM Siemens, supervisórios Elipse SCADA/E3, upgrades e adequações à NR-12.",
  },
  {
    period: "2005 a 2010",
    role: "Eletricista Industrial e Montador",
    organization: "Soservi, Ebone Porto Climatizadores e RBJ Manutenção",
    location: "Aracaju / SE e Alagoas",
    summary:
      "Base prática em campo com montagem de quadros de comando, eletrocalhas, entradas de energia prediais, sistemas de CFTV e manutenção elétrica industrial.",
  },
];

export const EDUCATION_ITEMS = [
  {
    period: "2018 a 2022",
    course: "Bacharelado em Engenharia Elétrica",
    school: "UNINASSAU",
  },
  {
    period: "2015 a 2016",
    course: "Especialização Técnica em Instrumentação e Controle",
    school: "SENAI",
  },
  {
    period: "2008 a 2010",
    course: "Técnico em Eletrotécnica",
    school: "Colégio Técnico Henrique Hennry",
  },
];

export const CERTIFICATIONS_AND_HIGHLIGHTS = [
  "Gestão de Equipes (Faculdade Estácio)",
  "Liderança e Gestão de Pessoas (FGV Online e Udemy)",
  "Programação de CLP Siemens S7-1200 e Automação Industrial (SENAI)",
  "Prêmio Oxente Sergipe 2023 (destaque profissional e empresarial)",
  "Presença técnica na Intersolar South America e Fórum Potiguar de Energias Renováveis",
];

export interface VerticalItem {
  id: string;
  name: string;
  handle: string;
  role: string;
  coverage: string;
  defaultTrack: TriageTrackId;
  summary: string;
  services: string[];
  facts: string[];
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
    role: "Engenharia elétrica, subestações, solar e automação",
    coverage: "SE, BA, AL, PE e PB",
    defaultTrack: "eletrico_solar",
    summary:
      "Empresa fundada pelo Eng. Rogério Batista com foco em engenharia elétrica, projetos, subestações, energia solar e automação. Atende obras residenciais, comerciais e industriais em cinco estados do Nordeste.",
    services: [
      "Projetos e instalações elétricas residenciais, comerciais e industriais",
      "Subestações, análise de qualidade de energia e aumento de carga",
      "Usinas de energia solar fotovoltaica e O&M preventivo",
      "Engenharia elétrica para implantação de eletropostos",
    ],
    facts: [
      "Mais de 15 anos de experiência técnica acumulada em campo",
      "Atuação em Sergipe, Bahia, Alagoas, Pernambuco e Paraíba",
      "Responsável técnica pelas obras do Eletroposto Padrão",
    ],
    officialUrl: "https://rjsolucoesbr.com.br",
    officialLabel: "Abrir site rjsolucoesbr.com.br",
    secondaryUrl: "https://linktr.ee/rjsolucoes_",
    secondaryLabel: "linktr.ee/rjsolucoes_",
  },
  {
    id: "mea-solutions",
    name: "m&a solutions",
    handle: "@measolutions",
    role: "Energia solar, redes estruturadas e CFTV",
    coverage: "Jabotiana, Aracaju/SE (todo Sergipe)",
    defaultTrack: "eletrico_solar",
    summary:
      "Dimensiona o sistema solar a partir da fatura real da Energisa, sem tabela genérica. A mesma equipe própria que instala os painéis também executa cabeamento de rede, câmeras de segurança e controle de acesso.",
    services: [
      "Projeto, homologação na Energisa e instalação de energia solar",
      "Redes estruturadas, racks, cabeamento e Wi-Fi corporativo",
      "Câmeras de segurança (CFTV) e controle de acesso",
      "Locação de impressoras para empresas",
    ],
    facts: [
      "Sede na Rua Antonio Cabral Tavares, 49, Jabotiana, Aracaju/SE",
      "Equipe própria do projeto até a manutenção pós-obra",
      "Parcelamento em até 18x no cartão ou financiamento Banco BV em até 72x",
    ],
    officialUrl: "https://www.measolutions.com.br/",
    officialLabel: "Abrir site measolutions.com.br",
    secondaryUrl: "https://beacons.ai/measolutions",
    secondaryLabel: "beacons.ai/measolutions",
  },
  {
    id: "tcharge",
    name: "TCharge",
    handle: "@tcharge.br",
    role: "Carregadores veiculares, aplicativo e franquia",
    coverage: "Operação no Brasil",
    defaultTrack: "eletroposto_tcharge",
    summary:
      "Reúne venda de carregadores veiculares, aplicativo Tcharge+ para motoristas encontrarem estações e modelo de franquia para estabelecimentos e investidores montarem seu próprio eletroposto.",
    services: [
      "Franquia de eletroposto comercial TCharge",
      "Venda de carregadores veiculares AC e DC rápidos",
      "Aplicativo Tcharge+ (Google Play e App Store) e sistema Maestro",
      "Expansão de pontos de recarga em condomínios, hotéis e comércios",
    ],
    facts: [
      "Equipamentos usados nas instalações do Eletroposto Padrão e RJ Soluções",
      "Gestão dinâmica de carga Maestro desenvolvida com CEAR, UFPB e EMBRAPII",
      "Modelo pronto para rentabilização de vagas comerciais",
    ],
    officialUrl: "https://tcharge.com.br/links/",
    officialLabel: "Abrir canais tcharge.com.br/links",
  },
  {
    id: "eletroposto-padrao",
    name: "Eletroposto Padrão",
    handle: "@eletroposto.padrao",
    role: "Implantação de eletropostos e extensão UniFuturo",
    coverage: "Aracaju/SE e capacitação nacional",
    defaultTrack: "curso_montador",
    summary:
      "Executa a implantação completa de eletropostos combinando equipamentos TCharge e engenharia da RJ Soluções, além de conduzir o programa de extensão universitária na UniFuturo para formar montadores.",
    services: [
      "Implantação de eletropostos em condomínios, lojas e restaurantes",
      "Adequação do quadro elétrico e medição para vagas de recarga",
      "Programa de Extensão de Montadores e Carregadores Veiculares (UniFuturo)",
      "Apoio executivo na estruturação jurídica e de investimentos",
    ],
    facts: [
      "Obras executadas no Cond. Groelândia, B&M, Les Alphes, China In Box e Evovoltz",
      "Equipamentos TCharge instalados com engenharia da RJ Soluções",
      "Formação de extensão universitária para eletricistas e integradores",
    ],
    officialUrl: "https://eletroposto-padrao.vercel.app",
    officialLabel: "Abrir portal Eletroposto Padrão",
    secondaryUrl: UNIFUTURO_COURSE_URL,
    secondaryLabel: "Curso de Extensão UniFuturo",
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
    label: "Projeto elétrico ou energia solar",
    shortLabel: "Elétrica e Solar",
    routedBrand: "RJ Soluções e m&a solutions",
    responsibleTeam: "Comercial técnico (Jéssica / Engenharia RJ)",
    sla: "Retorno em até 2h úteis",
    profiles: [
      "Casa ou apartamento",
      "Condomínio",
      "Comércio, clínica ou escritório",
      "Galpão ou indústria",
    ],
    needs: [
      "Reduzir a conta de luz com energia solar",
      "Projeto elétrico, aumento de carga ou subestação",
      "Energia solar junto com rede de internet e câmeras",
      "Manutenção ou ampliação de sistema que já existe",
    ],
    requiredDocs: [
      "Foto da última fatura de energia (Energisa ou distribuidora local)",
      "Informação sobre o tipo de telhado ou área disponível",
    ],
    synergySuggestion: {
      targetBrand: "Eletroposto Padrão + TCharge",
      title: "Deixar o ponto pronto para carregador veicular",
      description:
        "Na mesma visita técnica do projeto solar ou elétrico, já avaliamos a carga do quadro para instalar carregador de carro elétrico no futuro.",
    },
  },
  laudo_pericia: {
    id: "laudo_pericia",
    label: "Laudo técnico ou perícia elétrica",
    shortLabel: "Laudo e Perícia",
    routedBrand: "Eng. Rogério Batista (RJ Soluções)",
    responsibleTeam: "Atendimento direto com o Eng. Rogério Batista",
    sla: "Análise direta com o engenheiro",
    profiles: [
      "Escritório de advocacia ou processo judicial",
      "Síndico ou administradora de condomínio",
      "Empresa ou indústria",
      "Proprietário de imóvel",
    ],
    needs: [
      "Perícia elétrica judicial ou assistência técnica",
      "Laudo de conformidade (NBR 5410, SPDA ou subestação)",
      "Investigação de falha, sobrecarga ou sinistro elétrico",
      "Vistoria técnica para liberar carregadores em condomínio",
    ],
    requiredDocs: [
      "Resumo do caso ou número do processo, se houver",
      "Fotos do quadro geral ou planta elétrica do local",
    ],
    synergySuggestion: {
      targetBrand: "RJ Soluções",
      title: "Orçamento da correção junto com o laudo",
      description:
        "Se a vistoria apontar ajustes normativos no quadro ou na subestação, a equipe da RJ Soluções já entrega o custo da execução.",
    },
  },
  eletroposto_tcharge: {
    id: "eletroposto_tcharge",
    label: "Carregador veicular ou eletroposto",
    shortLabel: "Carregador e Eletroposto",
    routedBrand: "Eletroposto Padrão e TCharge",
    responsibleTeam: "Mobilidade elétrica + Engenharia RJ",
    sla: "Estudo inicial em até 4h úteis",
    profiles: [
      "Investidor ou interessado em franquia TCharge",
      "Estabelecimento comercial (restaurante, clínica, loja)",
      "Condomínio residencial",
      "Casa particular",
    ],
    needs: [
      "Montar um eletroposto comercial ou franquia TCharge",
      "Instalar carregadores em condomínio com medição individual",
      "Instalar carregador residencial com adequação do quadro",
      "Comprar equipamento carregador com instalação técnica",
    ],
    requiredDocs: [
      "Foto do quadro geral de distribuição e do disjuntor de entrada",
      "Quantidade inicial de vagas previstas para recarga",
    ],
    synergySuggestion: {
      targetBrand: "m&a solutions + RJ Soluções",
      title: "Usina solar e câmeras na área de recarga",
      description:
        "Podemos incluir o cálculo de energia solar para abater o consumo dos carregadores e instalar CFTV com Wi-Fi dedicado na vaga.",
    },
  },
  curso_montador: {
    id: "curso_montador",
    label: "Curso de montador de carregadores",
    shortLabel: "Curso UniFuturo",
    routedBrand: "Eletroposto Padrão (Extensão UniFuturo)",
    responsibleTeam: "Coordenação de turmas",
    sla: "Envio imediato da ementa e datas",
    profiles: [
      "Eletricista ou técnico em eletrotécnica",
      "Engenheiro eletricista ou estudante de engenharia",
      "Integrador de energia solar",
      "Empresa querendo treinar equipe própria",
    ],
    needs: [
      "Garantir vaga na próxima turma do programa de extensão",
      "Receber grade curricular, carga horária e valor",
      "Fechar turma corporativa para equipe técnica",
      "Entender como atuar na instalação de carregadores",
    ],
    requiredDocs: [
      "Experiência atual na área elétrica ou solar",
      "Cidade onde pretende atuar como montador",
    ],
    synergySuggestion: {
      targetBrand: "TCharge + Eletroposto Padrão",
      title: "Padrão técnico de instalação TCharge",
      description:
        "Quem conclui a formação aprende a instalar seguindo o mesmo padrão usado nas obras do Eletroposto Padrão com equipamentos TCharge.",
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
    label: "Clínica em Aracaju (Solar + Vagas)",
    track: "eletrico_solar",
    profile: "Comércio, clínica ou escritório",
    region: "Aracaju / SE",
    need: "Reduzir a conta de luz com energia solar",
    contactName: "Carlos Eduardo (Clínica Jardins)",
    extraNote:
      "Conta Energisa em torno de R$ 4.800/mês e 12 vagas no estacionamento.",
  },
  {
    label: "Síndico na Atalaia (Eletroposto)",
    track: "eletroposto_tcharge",
    profile: "Condomínio residencial",
    region: "Aracaju / SE",
    need: "Instalar carregadores em condomínio com medição individual",
    contactName: "Marina Costa (Cond. Atalaia)",
    extraNote:
      "Quatro moradores já têm carro elétrico ou híbrido e pediram estudo de carga.",
  },
  {
    label: "Galpão na BA (Subestação / Laudo)",
    track: "laudo_pericia",
    profile: "Empresa ou indústria",
    region: "Bahia (BA)",
    need: "Laudo de conformidade (NBR 5410, SPDA ou subestação)",
    contactName: "Roberto Lima (Logística Feira)",
    extraNote: "Ampliação de galpão prevista para o próximo trimestre.",
  },
  {
    label: "Integrador Solar em PE (Curso)",
    track: "curso_montador",
    profile: "Integrador de energia solar",
    region: "Pernambuco (PE)",
    need: "Garantir vaga na próxima turma do programa de extensão",
    contactName: "Thiago Moura",
    extraNote: "Já trabalha com fotovoltaico e quer passar a instalar wallbox.",
  },
];

export interface SynergyCase {
  id: string;
  title: string;
  captureInPractice: string;
  commercialResult: string;
  steps: {
    stage: string;
    company: string;
    detail: string;
  }[];
}

export const SYNERGY_CASES: SynergyCase[] = [
  {
    id: "solar-para-eletroposto",
    title: "De Energia Solar para Mobilidade Elétrica",
    captureInPractice:
      "Na mesma visita técnica do dimensionamento solar, o engenheiro já confere o quadro geral e entrega o estudo de viabilidade com pré-disposição para carregador veicular abastecido pela própria usina.",
    commercialResult:
      "Aumenta o ticket médio da obra sem custo extra de aquisição e traz o cliente para a base da TCharge.",
    steps: [
      {
        stage: "Etapa 1 · Entrada",
        company: "m&a solutions",
        detail:
          "Dimensionamento solar pela fatura da Energisa e financiamento pelo Banco BV.",
      },
      {
        stage: "Etapa 2 · Engenharia",
        company: "RJ Soluções",
        detail:
          "Verificação da capacidade do quadro de carga e reserva de circuito dedicado.",
      },
      {
        stage: "Etapa 3 · Expansão",
        company: "Eletroposto Padrão + TCharge",
        detail:
          "Instalação do carregador veicular com equipamento homologado na mesma estrutura.",
      },
    ],
  },
  {
    id: "adequacao-para-infra",
    title: "De Adequação Elétrica para Infraestrutura Completa",
    captureInPractice:
      "Com a obra elétrica e as eletrocalhas abertas, a equipe já orça a passagem simultânea de cabeamento estruturado, câmeras de segurança, controle de acesso e ponto de recarga.",
    commercialResult:
      "Retém dentro do grupo a receita de TI, CFTV e mobilidade que normalmente iria para terceiros, com o cliente resolvendo tudo com um único responsável.",
    steps: [
      {
        stage: "Etapa 1 · Entrada",
        company: "RJ Soluções",
        detail:
          "Projeto elétrico, aumento de carga, reforma de quadros ou subestação.",
      },
      {
        stage: "Etapa 2 · Infraestrutura",
        company: "m&a solutions",
        detail:
          "Redes estruturadas, Wi-Fi corporativo, CFTV e controle de acesso na mesma obra.",
      },
      {
        stage: "Etapa 3 · Expansão",
        company: "Eletroposto Padrão",
        detail:
          "Instalação ou pré-disposição de ponto de recarga veicular no estacionamento.",
      },
    ],
  },
  {
    id: "franquia-chave-na-mao",
    title: "De Franquia TCharge para Entrega Chave na Mão",
    captureInPractice:
      "Assim que o investidor ou estabelecimento escolhe o equipamento TCharge, o próprio grupo assume o projeto elétrico, a homologação e a segurança eletrônica da baia.",
    commercialResult:
      "Reduz o prazo até o ponto começar a operar no App Tcharge+ e captura a receita da obra elétrica e do monitoramento no mesmo contrato.",
    steps: [
      {
        stage: "Etapa 1 · Entrada",
        company: "TCharge",
        detail:
          "Definição do modelo de carregador e ativação do ponto comercial no App Tcharge+.",
      },
      {
        stage: "Etapa 2 · Engenharia",
        company: "RJ Soluções",
        detail:
          "Projeto elétrico, estudo de carga, adequação de entrada e homologação junto à concessionária.",
      },
      {
        stage: "Etapa 3 · Operação segura",
        company: "m&a solutions",
        detail:
          "Rede dedicada para conectividade do carregador, câmeras CFTV e controle de acesso na área.",
      },
    ],
  },
];
