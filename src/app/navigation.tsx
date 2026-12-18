"use client";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import type { ChangeEvent, FormEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Entry } from "./catalog";
import { access, areas, matches, proposal, student } from "./catalog";
export function Rows({ items }: { items: Entry[] }) {
  return (
    <div className="rows">
      {items.map((item) => (
        <a href={item.href} key={item.name}>
          <span>
            {item.name}
            <small>{item.kind}</small>
          </span>
          <ArrowUpRight size={19} />
        </a>
      ))}
    </div>
  );
}
export function Brand() {
  return (
    <Link aria-label="SESI Pernambuco, início" className="brand" href="/">
      <span aria-hidden="true" />
      Pernambuco
    </Link>
  );
}
export function Header({ home = false }: { home?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [panel, setPanel] = useState("");
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    const outside = (event: Event) => {
      if (!bar.current?.contains(event.target as Node)) {
        setPanel("");
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        bar.current
          ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
          ?.focus();
        setPanel("");
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);
  const showAccess = useCallback(
    () => setPanel((prev) => (prev === "access" ? "" : "access")),
    []
  );
  const showMenu = useCallback(
    () => setPanel((prev) => (prev === "menu" ? "" : "menu")),
    []
  );
  const closeMenu = useCallback(() => setPanel(""), []);
  return (
    <header className={home && !solid && !panel ? "glass" : "solid"} ref={bar}>
      <Brand />
      <nav aria-label="Navegação principal" className="desktop">
        {areas.map((area) => (
          <Link href={`/${area.slug}`} key={area.slug}>
            {area.name}
          </Link>
        ))}
        <div className="access">
          <button
            aria-expanded={panel === "access"}
            onClick={showAccess}
            type="button"
          >
            Portais <ChevronDown size={15} />
          </button>
          {panel === "access" && (
            <div className="popover">
              <Rows items={access} />
            </div>
          )}
        </div>
      </nav>
      <div className="actions">
        <a className="pill secondary" href={student}>
          Portal do Aluno
        </a>
        <a className="pill primary" href={proposal}>
          Solicitar proposta
        </a>
        <button
          aria-expanded={panel === "menu"}
          aria-label="Menu"
          className="mobile"
          onClick={showMenu}
          type="button"
        >
          {panel === "menu" ? <X /> : <Menu />}
        </button>
      </div>
      {panel === "menu" && (
        <nav aria-label="Menu do portal" className="drawer">
          {areas.map((area) => (
            <Link href={`/${area.slug}`} key={area.slug} onClick={closeMenu}>
              {area.name}
            </Link>
          ))}
          <Rows items={access} />
          <a href={proposal}>Solicitar proposta</a>
        </nav>
      )}
    </header>
  );
}
export function Finder() {
  const modal = useRef<HTMLDialogElement>(null);
  const [term, setTerm] = useState("");
  const results = matches(term);
  const filterResults = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setTerm(e.target.value);
  }, []);
  const closeSearch = useCallback(() => {
    modal.current?.close();
  }, []);
  const showSearch = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    modal.current?.showModal();
    modal.current?.querySelector("input")?.focus();
  }, []);
  return (
    <>
      <form className="finder" onSubmit={showSearch}>
        <Search size={19} />
        <input
          aria-label="Serviço ou cidade"
          onChange={filterResults}
          placeholder="Serviço ou cidade"
          type="search"
          value={term}
        />
        <button className="primary pill" type="submit">
          Buscar
        </button>
      </form>
      <dialog aria-label="Busca de serviços" ref={modal}>
        <div className="searchbar">
          <Search />
          <input
            aria-label="Filtrar serviços e unidades"
            onChange={filterResults}
            placeholder="Serviço ou cidade"
            type="text"
            value={term}
          />
          <button aria-label="Fechar busca" onClick={closeSearch} type="button">
            <X />
          </button>
        </div>
        <p role="status">
          {results.length
            ? `${results.length} resultado${results.length === 1 ? "" : "s"}`
            : "Nenhum resultado. Tente outro serviço ou cidade."}
        </p>
        <Rows items={results} />
      </dialog>
    </>
  );
}
