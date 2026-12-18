import news from "./news.json";
import options from "./options.json";
import units from "./unidades.json";

const site = "/";
const school = `${site}para-voce/educacao/`;
const health = `${site}para-voce/saude/`;
const industry = `${site}para-empresas/saude-e-seguranca-no-trabalho/`;
const wellbeing = `${site}para-empresas/promocaodasaude/`;
export const proposal = `${industry}solicitacao-propostas`;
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
    slug: "para-voce/educacao",
    name: "Educação",
    intro:
      "Da educação básica à formação de adultos, encontre a modalidade certa para você ou sua família.",
    items: [
      {
        name: "Educação básica",
        kind: "Escolas, ensino fundamental e médio",
        href: `${school}educacao-basica`,
      },
      {
        name: "Educação de jovens e adultos",
        kind: "Volte a estudar com a EJA",
        href: `${school}eja`,
      },
      {
        name: "Educação continuada",
        kind: "Cursos de atualização profissional",
        href: `${school}educacao-continuada`,
      },
      {
        name: "Gratuidade",
        kind: "Critérios e oportunidades de matrícula",
        href: `${school}gratuidade`,
      },
      {
        name: "Robótica",
        kind: "Projetos e programação",
        href: "/para-voce/educacao/robotica",
      },
      {
        name: "Cultura maker",
        kind: "Oficinas de criação",
        href: "/para-voce/educacao/cultura-maker",
      },
      {
        name: "Ensino médio",
        kind: "Formação e itinerários",
        href: "/para-voce/educacao/novo-ensino-medio",
      },
      access[0],
      access[2],
    ],
  },
  {
    slug: "para-voce/saude",
    name: "Saúde",
    intro:
      "Consulte as especialidades, encontre atendimento odontológico ou acesse seus exames.",
    items: [
      {
        name: "Especialidades médicas",
        kind: "Consultas e atendimento clínico",
        href: `${health}nossas-especialidades`,
      },
      {
        name: "SESI Odonto",
        kind: "Dentistas e tratamentos odontológicos",
        href: `${health}sesi-odonto`,
      },
      {
        name: "Atividades físicas e esportivas",
        kind: "Esporte e bem-estar",
        href: `${health}atividades-fisicas-esportivas`,
      },
      {
        name: "Combos de saúde",
        kind: "Pacotes de serviços",
        href: `${health}combos`,
      },
      access[1],
    ],
  },
  {
    slug: "para-empresas",
    name: "Para empresas",
    intro:
      "Organize o cuidado com a sua equipe, da prevenção de riscos ao acompanhamento da saúde ocupacional.",
    items: [
      {
        name: "Programas legais",
        kind: "Programas legais e gestão de riscos",
        href: `${industry}programas-legais`,
      },
      {
        name: "Saúde ocupacional",
        kind: "Acompanhamento dos trabalhadores",
        href: `${industry}saude-ocupacional`,
      },
      {
        name: "Exames complementares",
        kind: "Avaliação da saúde dos profissionais",
        href: `${industry}exames-complementares`,
      },
      {
        name: "Cursos e palestras",
        kind: "Capacitação em saúde e segurança",
        href: `${industry}cursos-e-palestras`,
      },
      {
        name: "Unidades móveis",
        kind: "Atendimento na empresa",
        href: `${industry}unidade-moveis`,
      },
      {
        name: "Campanhas de imunização",
        kind: "Vacinação na empresa",
        href: `${wellbeing}campanha-de-imunizacao`,
      },
      {
        name: "Ginástica laboral",
        kind: "Atividade física no trabalho",
        href: `${wellbeing}ginastica-laboral`,
      },
      {
        name: "Nutrição",
        kind: "Alimentação e saúde",
        href: `${wellbeing}nutricao`,
      },
      {
        name: "Circuito do Bem-Estar",
        kind: "Promoção da saúde",
        href: `${wellbeing}circuito-do-bem-estar`,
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
    intro: "Consulte o endereço no mapa ou ligue para a unidade.",
    items: units,
  },
];
export interface Entry {
  href: string;
  kind: string;
  name: string;
}
const services = areas.flatMap((area) =>
  area.items.map((item) => ({ ...item, category: area.name }))
);
export const menu = [
  { slug: "para-voce", name: "Para você" },
  { slug: "para-empresas", name: "Para empresas" },
  { slug: "unidades", name: "Unidades" },
  { slug: "noticias", name: "Notícias" },
];
export const categories = [
  {
    name: "Promoção da saúde",
    href: "/para-empresas/promocaodasaude",
    kind: "Vacinação, nutrição e atividades no trabalho",
  },
  {
    name: "Saúde e segurança no trabalho",
    href: "/para-empresas/saude-e-seguranca-no-trabalho",
    kind: "Programas, laudos, exames e capacitação",
  },
];
export const people = areas
  .slice(0, 2)
  .map((a) => ({ href: `/${a.slug}`, name: a.name, kind: a.intro }));
export const catalog: Entry[] = [
  ...menu.map((item) => ({
    name: item.name,
    href: `/${item.slug}`,
    kind: "SESI Pernambuco",
  })),
  ...services,
  ...options.map((o) => ({
    ...o,
    category: "Saúde",
    kind: `${services.find((s) => s.href === o.parent)?.name} · ${o.kind}`,
  })),
  ...categories,
  ...people,
  ...news.filter((a, i) => news.findIndex((b) => b.name === a.name) === i),
  { name: "Contato", kind: "Fale com o SESI", href: "/contato" },
  { name: "Sobre nós", kind: "Conheça o SESI Pernambuco", href: "/sobre-nos" },
];
const accents = /[\u0300-\u036f]/gu;
export function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(accents, "");
}
export function matches(term: string) {
  const query = normalize(term).trim();
  return catalog.filter((item) =>
    normalize(
      `${item.name} ${item.kind} ${"category" in item ? item.category : ""}`
    ).includes(query)
  );
}
