import type { Entry } from "./catalog";
import { areas, categories, people, proposal } from "./catalog";
import news from "./news.json";
import options from "./options.json";
import units from "./unidades.json";
export const company = "/para-empresas";
export const person = "/para-voce";
export const contact = "/contato";
export const magazine = "/noticias";
export const about = "/sobre-nos";
export const gyms =
  "/para-empresas/promocaodasaude/ginastica-laboral/FreeComponent123content292.shtml";
export const education = people[0].href;
export const care = people[1].href;
export const schools = areas[0].items;
export const clinics = areas[1].items;
export const business = areas[2].items;
export const services = [...schools, ...clinics, ...business].filter(
  (a) => a.href.startsWith("/") && a.href !== proposal
);
export const pages = [
  person,
  company,
  about,
  contact,
  magazine,
  "/unidades",
  proposal,
  gyms,
  ...[...people, ...categories, ...services, ...units, ...news, ...options].map(
    (a) => a.href
  ),
];
export const aliases: Record<string, string> = {
  "/educacao": education,
  "/saude": care,
  "/empresas": company,
};
export const headlines = news
  .filter((n, i) => news.findIndex((item) => item.name === n.name) === i)
  .sort((a, b) =>
    b.kind
      .split("/")
      .reverse()
      .join("")
      .localeCompare(a.kind.split("/").reverse().join(""))
  );
