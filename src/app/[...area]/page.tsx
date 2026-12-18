import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { proposal } from "../catalog";
import {
  about,
  aliases,
  art,
  business,
  care,
  company,
  contact,
  details,
  education,
  eja,
  headlines,
  list,
  lookup,
  magazine,
  manual,
  pages,
  parent,
  person,
  schools,
} from "../content";
import { About, Action, Audience, Closing, Intro, Section } from "../editorial";
import { Directory, RequestForm } from "../interaction";
import { Header, Rows } from "../navigation";
import news from "../news.json";
import options from "../options.json";
import units from "../unidades.json";
export function generateStaticParams() {
  return [...pages, ...Object.keys(aliases)].map((p) => ({
    area: p.slice(1).split("/"),
  }));
}
async function resolvePath(params: Promise<{ area: string[] }>) {
  const { area } = await params;
  const path = `/${area.join("/")}`;
  if (Object.hasOwn(aliases, path)) {
    permanentRedirect(aliases[path]);
  }
  return lookup(path) ?? notFound();
}
export async function generateMetadata({ params }: PageProps<"/[...area]">) {
  const page = await resolvePath(params);
  return { title: `${page.name} | SESI Pernambuco`, description: page.kind };
}
function Back({ path }: { path: string }) {
  return (
    <Link className="textLink back" href={path || "/"}>
      <ArrowLeft size={16} />
      {lookup(path)?.name ?? "Início"}
    </Link>
  );
}
function DirectoryPage({ isNews }: { isNews: boolean }) {
  return (
    <div className="wrap reading">
      <Back path="/" />
      <h1>{isNews ? "Notícias" : "Unidades do SESI"}</h1>
      <p className="lead">
        {isNews
          ? "Encontre uma publicação pelo tema ou pela data."
          : "Consulte o telefone e a localização das escolas e dos postos de saúde em Pernambuco."}
      </p>
      <Directory
        entries={isNews ? headlines : units}
        filters={isNews ? [] : ["Saúde", "Escola"]}
        label={isNews ? "Buscar notícia ou data" : "Buscar unidade ou cidade"}
      />
    </div>
  );
}
function MessagePage({ work }: { work: boolean }) {
  const path = work ? proposal : contact;
  return (
    <div className="wrap reading wide">
      <Back path={work ? company : "/"} />
      <div className="columns">
        <div>
          <h1>{work ? "Solicite uma proposta" : "Fale com o SESI"}</h1>
          <p className="lead">
            Prepare uma mensagem para a equipe do SESI Pernambuco. Você poderá
            conferir o texto antes de abrir o WhatsApp.
          </p>
          <a className="textLink" href={`https://pe.sesi.org.br${path}/`}>
            Usar o formulário oficial <ArrowUpRight size={17} />
          </a>
        </div>
        <RequestForm
          company={work}
          topics={
            work
              ? business.slice(0, -1).map((b) => b.name)
              : [
                  "Educação",
                  "Saúde",
                  "Segurança no trabalho",
                  "Unidades",
                  "Gratuidade",
                ]
          }
        />
      </div>
    </div>
  );
}
function Location({ unit }: { unit: (typeof units)[number] }) {
  return (
    <div className="wrap reading">
      <Back path="/unidades" />
      <p className="eyebrow">{unit.kind}</p>
      <h1>{unit.name}</h1>
      <p className="lead">
        {unit.grades
          ? `Turmas do ${unit.grades}. Confirme a oferta e as vagas com a secretaria.`
          : "Entre em contato com a unidade antes de sair para confirmar o horário e o atendimento."}
      </p>
      <div className="buttons">
        <Action href={unit.map} label="Abrir mapa" />
        <a
          className="textLink"
          href={`tel:+55${unit.phone.replaceAll(/\D/gu, "")}`}
        >
          <Phone size={17} />
          {unit.phone}
        </a>
      </div>
      <div className="sub">
        <h2>Outras unidades</h2>
        <Rows
          items={units
            .filter((u) => u.href !== unit.href && u.kind === unit.kind)
            .slice(0, 3)}
        />
      </div>
    </div>
  );
}
function NewsPage({ article }: { article: (typeof news)[number] }) {
  return (
    <article className="wrap reading">
      <Back path={magazine} />
      <p className="eyebrow">
        {article.kind} · {lookup(article.parent)?.name}
      </p>
      <h1>{article.name}</h1>
      <p className="lead">
        O portal de origem não disponibilizou o texto completo para esta prévia.
        Se o link estiver indisponível, solicite a publicação à equipe do SESI.
      </p>
      <div className="buttons">
        <Action
          href={`https://pe.sesi.org.br${article.href}`}
          label="Consultar publicação"
        />
        <Link href="/contato">Falar com o SESI</Link>
      </div>
      <div className="sub">
        <h2>Outras notícias</h2>
        <Rows
          items={headlines.filter((t) => t.name !== article.name).slice(0, 3)}
        />
      </div>
    </article>
  );
}
function Option({ item }: { item: (typeof options)[number] }) {
  const group = lookup(item.parent)?.name;
  const question = `Olá, gostaria de informações sobre ${item.name} (${group}). Quais unidades atendem e como posso agendar?`;
  return (
    <div className="wrap reading">
      <Back path={item.parent} />
      <h1>{item.name}</h1>
      <p className="lead">
        {item.kind} Consulte a equipe para confirmar as unidades participantes,
        horários, valores e o que está incluído.
      </p>
      <div className="buttons">
        <Action
          href={`https://wa.me/${item.phone}?text=${encodeURIComponent(question)}`}
          label="Consultar no WhatsApp"
        />
        <Link href="/unidades">Ver unidades</Link>
      </div>
      <div className="sub">
        <h2>Outras opções</h2>
        <Rows
          items={list(item.parent)
            .filter((a) => a.href !== item.href)
            .slice(0, 3)}
        />
      </div>
    </div>
  );
}
function ServiceContact({ work, name }: { work: boolean; name: string }) {
  return (
    <section className="columns offer" id="atendimento">
      <div>
        <h2>{work ? "Solicite uma proposta" : "Fale com a equipe"}</h2>
        <p>Revise sua mensagem e continue no WhatsApp do SESI Pernambuco.</p>
        <a
          className="textLink"
          href={
            work
              ? `https://pe.sesi.org.br${proposal}/`
              : "https://pe.sesi.org.br/contato/"
          }
        >
          Formulário oficial <ArrowUpRight size={16} />
        </a>
      </div>
      <RequestForm company={work} topics={[name]} />
    </section>
  );
}
function Service({ path }: { path: string }) {
  const page = lookup(path) ?? notFound();
  const work = path.startsWith(company);
  const section = parent(path);
  const children = list(path);
  const key = path.split("/").at(-1) ?? "";
  const info = details[key];
  const action = work ? "Solicitar proposta" : "Falar com o SESI";
  const hub = [education, care].includes(path) || section === company;
  if (hub) {
    return (
      <>
        <Intro
          description={page.kind}
          heading={page.name}
          href="#opcoes"
          label="Ver serviços"
          path={path}
        />
        <div className="wrap offers" id="opcoes">
          <Section
            items={children}
            text={
              work
                ? "Escolha um serviço para conhecer as opções e solicitar uma proposta."
                : "Consulte cada serviço ou siga para a área de acesso pessoal."
            }
            title="Serviços e acessos"
          />
        </div>
        <Closing work={work} />
      </>
    );
  }
  return (
    <>
      <div className={`service ${art(path)}`}>
        <div className="wrap">
          <Back path={section} />
          <h1>{page.name}</h1>
          <p className="lead">{page.kind}</p>
          <Action
            href={info ? "#atendimento" : "#opcoes"}
            label={info ? action : "Ver opções"}
          />
        </div>
      </div>
      <div className="wrap offers" id="opcoes">
        {Boolean(info) && (
          <section className="columns offer">
            <h2>{info[0]}</h2>
            <div>
              <p>{info[1]}</p>
              <p>{info[2]}</p>
              {key === "eja" && (
                <a className="textLink" href={eja}>
                  Consultar inscrições <ArrowUpRight size={16} />
                </a>
              )}
              {key === "eja" && (
                <a className="textLink" href="https://wa.me/5581988145391">
                  Dúvidas sobre a EJA <ArrowUpRight size={16} />
                </a>
              )}
              {path === schools[0].href && (
                <a className="textLink" href={manual}>
                  Manual da família (PDF, 2025) <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </section>
        )}
        {children.length > 0 && (
          <Section
            items={children}
            text={
              info
                ? "Veja os detalhes de cada iniciativa."
                : "Selecione uma opção para consultar a disponibilidade e entrar em contato."
            }
            title={info ? "Conheça também" : "Escolha uma opção"}
          />
        )}
        {Boolean(info) && <ServiceContact name={page.name} work={work} />}
        {Boolean(info) && (
          <Section
            items={list(section)
              .filter((s) => s.href !== path)
              .slice(0, 3)}
            text={`Explore outras opções de ${lookup(section)?.name.toLowerCase()}.`}
            title="Serviços relacionados"
          />
        )}
      </div>
    </>
  );
}
function Content({ path }: { path: string }) {
  if (path === company || path === person) {
    return <Audience path={path} />;
  }
  if (path === about) {
    return <About />;
  }
  if (path === proposal || path === contact) {
    return <MessagePage work={path === proposal} />;
  }
  if (path === magazine || path === "/unidades") {
    return <DirectoryPage isNews={path === magazine} />;
  }
  const article = news.find((n) => n.href === path);
  if (article) {
    return <NewsPage article={article} />;
  }
  const unit = units.find((u) => u.href === path);
  if (unit) {
    return <Location unit={unit} />;
  }
  const option = options.find((o) => o.href === path);
  if (option) {
    return <Option item={option} />;
  }
  return <Service path={path} />;
}
export default async function Page({ params }: PageProps<"/[...area]">) {
  const page = await resolvePath(params);
  return (
    <>
      <Header
        current={page.href}
        home={page.href === person || page.href === company}
      />
      <main id="conteudo" tabIndex={-1}>
        <Content path={page.href} />
      </main>
    </>
  );
}
