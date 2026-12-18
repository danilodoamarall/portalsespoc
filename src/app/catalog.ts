import units from "./unidades.json";

const site = "https://pe.sesi.org.br/";
const school = `${site}para-voce/educacao/`;
const health = `${site}para-voce/saude/`;
const industry = `${site}para-empresas/saude-e-seguranca-no-trabalho/`;
const wellbeing = `${site}para-empresas/promocaodasaude/`;
export const proposal = `${industry}solicitacao-propostas/`;
export const student =
  "https://aluno.pe.sesi.org.br/FrameHTML/WEB/APP/EDU/PORTALEDUCACIONAL/login/";
export const exams = "https://portal-exames.pe.sesi.org.br/login";
export const learning = "https://www.sesieducacao.com.br/publico/";
export const access = [
  { name: "Portal do Aluno", href: student, kind: "Vida escolar" },
  { name: "Resultados de exames", href: exams, kind: "Saúde" },
  { name: "SESI Educação", href: learning, kind: "Ambiente de aprendizagem" },
];
export const areas = [
  {
    slug: "educacao",
    name: "Educação",
    intro:
      "Da educação básica à formação de adultos, encontre a modalidade certa para você ou sua família.",
    items: [
      {
        name: "Educação básica",
        kind: "Escolas, ensino fundamental e médio",
        href: `${school}educacao-basica/`,
      },
      {
        name: "Educação de jovens e adultos",
        kind: "Volte a estudar com a EJA",
        href: `${school}eja/`,
      },
      {
        name: "Educação continuada",
        kind: "Cursos de atualização profissional",
        href: `${school}educacao-continuada/`,
      },
      {
        name: "Gratuidade",
        kind: "Critérios e oportunidades de matrícula",
        href: `${school}gratuidade/`,
      },
      access[0],
      access[2],
    ],
  },
  {
    slug: "saude",
    name: "Saúde",
    intro:
      "Consulte as especialidades, encontre atendimento odontológico ou acesse seus exames.",
    items: [
      {
        name: "Especialidades médicas",
        kind: "Consultas e atendimento clínico",
        href: `${health}nossas-especialidades/`,
      },
      {
        name: "SESI Odonto",
        kind: "Dentistas e tratamentos odontológicos",
        href: `${health}sesi-odonto/`,
      },
      {
        name: "Atividades físicas e esportivas",
        kind: "Esporte e bem-estar",
        href: `${health}atividades-fisicas-esportivas/`,
      },
      {
        name: "Combos de saúde",
        kind: "Pacotes de serviços",
        href: `${health}combos/`,
      },
      access[1],
    ],
  },
  {
    slug: "empresas",
    name: "Para empresas",
    intro:
      "Organize o cuidado com a sua equipe, da prevenção de riscos ao acompanhamento da saúde ocupacional.",
    items: [
      {
        name: "Segurança do trabalho",
        kind: "Programas legais e gestão de riscos",
        href: `${industry}programas-legais/`,
      },
      {
        name: "Saúde ocupacional",
        kind: "Acompanhamento dos trabalhadores",
        href: `${industry}saude-ocupacional/`,
      },
      {
        name: "Exames complementares",
        kind: "Avaliação da saúde dos profissionais",
        href: `${industry}exames-complementares/`,
      },
      {
        name: "Cursos e palestras",
        kind: "Capacitação em saúde e segurança",
        href: `${industry}cursos-e-palestras/`,
      },
      {
        name: "Unidades móveis",
        kind: "Atendimento na empresa",
        href: `${industry}unidade-moveis/`,
      },
      {
        name: "Campanhas de imunização",
        kind: "Vacinação na empresa",
        href: `${wellbeing}campanha-de-imunizacao/`,
      },
      {
        name: "Ginástica laboral",
        kind: "Atividade física no trabalho",
        href: `${wellbeing}ginastica-laboral/`,
      },
      {
        name: "Nutrição",
        kind: "Alimentação e saúde",
        href: `${wellbeing}nutricao/`,
      },
      {
        name: "Circuito do Bem-Estar",
        kind: "Promoção da saúde",
        href: `${wellbeing}circuito-do-bem-estar/`,
      },
      {
        name: "Solicitar proposta",
        kind: "Orçamento para a sua empresa",
        href: proposal,
      },
    ],
  },
  {
    slug: "unidades",
    name: "Unidades",
    intro:
      "Selecione uma escola ou posto de saúde para abrir a localização no mapa.",
    items: units,
  },
];
export interface Entry {
  href: string;
  kind: string;
  name: string;
}
export const catalog = areas.flatMap((area) =>
  area.items.map((item) => ({ ...item, category: area.name }))
);
const accents = /[\u0300-\u036f]/gu;
function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(accents, "");
}
export function matches(term: string) {
  const query = normalize(term).trim();
  return catalog.filter((item) =>
    normalize(`${item.name} ${item.kind} ${item.category}`).includes(query)
  );
}
