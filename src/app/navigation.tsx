"use client";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import type { ChangeEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Entry } from "./catalog";
import {
  access,
  areas,
  categories,
  matches,
  menu,
  people,
  proposal,
  student,
} from "./catalog";
export function Rows({
  items,
  onSelect,
}: {
  items: Entry[];
  onSelect?: () => void;
}) {
  return (
    <div className="rows">
      {items.map((item) => (
        <Link
          href={item.href}
          key={item.href}
          onClick={onSelect}
          prefetch={false}
        >
          <span>
            {item.name}
            <small>{item.kind}</small>
          </span>
          {item.href.startsWith("/") ? (
            <ArrowRight size={19} />
          ) : (
            <ArrowUpRight size={19} />
          )}
        </Link>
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
export function Header({
  home = false,
  current = "",
}: {
  home?: boolean;
  current?: string;
}) {
  const [solid, setSolid] = useState(false);
  const [panel, setPanel] = useState("");
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => {
      const scene =
        bar.current?.nextElementSibling?.querySelector(".stage,.cover");
      setSolid(
        scene ? scene.getBoundingClientRect().top < -72 : window.scrollY > 40
      );
    };
    const breakpoint = window.matchMedia("(max-width: 1080px)");
    const resetPanel = () => setPanel("");
    breakpoint.addEventListener("change", resetPanel);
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
    window.addEventListener("resize", update);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onEscape);
    return () => {
      breakpoint.removeEventListener("change", resetPanel);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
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
  const toggleGroup = useCallback(
    (event: import("react").MouseEvent<HTMLButtonElement>) => {
      const name = event.currentTarget.value;
      setPanel((prev) => (prev === name ? "" : name));
    },
    []
  );
  const closeMenu = useCallback(() => setPanel(""), []);
  return (
    <header className={home && !solid && !panel ? "glass" : "solid"} ref={bar}>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Brand />
      <nav aria-label="Navegação principal" className="desktop">
        {menu.map((area, index) =>
          index < 2 ? (
            <div className="navGroup" key={area.slug}>
              <Link
                aria-current={
                  current.startsWith(`/${area.slug}`) ? "location" : undefined
                }
                href={`/${area.slug}`}
              >
                {area.name}
              </Link>
              <button
                aria-expanded={panel === area.slug}
                aria-label={`Serviços • ${area.name}`}
                onClick={toggleGroup}
                type="button"
                value={area.slug}
              >
                <ChevronDown size={15} />
              </button>
              {panel === area.slug && (
                <div className="flyout">
                  {(index === 0 ? people : categories).map((group, i) => (
                    <div key={group.href}>
                      <Link
                        className="groupName"
                        href={group.href}
                        onClick={closeMenu}
                      >
                        {group.name}
                        <ArrowRight size={16} />
                      </Link>
                      {(index === 0
                        ? areas[i].items.filter((item) =>
                            item.href.startsWith("/")
                          )
                        : areas[2].items.filter((item) =>
                            item.href.startsWith(`${group.href}/`)
                          )
                      ).map((item) => (
                        <Link
                          href={item.href}
                          key={item.href}
                          onClick={closeMenu}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              aria-current={current === `/${area.slug}` ? "page" : undefined}
              href={`/${area.slug}`}
              key={area.slug}
            >
              {area.name}
            </Link>
          )
        )}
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
        <Finder closeMenu={closeMenu} />
        <a className="pill secondary" href={student}>
          Portal do Aluno
        </a>
        <Link className="pill primary" href={proposal}>
          Solicitar proposta
        </Link>
        <button
          aria-expanded={panel === "menu"}
          aria-label={panel === "menu" ? "Fechar menu" : "Abrir menu"}
          className="mobile"
          onClick={showMenu}
          type="button"
        >
          {panel === "menu" ? <X /> : <Menu />}
        </button>
      </div>
      {panel === "menu" && (
        <nav aria-label="Menu do portal" className="drawer">
          {menu.map((area) => (
            <Link href={`/${area.slug}`} key={area.slug} onClick={closeMenu}>
              {area.name}
            </Link>
          ))}
          <Link href="/contato">Contato</Link>
          <Rows items={access} />
          <Link href={proposal} onClick={closeMenu}>
            Solicitar proposta
          </Link>
        </nav>
      )}
    </header>
  );
}
function Finder({ closeMenu }: { closeMenu: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [term, setTerm] = useState("");
  const results = matches(term);
  const filterResults = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setTerm(e.target.value);
  }, []);
  const closeSearch = useCallback(() => {
    modal.current?.close();
  }, []);
  const showSearch = useCallback(() => {
    closeMenu();
    modal.current?.showModal();
    modal.current?.querySelector("input")?.focus();
  }, [closeMenu]);
  return (
    <>
      <button
        aria-haspopup="dialog"
        aria-label="Buscar serviços"
        className="openSearch"
        onClick={showSearch}
        type="button"
      >
        <Search size={18} strokeWidth={1.8} />
      </button>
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
            : "Nenhum resultado. Busque outro serviço ou cidade."}
        </p>
        <Rows items={results} onSelect={closeSearch} />
      </dialog>
    </>
  );
}
