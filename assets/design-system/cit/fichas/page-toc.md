# Page Toc (sumário da página)

**Para que serve:** listar as seções de uma página longa e marcar a seção atual enquanto a pessoa rola, levando a cada seção no clique.
**Status:** `beta` · **Código:** `registry/cit/ui/page-toc.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Página longa de leitura ou detalhe, com quatro ou mais seções (documentação, política, detalhe de contrato) | Seções que trocam o conteúdo no mesmo lugar → **Tabs** (Guia 2) |
| A pessoa precisa saltar entre seções e saber onde está | Página curta, que cabe em duas rolagens → sem sumário |
| | Ir para outras páginas → **Link**, **Navigation Menu** |

**Parecidos:** Guia 2 (Tabs), Guia 5 (ir ou fazer).

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Sumário | `PageToc`, um `<nav>` | Sim |
| Título | `title` ("Nesta página"), que também nomeia o `<nav>` | Sim |
| Itens | `items`, cada um com o `id` da seção | Sim |
| Marca da atual | traço de 2px no Primário à esquerda do item | Automática |

## Variantes

Nenhuma. Itens de nível 2 (`level: 2`) ficam recuados.

## Conteúdo

- O rótulo do item é o título da seção, igual ao da página.
- Dois níveis no máximo.

## Estados

| Estado | Como fica |
|---|---|
| Padrão | Texto `muted-foreground` |
| Hover | Texto `foreground` |
| Foco | Contorno de 2px na cor `--ring` (decisão 18) |
| Atual | Traço de 2px no Primário, texto `foreground` em peso 500, `aria-current="location"` |

## Comportamento

- A seção atual é a última cujo topo passou da linha de leitura: `offset` pixels abaixo do topo da área que rola (padrão 96, a altura do cabeçalho global com folga). No fim da rolagem, a última seção é a atual.
- Funciona com a página rolando ou com um contêiner rolando.
- Clique: rola até a seção e põe o foco nela, para o próximo Tab seguir dali. Rolagem suave; com movimento reduzido (do sistema ou do painel de acessibilidade), salto direto.
- O endereço da página não muda no clique.

## Responsivo

- O sumário é colocado por quem monta a página (coluna à direita, `sticky`). Abaixo de 768px, o lugar dele: **A decidir pela UX**.
- Itens com 44px de altura abaixo de 768px.

## Acessibilidade

- `<nav>` com nome (o título); lista ordenada.
- A atual com `aria-current="location"`, não só a cor.
- A seção recebe o foco no clique (`tabindex="-1"` quando não é focável).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Rótulos iguais aos títulos das seções | Rótulos diferentes dos títulos |
| Sumário numa página de cinco seções longas | Sumário numa página de duas seções |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar**.

Do código, hoje: texto de 14px; itens de 32px (44px abaixo de 768px); recuo de 16px (nível 1) e 24px (nível 2); traço de 2px.

## A decidir pela UX

- Onde fica no celular: some, vira um Collapsible "Nesta página" no topo, ou um botão que abre um menu.
- Se o clique muda o endereço (para compartilhar o link da seção).
- Se a página leva o sumário à esquerda ou à direita.

## O que muda no código

- Componente novo (decisão 20).