export const sections = [
  {
    name: "Para você",
    href: person,
    kind: "Estude, cuide da saúde e encontre atendimento perto de casa.",
  },
  {
    name: "Para empresas",
    href: company,
    kind: "Encontre soluções de saúde e segurança para a sua equipe.",
  },
  {
    name: "Unidades",
    href: "/unidades",
    kind: "Encontre escolas e postos de saúde em Pernambuco.",
  },
  {
    name: "Sobre o SESI",
    href: about,
    kind: "O Serviço Social da Indústria aproxima escolas, trabalhadores e empresas em Pernambuco.",
  },
  {
    name: "Notícias",
    href: magazine,
    kind: "Acompanhe as ações do SESI em Pernambuco.",
  },
  {
    name: "Fale com o SESI",
    href: contact,
    kind: "Escolha o assunto e prepare a sua mensagem para a equipe de atendimento.",
  },
  {
    name: "Ginástica na empresa",
    href: gyms,
    kind: "Organize uma sessão de atividade física no local de trabalho.",
  },
  ...people,
  ...categories,
  ...business,
  ...schools,
  ...clinics,
  ...options,
  ...units,
  ...news,
];
export function lookup(path: string) {
  return sections.find((s) => s.href === path);
}
export function parent(path: string) {
  return path.slice(0, path.lastIndexOf("/")) || "/";
}
export function list(path: string): Entry[] {
  if (path === person) {
    return people;
  }
  if (path === company) {
    return categories;
  }
  if (path === education) {
    return schools;
  }
  if (path === care) {
    return clinics;
  }
  if (path === schools[0].href) {
    return schools.slice(4, 7);
  }
  if (path === business[6].href) {
    return [sections[6]];
  }
  return [
    ...services.filter((s) => parent(s.href) === path),
    ...options.filter((o) => o.parent === path),
  ];
}
export function art(path: string) {
  if (path.startsWith(company)) {
    return "industria";
  }
  if (path.startsWith(care)) {
    return "saude";
  }
  if (path === about || path === "/unidades") {
    return "agreste";
  }
  return "escola";
}
export const details: Record<string, [string, string, string]> = {
  "educacao-basica": [
    "Uma escola para cada etapa",
    "A rede oferece ensino fundamental e médio. A partir da unidade escolhida, consulte os anos atendidos, as turmas e os critérios de matrícula.",
    "Na escola, os alunos trabalham em equipe para construir protótipos e explorar ciência e tecnologia. Conheça os projetos e a proposta do ensino médio.",
  ],
  eja: [
    "Retome os estudos no seu ritmo",
    "Para o ensino fundamental, a referência é ter pelo menos 15 anos e o 5º ano concluído. Para o médio, é preciso ter 18 anos ou mais e ter concluído o fundamental.",
    "Há oferta online com apoio das unidades. Caruaru e Vasco da Gama também têm opção semipresencial. Verifique o edital, os documentos e as turmas disponíveis antes de se inscrever.",
  ],
  "educacao-continuada": [
    "Cursos online gratuitos",
    "Estude no seu horário com cursos autoinstrucionais. Entre os temas estão finanças pessoais, gestão do tempo, comunicação e relações no trabalho.",
    "Você precisa de acesso à internet e conhecimentos básicos de informática. Confirme o período de inscrição e a oferta atual com a equipe de educação.",
  ],
  gratuidade: [
    "Como consultar oportunidades",
    "Os critérios dependem do edital, do ano escolar e da unidade. A página oficial de gratuidade está indisponível para consulta neste protótipo.",
    "Escolha uma escola e pergunte pelo edital em vigor, pelas datas de inscrição e pela documentação necessária.",
  ],
  robotica: [
    "Da programação à montagem",
    "Em equipe, os estudantes desenham soluções, programam movimentos e testam robôs em desafios práticos.",
    "O trabalho conecta matemática, ciência e tecnologia e cria oportunidades para apresentar projetos em torneios de robótica.",
  ],
  "cultura-maker": [
    "Aprender fazendo",
    "Nas oficinas, estudantes investigam problemas, desenham ideias e constroem protótipos para testar o que aprenderam em sala.",
    "Para saber quais atividades fazem parte do ano escolar do seu filho, consulte a equipe da unidade.",
  ],
  "novo-ensino-medio": [
    "Formação para os próximos passos",
    "O ensino médio combina as áreas de conhecimento com percursos que ajudam o estudante a explorar interesses e possibilidades de formação.",
    "A oferta varia por unidade. Consulte as opções de itinerário, os turnos e as condições de matrícula diretamente com a escola.",
  ],
  "campanha-de-imunizacao": [
    "Vacinação na indústria",
    "Planeje uma campanha de vacinação contra a gripe para os trabalhadores da sua empresa.",
    "Ao pedir uma proposta, indique o município, o número aproximado de participantes e os turnos de trabalho. A equipe confirma disponibilidade e condições.",
  ],
  "ginastica-laboral": [
    "Uma pausa durante o expediente",
    "As sessões duram cerca de dez minutos e combinam aquecimento, alongamento, exercícios de respiração e relaxamento.",
    "Converse sobre os horários, o espaço disponível e o tipo de trabalho de cada setor para organizar as atividades.",
  ],
  "FreeComponent123content292.shtml": [
    "Como planejar as sessões",
    "Indique o tamanho dos grupos e a rotina de cada turno. A equipe do SESI poderá orientar sobre frequência e espaço necessário.",
    "A disponibilidade e o valor dependem da proposta para a empresa.",
  ],
  nutricao: [
    "Alimentação no trabalho",
    "Planeje ações de educação alimentar para a equipe. Os temas podem considerar a rotina dos turnos e as dúvidas dos trabalhadores sobre alimentação.",
    "Descreva a necessidade da empresa e o público que participará da ação ao pedir uma proposta.",
  ],
  "circuito-do-bem-estar": [
    "Experiências para a equipe",
    "O circuito reúne atividades de movimento, alimentação, prevenção, convivência e manejo do estresse.",
    "A programação pode incluir dinâmicas e palestras. Escolha os temas que fazem sentido para a equipe e informe o espaço e o tempo disponíveis.",
  ],
  "programas-legais": [
    "Programas de prevenção",
    "Consulte a equipe sobre gerenciamento de riscos (PGR), controle médico de saúde ocupacional (PCMSO), prevenção da perda auditiva (PPPA) e proteção respiratória (PPR).",
    "Informe o tipo de atividade e os setores envolvidos para que a equipe técnica avalie o escopo.",
  ],
  "saude-ocupacional": [
    "Laudos, ergonomia e atestados",
    "Entre os serviços estão o laudo de condições ambientais do trabalho (LTCAT), os laudos de insalubridade e periculosidade e a análise ergonômica do trabalho (AET).",
    "Para atendimento relacionado ao atestado de saúde ocupacional (ASO), informe a necessidade da empresa e o número de trabalhadores.",
  ],
  "exames-complementares": [
    "Exames para trabalhadores",
    "O SESI oferece avaliação de acuidade visual, audiometria, espirometria, eletrocardiograma, eletroencefalograma, radiografias e análises clínicas.",
    "Informe quais exames a empresa procura e em qual município. A equipe de atendimento confirma os locais e a agenda.",
  ],
  "cursos-e-palestras": [
    "Capacitação no trabalho",
    "Consulte a oferta de formação para CIPA e de palestras sobre prevenção de acidentes, equipamentos de proteção, trânsito seguro e combate a incêndios.",
    "Há também temas de saúde, como prevenção da dengue e cuidados com a audição. Informe o tema e o tamanho do grupo.",
  ],
  "unidade-moveis": [
    "Atendimento na sua empresa",
    "As unidades móveis podem levar audiometria, odontologia, raio X ou consultório médico até o local de trabalho.",
    "Para avaliar a visita, informe a cidade e a quantidade de pessoas. Confirme os requisitos de acesso, espaço e infraestrutura com a equipe.",
  ],
};
export const eja =
  "https://sge.pe.sesi.org.br/FrameHTML/web/app/Edu/PortalProcessoSeletivo/?c=2&f=513&ps=81#/eb/inscricoeswizard/dados-basicos";
export const manual =
  "https://pe.sesi.org.br/para-voce/educacao/educacao-basica/uploadAddress/Manual-do-Estudante-e-Familia-SESI-30.01.2025[158].pdf";
