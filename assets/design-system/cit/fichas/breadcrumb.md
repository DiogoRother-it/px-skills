# Breadcrumb

**Para que serve:** mostrar onde a pessoa está na hierarquia do produto, com o caminho até a página atual, e levá-la de volta a qualquer nível acima com um clique.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A página está dentro de uma hierarquia de 3 níveis ou mais e a pessoa precisa entender o caminho | Na home ou na tela inicial do produto → **sem breadcrumb** (Derick, 02/12) |
| Página de detalhe: o breadcrumb é a volta para a listagem, sem botão "Voltar" (ficha do Page Header) | Produto sem hierarquia, com páginas soltas → **sem breadcrumb** |
| | Navegação principal entre domínios do produto → **Navigation Menu**, no cabeçalho global |
| | Etapas de um fluxo linear (cadastro, assistente) → **Stepper** |
| | Seções da mesma página → **Tabs** ou **Page Toc** |

**Parecidos:** Guia 5 (ir ou fazer): cada nível do caminho é um link. O breadcrumb é opcional, fica no conteúdo, no topo do Page Header, e nunca dentro do cabeçalho global (fichas do Cabeçalho global e da Casca de página).

## Variantes e tamanhos

Nenhuma variante e um tamanho só.

| Peça | Identificador | Quando usar |
|---|---|---|
| Nível com link | `link` | Cada nível acima da página atual |
| Página atual | `page` | O último item, sempre. Não é clicável |
| Separador | `separator` | Entre dois itens. O padrão é a seta para a direita (`chevron-right`, "›") |
| Elipse | `ellipsis` | Ocupa o lugar de níveis do meio recolhidos |

**Quando recolher:** a partir de 5 níveis, ficam à vista o primeiro e os dois últimos. A elipse ocupa o lugar dos níveis do meio e abre um menu com eles (decidido em 18/12/2026).

## Especificação

**Anatomia**

1. Contêiner de navegação, com o nome "Trilha de navegação".
2. Lista ordenada dos níveis.
3. Nível com link: o nome da página acima, que leva a ela.
4. Separador: a seta para a direita, entre dois itens.
5. Elipse (opcional): três pontos no lugar de níveis recolhidos.
6. Página atual: o último item, destacado, sem link.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre item e separador | 8px | `gap-2` |
| Ícone do separador | 16px | `size-4` |
| Caixa da elipse | 32 × 32px, ícone de 16px | `size-8`, `size-4` |
| Raio do contorno de foco do link | 4px | `rounded-sm` (o `--radius` menos 4px) |
| Contorno de foco | 2px em `--ring`, afastado 2px | decisão 18 |

**Cores por peça e estado**

| Peça | Padrão | Hover | Foco |
|---|---|---|---|
| Nível com link | `--muted-foreground` | `--foreground` | contorno de 2px em `--ring`, afastado 2px |
| Página atual | `--primary-ink`, peso 500 | não tem | não recebe foco |
| Separador e elipse | `--muted-foreground` | não tem | não tem |

A página atual na cor da marca é decisão do projeto: destaca onde a pessoa está. A cor é o `--primary-ink`, o texto da marca, que passa de 4.5:1 sobre o fundo da página nas duas marcas e nos dois temas (4.71:1 e 7.13:1 na centralit, 4.74:1 e 6.99:1 na run2biz, claro e escuro); o `--primary` da run2biz dava 4.13:1 no claro (decidido em 21/12/2026).

**Tipografia:** níveis em `text-body` (14/20px, peso 400); a página atual em `text-label` (14/20px, peso 500).

## Conteúdo

- **Cada nível é o nome da página** a que ele leva ("Chamados", "Chamado 1042").
- **O último item é a página atual** e repete o título dela. Não é clicável.
- **Ordem:** do nível mais alto para o atual, da esquerda para a direita.
- **Separador** padrão "›" (seta para a direita). A documentação antiga aceitava "/"; o DS usa a seta.
- **Primeiro item:** o primeiro nível do menu do produto (o domínio). A home do produto não entra, porque a marca no Cabeçalho global já leva a ela (decidido em 18/12/2026).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Estados

| Peça | Estado | Como fica |
|---|---|---|
| Nível com link | Padrão | `--muted-foreground` |
| Nível com link | Hover | `--foreground` |
| Nível com link | Foco | Contorno de 2px em `--ring`, afastado 2px (decisão 18) |
| Página atual | Sempre | `--primary-ink`, peso 500, sem link |

