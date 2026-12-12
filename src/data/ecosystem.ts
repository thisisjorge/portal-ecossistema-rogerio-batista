export type TriageTrackId =
  | "eletrico_solar"
  | "laudo_pericia"
  | "eletroposto_tcharge"
  | "curso_montador";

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
    role: "Engenharia elétrica, subestações e energia solar",
    coverage: "SE, BA, AL, PE e PB",
    defaultTrack: "eletrico_solar",
    summary:
      "Atua há mais de 15 anos com projetos e execuções elétricas em casas, comércios e indústrias. Faz desde a adequação de entrada de energia e subestação até usinas solares e automação.",
    services: [
      "Projetos e instalações elétricas residenciais, comerciais e industriais",
      "Subestações e aumento de carga junto à concessionária",
      "Sistemas fotovoltaicos e automação elétrica",
      "Suporte de engenharia para implantação de eletropostos",
    ],
    facts: [
      "Mais de 15 anos de obra elétrica em campo",
      "Atendimento em cinco estados do Nordeste (SE, BA, AL, PE e PB)",
      "Assina a engenharia elétrica das instalações do Eletroposto Padrão",
    ],
    officialUrl: "https://linktr.ee/rjsolucoes_",
    officialLabel: "Abrir canais da RJ Soluções",
    secondaryUrl: "https://rjsolucoesbr.com.br",
    secondaryLabel: "rjsolucoesbr.com.br",
  },
  {
    id: "mea-solutions",
    name: "m&a solutions",
    handle: "@measolutions",
    role: "Energia solar, redes estruturadas e CFTV",
    coverage: "Jabotiana, Aracaju/SE (todo Sergipe)",
    defaultTrack: "eletrico_solar",
    summary:
      "Dimensiona o sistema solar a partir da fatura real da Energisa, sem tabela pronta. A mesma equipe própria que instala os painéis também executa cabeamento de rede, câmeras de segurança e controle de acesso.",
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
    officialLabel: "Abrir site da m&a solutions",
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
      "Reúne a venda de carregadores veiculares, o aplicativo Tcharge+ para motoristas encontrarem pontos de recarga e o modelo de franquia para quem quer montar e rentabilizar um eletroposto próprio.",
    services: [
      "Franquia de eletroposto comercial TCharge",
      "Venda de carregadores veiculares pela loja oficial",
      "Aplicativo Tcharge+ disponível na Google Play e na App Store",
      "Implantação de estações em pontos comerciais e corredores urbanos",
    ],
    facts: [
      "Equipamentos utilizados nas obras do Eletroposto Padrão",
      "Gestão de recarga e mapa de estações pelo App Tcharge+",
      "Modelo aberto para estabelecimentos comerciais e investidores",
    ],
    officialUrl: "https://tcharge.com.br/links/",
    officialLabel: "Abrir links da TCharge",
  },
  {
    id: "eletroposto-padrao",
    name: "Eletroposto Padrão",
    handle: "@eletroposto.padrao",
    role: "Implantação de eletropostos e curso de extensão",
    coverage: "Aracaju/SE e capacitação nacional",
    defaultTrack: "curso_montador",
    summary:
      "Executa a instalação completa de pontos de recarga combinando os equipamentos da TCharge com a engenharia da RJ Soluções. Também conduz o programa de extensão universitária na UniFuturo para formar montadores.",
    services: [
      "Instalação de eletropostos em condomínios, lojas e restaurantes",
      "Adequação do quadro elétrico e medição para vagas de recarga",
      "Programa de Extensão de Montadores de Carregadores Veiculares (UniFuturo)",
      "Apoio executivo na estruturação jurídica e de investimentos do ponto",
    ],
    facts: [
      "Obras executadas no Cond. Groelândia, B&M, Les Alphes e China In Box",
      "Hardware TCharge instalado com responsabilidade técnica da RJ Soluções",
      "Formação prática de extensão universitária para eletricistas e integradores",
    ],
    officialUrl:
      "https://unifuturo.edu.br/curso-extensao-programa-de-montadores-e-carregadores-veiculares-eletricos",
    officialLabel: "Ver curso de extensão UniFuturo",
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
    extraNote: "Conta Energisa em torno de R$ 4.800/mês e 12 vagas no estacionamento.",
  },
  {
    label: "Síndico na Atalaia (Eletroposto)",
    track: "eletroposto_tcharge",
    profile: "Condomínio residencial",
    region: "Aracaju / SE",
    need: "Instalar carregadores em condomínio com medição individual",
    contactName: "Marina Costa (Cond. Atalaia)",
    extraNote: "Quatro moradores já têm carro elétrico ou híbrido e pediram estudo de carga.",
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
