import Link from "next/link";
import { Header } from "./navigation";
export default function Missing() {
  return (
    <>
      <Header />
      <main className="wrap reading" id="conteudo" tabIndex={-1}>
        <h1>Página não encontrada</h1>
        <p className="lead">
          O endereço pode ter mudado. Use a busca no topo da página para
          localizar o serviço.
        </p>
        <Link className="textLink" href="/">
          Voltar ao início
        </Link>
      </main>
    </>
  );
}
