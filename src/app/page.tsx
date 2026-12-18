const services = [
  {
    name: "Para você",
    description: "Escolas, cursos, consultas e exames",
    path: "para-voce",
  },
  {
    name: "Para empresas",
    description: "Saúde e segurança no trabalho, educação e propostas",
    path: "para-empresas",
  },
  {
    name: "Unidades",
    description: "Endereços e contatos em Pernambuco",
    path: "unidades",
  },
];

export default function Home() {
  return (
    <div className="portal">
      <header>
        <strong>SESI</strong> Pernambuco
      </header>
      <main>
        <h1>
          Encontre o serviço que <em>você precisa.</em>
        </h1>
        <nav aria-label="Serviços no portal oficial">
          {services.map(({ name, description, path }) => (
            <a href={`https://pe.sesi.org.br/${path}/`} key={path}>
              <span>
                <strong>{name}</strong>
                {description}
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </main>
      <footer>
        Protótipo do portal SESI-PE. Os links levam ao site oficial.
      </footer>
    </div>
  );
}
