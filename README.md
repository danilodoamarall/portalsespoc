# Portal SESI Pernambuco

Prova de conceito do novo portal público do SESI-PE. A página de entrada separa os serviços para pessoas e empresas e dá acesso às unidades. Esses links levam ao site oficial. O projeto ainda não inclui autenticação, backend ou coleta de dados.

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
