"use client";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Factory,
  HeartPulse,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useCallback, useState } from "react";
import { Tabs } from "@/components/ui/tabs";
import { proposal } from "./catalog";

const scenes = [
  {
    label: "Educação",
    icon: BookOpen,
    title: "Da sala de aula à robótica",
    description:
      "Conheça as escolas do SESI em Pernambuco e encontre cursos para cada etapa da sua formação.",
    action: "Explorar educação",
    slug: "para-voce/educacao",
  },
  {
    label: "Saúde",
    icon: HeartPulse,
    title: "Mais tempo para cuidar de você",
    description:
      "Encontre consultas, atendimento odontológico e atividades físicas nas unidades do SESI.",
    action: "Explorar saúde",
    slug: "para-voce/saude",
  },
  {
    label: "Indústria",
    icon: Factory,
    title: "Cuidado que chega à indústria",
    description:
      "Leve saúde e segurança ao trabalho com exames, programas de prevenção e atendimento na sua empresa.",
    action: "Para empresas",
    slug: "para-empresas",
  },
];

export function Panorama({
  audience,
  children,
}: {
  audience: ReactNode;
  children: ReactNode;
}) {
  const [area, setArea] = useState(scenes[0].slug);
  const index = scenes.findIndex((scene) => scene.slug === area);
  const current = scenes[index];
  const select = useCallback(
    (event: MouseEvent<HTMLButtonElement>) =>
      setArea(event.currentTarget.value),
    []
  );
  return (
    <>
      <section aria-label="Conheça o SESI Pernambuco" className="film">
        <div className="stage" data-active={index}>
          <div aria-hidden="true" className="frames">
            {scenes.map((s, i) => (
              <div className="frame" data-visible={i === index} key={s.label}>
                <Image
                  alt=""
                  fetchPriority={i === 0 ? "high" : "low"}
                  fill
                  preload={i === 0}
                  sizes="(max-width: 1100px) 1440px, 100vw"
                  src={`/cena-${i}.png`}
                />
              </div>
            ))}
          </div>
          <div className="headline">
            <div aria-atomic="true" aria-live="polite" className="sequence">
              <h1>{current.title}</h1>
              <p>{current.description}</p>
            </div>
            <div className="sceneActions">
              <Link className="pill primary" href={`/${current.slug}`}>
                {current.action}
                <ArrowRight size={17} />
              </Link>
              {index === 2 ? (
                <Link className="pill ghost" href={proposal}>
                  Solicitar proposta
                </Link>
              ) : (
                <Link className="pill ghost" href="/unidades">
                  <MapPin size={16} />
                  Ver unidades
                </Link>
              )}
            </div>
          </div>
          <div className="filmBar">
            <div aria-hidden="true" className="counter">
              0{index + 1}
              <span className="meter">
                <span />
              </span>
              03
            </div>
            <fieldset aria-label="Escolher área" className="switcher">
              <span aria-hidden="true" className="glider" />
              {scenes.map((s, i) => (
                <button
                  aria-pressed={index === i}
                  key={s.label}
                  onClick={select}
                  type="button"
                  value={s.slug}
                >
                  <s.icon size={17} strokeWidth={1.7} />
                  {s.label}
                </button>
              ))}
            </fieldset>
            <a className="jump" href="#servicos">
              Ver serviços <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>
      {audience}
      <section className="wrap section" id="servicos" tabIndex={-1}>
        <h2>Serviços do SESI</h2>
        <Tabs onValueChange={setArea} value={area}>
          {children}
        </Tabs>
      </section>
    </>
  );
}
