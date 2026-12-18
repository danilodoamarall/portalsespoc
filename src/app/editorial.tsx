import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Entry } from "./catalog";
import { access, areas, categories, people, proposal } from "./catalog";
import {
  art,
  company,
  education,
  headlines,
  magazine,
  person,
} from "./content";
import { Rows } from "./navigation";
import news from "./news.json";
export function Picture({
  theme,
  priority = false,
}: {
  theme: string;
  priority?: boolean;
}) {
  return (
    <div className="scene">
      <Image
        alt=""
        fill
        preload={priority}
        sizes="(max-width:760px) 100vw, (max-width:1280px) 48vw, 640px"
        src={`/${theme}.png`}
      />
    </div>
  );
}
export function Action({ href, label }: { href: string; label: string }) {
  return (
    <Link className="pill primary" href={href}>
      {label}
      {href.startsWith("http") ? (
        <ArrowUpRight size={17} />
      ) : (
        <ArrowRight size={17} />
      )}
    </Link>
  );
}
export function AudienceLinks() {
  return (
    <section className="wrap audience" id="publicos">
      <h2>Como o SESI pode ajudar?</h2>
      <div className="duo">
        {[person, company].map((href, i) => (
          <Link className="profile" href={href} key={href}>
            <Picture theme={art(href)} />
            <div>
              <h3>{i ? "Para empresas" : "Para você"}</h3>
              <ArrowRight />
            </div>
            <p>
              {i
                ? "Cuide da saúde e da segurança da sua equipe."
                : "Encontre uma escola, uma consulta ou uma atividade física."}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function NewsStrip({ path }: { path?: string }) {
  const articles = path
    ? news.filter((item) => item.parent === path)
    : headlines;
  return (
    <section className="wrap journal">
      <div className="spread">
        <h2>Notícias do SESI</h2>
        <Link className="textLink" href={magazine}>
          Ver todas <ArrowRight size={17} />
        </Link>
      </div>
      <div className="stories">
        {articles.slice(0, 3).map((article) => (
          <Link href={article.href} key={article.href}>
            <small>{article.kind}</small>
            <h3>{article.name}</h3>
            <ArrowRight size={21} />
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Intro({
  heading,
  description,
  path,
  label,
  href,
}: {
  heading: string;
  description: string;
  path: string;
  label: string;
  href: string;
}) {
  if (path === person || path === company) {
    return (
      <div className="cover">
        <Image
          alt=""
          fill
          preload
          sizes="(max-width:1100px) 1440px, 100vw"
          src={path === person ? "/cena-0.png" : "/cena-2.png"}
        />
        <div className="headline">
          <div className="sequence">
            <h1>{heading}</h1>
            <p>{description}</p>
          </div>
          <div className="coverActions">
            <Action href={href} label={label} />
            <Link
              className="pill ghost"
              href={path === person ? "/unidades" : "#ofertas"}
            >
              {path === person ? "Encontrar unidade" : "Ver serviços"}
            </Link>
          </div>
        </div>
        <a
          aria-label="Ver áreas de atendimento"
          className="down"
          href="#ofertas"
        >
          <ArrowDown size={18} />
        </a>
      </div>
    );
  }
  return (
    <div className={`intro ${art(path)}`}>
      <div className="wrap introGrid">
        <div>
          <h1>{heading}</h1>
          <p>{description}</p>
          <Action href={href} label={label} />
        </div>
        <Picture priority theme={art(path)} />
      </div>
    </div>
  );
}
export function Audience({ path }: { path: string }) {
  const work = path === company;
  const blocks = work ? categories : people;
  return (
    <>
      <Intro
        description={
          work
            ? "Planeje ações de prevenção, organize exames e leve o atendimento do SESI até a sua equipe."
            : "Encontre escolas, cursos, consultas e atividades físicas em Pernambuco."
        }
        heading={
          work
            ? "Saúde e segurança na sua empresa"
            : "Educação e saúde para você"
        }
        href={work ? proposal : "#ofertas"}
        label={work ? "Solicitar proposta" : "Explorar serviços"}
        path={path}
      />
      <div className="wrap offers" id="ofertas">
        {blocks.map((block, i) => {
          const items = work
            ? areas[2].items.filter(
                (s) =>
                  s.href.startsWith(`${block.href}/`) && s.href !== proposal
              )
            : areas[i].items.filter((s) => s.href.startsWith("/")).slice(0, 4);
          return (
            <Section
              extra={block.href}
              items={items}
              key={block.href}
              text={block.kind}
              title={block.name}
              visual={work && i === 0 ? "saude" : art(block.href)}
            />
          );
        })}
        {!work && (
          <Section
            items={access}
            text="Acesse sua área de estudante ou consulte o resultado de exames."
            title="Acessos rápidos"
          />
        )}
      </div>
      <NewsStrip path={path} />
      <Closing work={work} />
    </>
  );
}
export function Section({
  title,
  text,
  items,
  extra,
  visual,
}: {
  title: string;
  text: string;
  items: Entry[];
  visual?: string;
  extra?: string;
}) {
  return (
    <section className="columns offer">
      <div>
        {visual !== undefined && <Picture theme={visual} />} <h2>{title}</h2>
        <p>{text}</p>
        {extra !== undefined && (
          <Link className="textLink" href={extra}>
            Conhecer a área <ArrowRight size={17} />
          </Link>
        )}
      </div>
      <Rows items={items} />
    </section>
  );
}
export function Closing({ work = false }: { work?: boolean }) {
  return (
    <section className="closing">
      <h2>
        {work
          ? "Vamos planejar o atendimento da sua equipe?"
          : "Encontre o SESI perto de você"}
      </h2>
      <Action
        href={work ? proposal : "/unidades"}
        label={work ? "Solicitar proposta" : "Ver unidades"}
      />
    </section>
  );
}
export function About() {
  return (
    <>
      <Intro
        description="O Serviço Social da Indústria atua na educação, na saúde e na segurança de quem trabalha na indústria e de suas famílias."
        heading="O SESI em Pernambuco"
        href="/unidades"
        label="Nossas unidades"
        path="/sobre-nos"
      />
      <div className="wrap offers">
        <Section
          items={[
            {
              name: "Conheça as escolas",
              href: education,
              kind: "Da educação básica à formação continuada",
            },
            {
              name: "Atendimento às empresas",
              href: company,
              kind: "Saúde e segurança no trabalho",
            },
            {
              name: "Transparência",
              href: "https://transparencia.pe.sesi.org.br/",
              kind: "Consulte informações institucionais",
            },
          ]}
          text="Nas escolas, o SESI aproxima ciência e tecnologia do cotidiano. Nas empresas, apoia a prevenção de riscos e o cuidado com os trabalhadores."
          title="Da escola à indústria"
        />
      </div>
      <NewsStrip />
    </>
  );
}
