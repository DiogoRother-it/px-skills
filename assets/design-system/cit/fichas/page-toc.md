# Page Toc (sumário da página)

**Para que serve:** listar as seções de uma página longa e marcar a seção atual enquanto a pessoa rola, levando a cada seção no clique.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Página longa de leitura ou detalhe, com quatro ou mais seções (documentação, política, detalhe de contrato) | Seções que trocam o conteúdo no mesmo lugar → **Tabs** (Guia 2) |
| A pessoa precisa saltar entre seções e saber onde está | Página curta, que cabe em duas rolagens → sem sumário |
| | Ir para outras páginas → **Link**, **Navigation Menu** |

**Parecidos:** Guia 2 (Tabs), Guia 5 (ir ou fazer).

## Variantes

Nenhuma. Itens de nível 2 (subseção) ficam recuados.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | **Sumário**, um `<nav>` | Sim |
| 2 | **Título** ("Nesta página"), que também nomeia o `<nav>` | Sim |
| 3 | **Lista** ordenada, com uma linha vertical à esquerda | Sim |
| 4 | **Item**, um link para o `id` da seção; nível 1 ou 2 | Sim |
| 5 | **Marca da atual**: traço de 2px no Primário à esquerda do item, por cima da linha da lista | Automática |

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre o título e a lista | 8px | `gap-2` |
| Linha da lista | 1px | `border-s` |
| Item, altura mínima | 32px; 44px abaixo de 768px | `min-h-8`, `max-md:min-h-11` |
| Item, espaço vertical | 4px | `py-1` |
| Item, espaço no começo | 16px (nível 1), 24px (nível 2) | `ps-4`, `ps-6` |
| Item, espaço no fim | 8px | `pe-2` |
| Traço da atual | 2px, deslocado 1px para cobrir a linha da lista | `border-s-2`, `-ms-px` |
| Linha de leitura | 96px abaixo do topo da área que rola, por padrão | não é medida visual; ver "Comportamento" |

### Cores por estado

| Estado | Texto | Traço |
|---|---|---|
| Título | `--foreground` | |
| Linha da lista | | `--border` |
| Padrão | `--muted-foreground` | transparente |
| Hover | `--foreground` | transparente |
| Foco | | contorno de 2px em `--ring`, afastado 2px |
| Atual | `--foreground`, peso 500 | `--primary` |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Título | `text-body` em peso 600 (14/20px); não há estilo do tema com esse par | `text-sm font-semibold` |
| Item | `text-body` (14/20px, peso 400); a atual em peso 500 | `text-sm`, `font-medium` |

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

- A seção atual é a última cujo topo passou da linha de leitura, uma distância ajustável abaixo do topo da área que rola (padrão 96px, a altura do cabeçalho global com folga). Antes da primeira seção, vale a primeira. No fim da rolagem, a última seção é a atual.
- Funciona com a página rolando ou com um contêiner rolando.
- Clique: rola até a seção e põe o foco nela, para o próximo Tab seguir dali. Rolagem suave; com movimento reduzido (do sistema ou do painel de acessibilidade), salto direto.
- **O clique muda o endereço** da página para o da seção (`#id`), para a pessoa poder compartilhar o link da seção (decidido em 17/12/2026). Hoje o código não muda (ver "O que muda no código").

## Responsivo

- O sumário é colocado por quem monta a página, **sempre à direita** do conteúdo, numa coluna fixa ao rolar com `position: sticky` (decidido em 17/12/2026).
- **Abaixo de 768px**, o sumário sai da coluna e vira um Collapsible "Nesta página" no topo do conteúdo (decidido em 17/12/2026).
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

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/page-toc.tsx`.

| Prop | O que é |
|---|---|
| `items` | Lista de `PageTocItem`: `id` (do elemento da seção), `label`, `level` (1, padrão, ou 2) |
| `title` | Título visível, padrão "Nesta página"; nomeia o `<nav>` por `aria-labelledby` |
| `offset` | Distância, em px, do topo da área que rola até a linha de leitura. Padrão 96 |
| `aria-label` | Troca o título como nome do `<nav>` |

```tsx
<PageToc
  items={[
    { id: "dados", label: "Dados do contrato" },
    { id: "clausulas", label: "Cláusulas" },
    { id: "reajuste", label: "Reajuste", level: 2 },
  ]}
/>
```

O que o React já faz sozinho:
- Ouve a rolagem de qualquer área da página (fase de captura), então funciona com a janela ou com um contêiner rolando.
- No clique, rola até a seção (suave, ou direto com movimento reduzido do sistema ou do painel de acessibilidade), põe `tabindex="-1"` na seção quando ela não é focável e leva o foco até ela, sem mudar o endereço.

## O que muda no código

- Componente novo (decisão 20).
- As medidas foram lidas do código. A tabela gerada pelo script de medidas ainda está **a gerar**.
- **Endereço no clique:** o código rola e leva o foco sem mudar o endereço. Pela decisão de 17/12, o clique põe o `#id` da seção no endereço.
- **Celular:** o componente não tem a forma de celular. Pela decisão de 17/12, abaixo de 768px o sumário vira um Collapsible "Nesta página" no topo; o componente ainda não faz essa troca sozinho.
