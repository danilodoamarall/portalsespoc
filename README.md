# Portal SESI Pernambuco

Prova de conceito do portal público do SESI-PE. A busca local reúne serviços de educação, saúde, atendimento a empresas e as 14 unidades. As páginas de serviço e o diretório funcionam localmente. Os formulários preparam o texto no navegador. Somente ao escolher abrir o WhatsApp o visitante compartilha o texto com o serviço. Não há envio automático, cadastro em CRM ou autenticação local.

## Estrutura

- `src/app/catalog.ts` reúne serviços e destinos oficiais.
- `src/app/unidades.json` contém as localizações do [diretório do SESI-PE](https://pe.sesi.org.br/unidades/).
- `src/app/[...area]/page.tsx` gera as páginas de educação, saúde, empresas e unidades.
- `src/components/ui` adapta Tabs e Accordion do [shadcn/studio](https://github.com/shadcnstudio/shadcn-studio/tree/72a20331970218848103184b61e1efa9d0e08dea/src/components/ui). Consulte [a licença MIT](SHADCN-STUDIO-LICENSE.md).

As imagens de abertura, educação, saúde e indústria foram geradas por IA para o protótipo. São ilustrativas. A marca SESI pertence à instituição.

## Direção de movimento

A abertura mantém a área escolhida durante a rolagem. Os controles alternam entre Educação, Saúde e Indústria. “Ver serviços” abre o catálogo na aba correspondente. A preferência por movimento reduzido desativa as animações.

O projeto usa cinco [skills do Emil Kowalski](https://github.com/emilkowalski/skills). A direção visual segue `emil-design-eng`. Para planejar e implementar as transições, use `choreograph` e `animate`. Para revisar o resultado, use `review-animations` e `animation-performance`. O arquivo `skills-lock.json` registra as versões instaladas.

Para instalar o mesmo conjunto no Codex, execute na raiz do projeto

```sh
npx skills add emilkowalski/skills --skill emil-design-eng --skill choreograph --skill animate --skill animation-performance --skill review-animations --agent codex
```

A revisão visual usa as [skills de Jakub Krehel](https://github.com/jakubkrehel/skills). Para restaurar a seleção no projeto, execute

```sh
npx skills add "https://github.com/jakubkrehel/skills" --skill viewport-audit --skill better-interface --skill better-layout --skill better-typography --skill better-colors --skill better-ui --skill better-motion --skill better-accessibility --skill better-writing --agent codex
```

## Cobertura e limites

O levantamento de 18/12/2026 partiu de [Para você](https://pe.sesi.org.br/para-voce/) e [Para empresas](https://pe.sesi.org.br/para-empresas/). O [inventário](docs/rotas.md) distingue os endereços observados das rotas novas. Os dados ficam no repositório e não se atualizam automaticamente.

- A listagem de notícias tem 21 endereços e 18 manchetes distintas. O índice consolida as repetições. O servidor de origem bloqueou as íntegras. As páginas de prévia preservam data, tema e link de origem.
- Os nomes de modalidades e combos vieram dos catálogos. As páginas de detalhe bloqueadas têm orientação editorial para consulta. Valores, vagas, composição de pacotes e elegibilidade para gratuidade dependem de validação pelo SESI.
- A escola, a unidade de saúde ou a equipe comercial confirma disponibilidade e condições. O portal do aluno, o ambiente educacional, os resultados de exames e as inscrições da EJA continuam nos sistemas oficiais.
- Os botões de contato abrem o atendimento oficial ou preparam uma mensagem para revisão. Antes da publicação, validar os números, a autorização de uso da marca, os textos, os links externos e o tratamento de dados com os responsáveis pelo portal.

## Decisões de interface

A home organiza a descoberta por público e por serviço. As páginas de área seguem a composição editorial da referência Mercury, com texto e imagem lado a lado, uma ação principal e conteúdo em duas colunas. O menu separa o acesso à página do controle que expande os serviços.

O planejamento via UI Skills MCP usou list_skills e get_skill. As referências foram better-layout, better-typography, better-motion, better-accessibility, interaction-design, balise-ui-states e next-performance. A implementação inclui busca sem acentos, recuperação de filtros vazios, foco visível, fechamento por Escape, redução de movimento e revisão de mensagens.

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
