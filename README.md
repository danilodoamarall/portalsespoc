# Portal SESI Pernambuco

Prova de conceito do portal público do SESI-PE. A busca local reúne serviços de educação, saúde, atendimento a empresas e as 14 unidades. Os detalhes dos serviços, formulários e logins abrem nos canais oficiais. O protótipo não coleta dados pessoais.

## Estrutura

- `src/app/catalog.ts` reúne serviços e destinos oficiais.
- `src/app/unidades.json` contém as localizações do [diretório do SESI-PE](https://pe.sesi.org.br/unidades/).
- `src/app/[area]/page.tsx` gera as páginas de educação, saúde, empresas e unidades.
- `src/components/ui` adapta Tabs e Accordion do [shadcn/studio](https://github.com/shadcnstudio/shadcn-studio/tree/72a20331970218848103184b61e1efa9d0e08dea/src/components/ui). Consulte [a licença MIT](SHADCN-STUDIO-LICENSE.md).

A imagem de abertura é uma ilustração fotográfica gerada por IA, inspirada no Agreste. A marca SESI pertence à instituição.

## Desenvolvimento local

Use Node.js 24 e npm. Não é necessário configurar credenciais.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). As páginas ficam em `src/app`. O projeto usa Next.js com App Router, TypeScript e CSS.

## Qualidade

- `npm run check` verifica o código e a formatação com Ultracite e Biome.
- `npm run fix` aplica correções automáticas. Revise as alterações antes do commit.
- `npm run typecheck` gera os tipos de rotas e executa o TypeScript.
- `npm run verify` executa as verificações e o build de produção.
- `npm start` serve o último build local.

O GitHub Actions executa `npm run verify` em cada pull request e nos envios para `main`. O fluxo não faz deploy.