## Comportamento e teclado

- **Tab** passa pelos níveis com link e pela elipse, na ordem. A página atual e o separador não entram no Tab.
- **Elipse:** Enter ou clique abre o menu com os níveis do meio (decidido em 18/12/2026).
- **Enter** segue o link do nível.
- Cada nível com link muda o endereço: é link, nunca botão (Guia 5).
- Rótulo longo quebra a linha; o breadcrumb não corta texto.

## Responsivo

- A partir de 768px, quando o caminho não cabe na largura, os itens quebram para a linha de baixo.
- Abaixo de 768px, cada nível com link segue a área de toque de 44 × 44px da decisão 18.
- **No celular** (abaixo de 768px), o breadcrumb mostra só o nível de cima, com a seta de voltar (decidido em 18/12/2026).

## Acessibilidade

- O contêiner é uma navegação (`<nav>`) com nome: `aria-label="Trilha de navegação"`.
- Os níveis ficam numa lista ordenada (`<ol>`), para o leitor de tela dizer quantos são e em qual está.
- A página atual tem `aria-current="page"` e não tem link.
- O separador é decorativo (`aria-hidden="true"`, `role="presentation"`): o leitor de tela não lê "›".
- A elipse é um botão com nome, que abre o menu com os níveis do meio (decidido em 18/12/2026).
- Foco sempre visível nos níveis com link.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Breadcrumb na página interna, no topo do Page Header | Breadcrumb na home |
| "Chamados › Chamado 1042", com Chamados como link | Página atual como link |
| A volta para a listagem pelo breadcrumb | Botão "Voltar" no detalhe, ao lado do breadcrumb |
| Breadcrumb no conteúdo | Breadcrumb dentro do cabeçalho global |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/breadcrumb.tsx` (base do shadcn, "Direto"). Exporta `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis` e a trilha pronta `BreadcrumbTrail`, com `DEFAULT_BREADCRUMB_TRAIL_LABELS` e os tipos `BreadcrumbLevel` e `BreadcrumbTrailLabels`.

| Peça da ficha | Componente | Props |
|---|---|---|
| Contêiner | `Breadcrumb` (`<nav>`) | `aria-label` (padrão "Trilha de navegação") |
| Lista | `BreadcrumbList` (`<ol>`) | |
| Item | `BreadcrumbItem` (`<li>`) | |
| Nível com link | `BreadcrumbLink` (`<a>`) | `href`; `render` para usar o link do roteador do produto |
| Página atual | `BreadcrumbPage` | |
| Separador | `BreadcrumbSeparator` | `children` troca a seta (não troque sem decisão) |
| Elipse | `BreadcrumbEllipsis` | `label` (padrão "Mais"); `items` (os níveis do meio): com eles, vira botão que abre o menu |
| Trilha pronta | `BreadcrumbTrail` | `items` (`label`, `href` ou `render`; o último é a página atual), `labels` (`nav`, padrão "Trilha de navegação"; `more`, padrão "Mais níveis") |

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/chamados">Chamados</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Chamado 1042</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

Com a trilha pronta, o recolher e o celular saem sozinhos:

```tsx
<BreadcrumbTrail
  items={[
    { label: "Chamados", href: "/chamados" },
    { label: "Fila", href: "/chamados/fila" },
    { label: "Chamado 1042" },
  ]}
/>
```

No Page Header, o breadcrumb entra pela prop `breadcrumb` (ficha do Page Header).

O que o React já faz sozinho:
- Nome "Trilha de navegação" no `<nav>`.
- `aria-current="page"` na página atual, texto simples (sem `role="link"`), em `text-primary-ink` e `font-medium`.
- `touch-target` no `BreadcrumbLink` (44px abaixo de 768px).
- A elipse com `items` é botão com nome, no Tab, e abre o menu com os níveis do meio; sem `items`, o `label` é lido (fora do `aria-hidden`).
- `BreadcrumbTrail`: a partir de 5 níveis, o primeiro e os dois últimos com a elipse no meio; abaixo de 768px, só o nível de cima, com a seta de voltar.
- Seta `ChevronRight` de 16px como separador padrão, com `aria-hidden` e `role="presentation"`.
- Quebra de linha (`flex-wrap`) quando não cabe.

## O que muda no código

Nada pendente.
