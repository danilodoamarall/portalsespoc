"use client";
import { ArrowUpRight, Check, Search } from "lucide-react";
import type { ChangeEvent, FormEvent } from "react";
import { useCallback, useId, useRef, useState } from "react";
import type { Entry } from "./catalog";
import { normalize } from "./catalog";
import { Rows } from "./navigation";
export function Directory({
  entries,
  filters,
  label,
}: {
  entries: Entry[];
  filters: string[];
  label: string;
}) {
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const change = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
    []
  );
  const choose = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => setGroup(e.target.value),
    []
  );
  const reset = useCallback(() => {
    setQuery("");
    setGroup("");
    search.current?.focus();
  }, []);
  const items = entries.filter(
    (item) =>
      (!group || item.kind === group) &&
      normalize(`${item.name} ${item.kind}`).includes(normalize(query.trim()))
  );
  return (
    <div className="directory">
      <div className="filters">
        <label className="field">
          <Search size={19} />
          <input
            aria-label={label}
            onChange={change}
            placeholder={label}
            ref={search}
            type="search"
            value={query}
          />
        </label>
        {filters.length > 0 && (
          <select aria-label="Filtrar por tipo" onChange={choose} value={group}>
            <option value="">Todos os tipos</option>
            {filters.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        )}
      </div>
      <div className="count">
        <span role="status">
          {items.length > 0
            ? `${items.length} ${items.length === 1 ? "resultado" : "resultados"}`
            : "Nenhum resultado."}
        </span>
        {Boolean(query || group) && (
          <button onClick={reset} type="button">
            Limpar filtros
          </button>
        )}
      </div>
      <Rows items={items} />
    </div>
  );
}
export function RequestForm({
  topics,
  company,
}: {
  topics: string[];
  company: boolean;
}) {
  const uid = useId();
  const topic = useRef<HTMLSelectElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const clearError = useCallback((e: ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.trim().length >= 10) {
      setError("");
    }
  }, []);
  const edit = useCallback(() => {
    setDraft("");
    requestAnimationFrame(() => topic.current?.focus());
  }, []);
  const review = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const description = String(data.get("message")).trim();
      if (description.length < 10) {
        setError("Descreva sua necessidade em pelo menos 10 caracteres.");
        message.current?.focus();
        return;
      }
      setError("");
      setDraft(
        `Olá, SESI Pernambuco! ${company ? "Gostaria de solicitar uma proposta." : "Gostaria de falar com a equipe."}\nAssunto: ${data.get("topic")}\nCidade: ${String(data.get("city")).trim()}\n${description}`
      );
      requestAnimationFrame(() => reviewHeading.current?.focus());
    },
    [company]
  );
  return (
    <div className="messageBox">
      <form hidden={Boolean(draft)} onSubmit={review}>
        <label htmlFor={`${uid}-topic`}>
          {company ? "Serviço de interesse" : "Assunto"}
        </label>
        <select
          defaultValue={topics.length === 1 ? topics[0] : ""}
          id={`${uid}-topic`}
          name="topic"
          ref={topic}
          required
        >
          <option disabled value="">
            Selecione uma opção
          </option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
          <option>Outro assunto</option>
        </select>
        <label htmlFor={`${uid}-city`}>Cidade</label>
        <input
          autoComplete="address-level2"
          id={`${uid}-city`}
          maxLength={70}
          name="city"
          pattern=".*\S.*"
          placeholder="Ex. Recife"
          required
        />
        <label htmlFor={`${uid}-message`}>
          {company ? "O que a sua equipe precisa?" : "Como podemos ajudar?"}
        </label>
        <textarea
          aria-describedby={`${uid}-guidance ${uid}-error`}
          aria-invalid={!!error}
          id={`${uid}-message`}
          maxLength={650}
          name="message"
          onChange={clearError}
          placeholder={
            company
              ? "Informe o número de pessoas e o período desejado."
              : "Conte o que você precisa saber."
          }
          ref={message}
          required
          rows={4}
        />
        <small id={`${uid}-guidance`}>
          Mínimo de 10 caracteres. Não inclua CPF, dados médicos ou documentos.
        </small>
        <div id={`${uid}-error`} role="alert">
          {error}
        </div>
        <button className="pill primary" type="submit">
          Revisar mensagem
        </button>
      </form>
      {Boolean(draft) && (
        <div>
          <h2 ref={reviewHeading} tabIndex={-1}>
            <Check size={22} /> Revise a mensagem
          </h2>
          <p className="draft">{draft}</p>
          <p>
            Você ainda precisa enviar a mensagem pelo WhatsApp. Ao continuar, o
            texto será compartilhado com esse serviço.
          </p>
          <div className="buttons">
            <a
              className="pill primary"
              href={`https://wa.me/558120114081?text=${encodeURIComponent(draft)}`}
              rel="noreferrer"
              target="_blank"
            >
              Abrir WhatsApp <ArrowUpRight size={17} />
            </a>
            <button onClick={edit} type="button">
              Editar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
