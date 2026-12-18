import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { areas, exams, proposal, student } from "./catalog";
import { AudienceLinks, NewsStrip, Picture } from "./editorial";
import { Header, Rows } from "./navigation";
import { Panorama } from "./panorama";

const help = [
  {
    title: "Como acessar o Portal do Aluno?",
    text: "Use o usuário e a senha fornecidos pela escola. Se precisar recuperar a senha, escolha essa opção na página de acesso.",
    href: student,
    action: "Entrar no Portal do Aluno",
  },
  {
    title: "Onde vejo os resultados dos meus exames?",
    text: "Acesse o Portal de Exames com os dados fornecidos pela unidade que realizou o atendimento.",
    href: exams,
    action: "Consultar resultados",
  },
  {
    title: "Como solicitar uma proposta para minha empresa?",
    text: "Escolha o serviço, informe a cidade e descreva sua necessidade. Revise a mensagem antes de abrir o WhatsApp.",
    href: proposal,
    action: "Preencher solicitação",
  },
];
export default function Home() {
  return (
    <>
      <Header home />
      <main id="conteudo" tabIndex={-1}>
        <Panorama />
        <AudienceLinks />
        <section className="wrap section" id="servicos">
          <h2>Serviços do SESI</h2>
          <Tabs defaultValue={areas[0].slug}>
            <TabsList aria-label="Áreas de atendimento">
              {areas.slice(0, 3).map((a) => (
                <TabsTrigger key={a.slug} value={a.slug}>
                  {a.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {areas.slice(0, 3).map((a) => (
              <TabsContent key={a.slug} value={a.slug}>
                <div className="columns showcase">
                  <div>
                    <Picture
                      theme={["escola", "saude", "industria"][areas.indexOf(a)]}
                    />
                    <h3>{a.name}</h3>
                    <p>{a.intro}</p>
                    <Link className="textLink" href={`/${a.slug}`}>
                      Ver todos os serviços <ArrowRight size={17} />
                    </Link>
                  </div>
                  <Rows items={a.items.slice(0, 4)} />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </section>
        <NewsStrip />
        <section className="light">
          <div className="wrap columns section">
            <h2>Dúvidas frequentes</h2>
            <Accordion collapsible type="single">
              {help.map((q) => (
                <AccordionItem key={q.title} value={q.title}>
                  <AccordionTrigger>{q.title}</AccordionTrigger>
                  <AccordionContent>
                    <p>{q.text}</p>
                    <a className="textLink" href={q.href}>
                      {q.action}
                      <ArrowRight size={16} />
                    </a>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
    </>
  );
}
