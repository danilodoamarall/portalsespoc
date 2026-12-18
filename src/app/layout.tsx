import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import { access, areas } from "./catalog";
import { Brand } from "./navigation";
export const metadata: Metadata = {
  title: "SESI Pernambuco | Educação e saúde",
  description:
    "Serviços de educação, saúde e segurança no trabalho para pessoas e empresas em Pernambuco.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <footer>
          <div className="wrap">
            <div className="foot">
              <Brand />
              <div>
                <strong>Serviços</strong>
                {areas.map((a) => (
                  <Link href={`/${a.slug}`} key={a.slug}>
                    {a.name}
                  </Link>
                ))}
              </div>
              <div>
                <strong>Portais</strong>
                {access.map((a) => (
                  <a href={a.href} key={a.href}>
                    {a.name}
                  </a>
                ))}
              </div>
              <div>
                <strong>Institucional</strong>
                <Link href="/para-voce">Para você</Link>
                <Link href="/sobre-nos">Sobre nós</Link>
                <Link href="/noticias">Notícias</Link>
                <Link href="/contato">Contato</Link>
                <a href="https://fiepe.org.br/governanca">Governança</a>
                <a href="https://transparencia.pe.sesi.org.br/canais/SESI/prestacao-de-contas-tcu/">
                  Prestação de contas
                </a>
                <a href="https://transparencia.pe.sesi.org.br/">
                  Transparência
                </a>
              </div>
            </div>
            <small>
              Protótipo independente do portal SESI-PE. Os atendimentos são
              realizados nos canais oficiais.
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}
