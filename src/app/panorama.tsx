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
import type { MouseEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { proposal } from "./catalog";

const scenes = [
  {
    label: "Educação",
    icon: BookOpen,
    title: "Da sala de aula à robótica",
    description:
      "Conheça as escolas do SESI em Pernambuco e encontre cursos para cada etapa da sua formação.",
    action: "Explorar educação",
    href: "/para-voce/educacao",
  },
  {
    label: "Saúde",
    icon: HeartPulse,
    title: "Mais tempo para cuidar de você",
    description:
      "Encontre consultas, atendimento odontológico e atividades físicas nas unidades do SESI.",
    action: "Explorar saúde",
    href: "/para-voce/saude",
  },
  {
    label: "Indústria",
    icon: Factory,
    title: "Cuidado que chega à indústria",
    description:
      "Leve saúde e segurança ao trabalho com exames, programas de prevenção e atendimento na sua empresa.",
    action: "Para empresas",
    href: "/para-empresas",
  },
];
const positions = [0, 0.5, 1];
const reduced = "(prefers-reduced-motion: reduce)";
export function Panorama() {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const current = scenes[index];
  useEffect(() => {
    const root = track.current;
    const frame = stage.current;
    if (!(root && frame)) {
      return;
    }

    const preference = window.matchMedia(reduced);
    let pending = 0;
    const update = () => {
      pending = 0;
      if (preference.matches) {
        return;
      }
      const bounds = root.getBoundingClientRect();
      const distance = bounds.height - frame.offsetHeight;
      if (distance < 1) {
        return;
      }
      const phase = Math.min(1, Math.max(0, -bounds.top / distance));
      const next = Math.round(phase * 2);
      if (Number(frame.dataset.active) !== next) {
        setIndex(next);
      }
    };
    const schedule = () => {
      if (!pending) {
        pending = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, []);
  const select = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = Number(event.currentTarget.value);
    const root = track.current;
    const frame = stage.current;
    if (!(root && frame)) {
      return;
    }
    setIndex(next);
    if (window.matchMedia(reduced).matches) {
      return;
    }
    const rect = root.getBoundingClientRect();
    if (rect.height - frame.offsetHeight < 1) {
      return;
    }
    window.scrollTo({
      top:
        window.scrollY +
        rect.top +
        (rect.height - frame.offsetHeight) * positions[next],
      behavior: "instant",
    });
  }, []);
  return (
    <section
      aria-label="Conheça o SESI Pernambuco"
      className="film"
      ref={track}
    >
      <div className="stage" data-active={index} ref={stage}>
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
        <div aria-atomic="true" aria-live="polite" className="headline">
          <div className="sequence" key={current.label}>
            <h1>{current.title}</h1>
            <p>{current.description}</p>
          </div>
          <div className="sceneActions">
            <Link className="pill primary" href={current.href}>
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
                value={i}
              >
                <s.icon size={17} strokeWidth={1.7} />
                {s.label}
              </button>
            ))}
          </fieldset>
          <a className="jump" href="#publicos">
            Ver serviços <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
