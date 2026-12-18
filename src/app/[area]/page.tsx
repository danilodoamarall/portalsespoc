import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areas } from "../catalog";
import { Header, Rows } from "../navigation";
export function generateStaticParams() {
  return areas.map(({ slug }) => ({ area: slug }));
}
async function getArea(params: Promise<{ area: string }>) {
  const { area } = await params;
  return areas.find((item) => item.slug === area) ?? notFound();
}
export async function generateMetadata({ params }: PageProps<"/[area]">) {
  const area = await getArea(params);
  return { title: `${area.name} | SESI Pernambuco`, description: area.intro };
}
export default async function Area({ params }: PageProps<"/[area]">) {
  const area = await getArea(params);
  return (
    <>
      <Header />
      <main className="wrap detail">
        <Link className="textLink" href="/">
          <ArrowLeft size={16} />
          Início
        </Link>
        <div className="columns">
          <div>
            <h1>{area.name}</h1>
            <p>{area.intro}</p>
            {area.slug === "unidades" ? (
              <a className="textLink" href="https://pe.sesi.org.br/unidades/">
                Consultar contatos das unidades
              </a>
            ) : (
              <Link className="textLink" href="/unidades">
                Encontre uma unidade
              </Link>
            )}
          </div>
          <Rows items={area.items} />
        </div>
      </main>
    </>
  );
}
