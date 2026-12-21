# Pagination

**Para que serve:** dividir uma lista longa em páginas e deixar a pessoa ir a uma página certa, com a página atual marcada, a contagem "Mostrando 1 a 10 de 124 resultados" e a escolha de quantos itens por página.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Tabela de registros com mais itens do que cabem numa página → a **paginação da tabela** (ficha da Table) | Lista curta, que cabe numa página → **sem paginação**, mostre tudo |
| Lista de trabalho, em que a pessoa age sobre os itens, precisa ir a uma página certa ou voltar ao mesmo ponto depois | Lista de leitura (feed, histórico) que vem do servidor em levas → **Load More** (decidido em 17/12/2026) |
| | Etapas de um fluxo → **Stepper** |
| | Trocar de seção na mesma página → **Tabs** (Guia 2) |

**Parecidos:** Load More. Fora da Table, Carregar mais é para listas de leitura e paginação é para listas de trabalho (ficha do Load More).

## Variantes e tamanhos

**Rodapé de tabela:** a forma de uso padrão. Acompanha a variante da Table:

| Variante | Identificador | Como é |
|---|---|---|
| Espaçada | `spaced` (padrão) | Card compacto, da largura do conteúdo, com a anatomia de uma linha da tabela. Os controles ficam sem a borda própria: o card já é a moldura |
| Dividida | `divided` | Faixa da largura toda com uma linha em cima: contagem à esquerda, seletor e controles à direita. Os controles mantêm a borda própria |

**Peças:** a paginação se monta com estas peças, e o rodapé de tabela já vem com todas:

| Peça | Identificador | Quando usar |
|---|---|---|
| Números de página | `page` | Sempre: a primeira, a última e uma vizinha de cada lado da atual |
| Anterior e Próximo | `previous`, `next` | Sempre, nas duas pontas |
| Elipse | `ellipsis` | **Obrigatória** quando as páginas não cabem na janela. Nunca liste todas as páginas |
| Contagem | `summary` | Sempre que o total é conhecido |
| Itens por página | `page-size` | Um Select de verdade, com 10, 25, 50 e 100 (padrão 10). Some só em paginação de tamanho fixo |

**Tamanho:** um só. Os números são quadrados de 40px (o `icon` do Button); Anterior e Próximo têm 40px de altura (o `default` do Button); o seletor é o Select `sm` (32px).

## Especificação

**Anatomia** (rodapé de tabela)

1. Contêiner do rodapé: o card (`spaced`) ou a faixa com linha em cima (`divided`).
2. Contagem: "Mostrando 1 a 10 de 124 resultados".
3. Seletor de itens por página: um Select e o texto "por página".
4. Navegação, com o nome "paginação".
5. Moldura dos controles: borda fina em volta dos botões (só no `divided`).
6. Anterior: seta para a esquerda e o texto "Anterior".
7. Números de página; a atual marcada.
8. Elipse: três pontos no lugar das páginas escondidas.
9. Próximo: o texto "Próximo" e a seta para a direita.

Ordem no `spaced`: seletor, contagem e navegação, numa linha que quebra se não couber. No `divided`: a contagem à esquerda e, à direita, o seletor e a navegação.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Número de página | 40 × 40px | `icon` do Button (`size-10`) |
| Anterior e Próximo | 40px de altura, 16px de padding lateral, 8px entre seta e texto | `default` do Button, `px-4`, `gap-2` |
| Ícone das setas | 16px | o do Button |
| Elipse | caixa de 40 × 40px, ícone de 16px | `size-10`, `size-4` |
| Espaço entre os controles | 4px | `gap-1` |
| Moldura dos controles | borda de 1px, raio de 8px, padding de 4px | `rounded-md`, `p-1` |
| Seletor de itens por página | 32px de altura | Select `sm` |
| Espaço entre seletor e "por página" | 8px | `gap-2` |
| Espaço entre contagem, seletor e navegação | 16px | `gap-4` |
| Card do `spaced` | borda de 1px, raio de 8px, padding de 8px | `rounded-md`, `p-2` |
| Faixa do `divided` | linha de 1px em cima, 16px acima do conteúdo | `border-t`, `pt-4` |

**Cores por peça e estado** (fundo / texto / borda)

| Peça | Padrão | Hover | Desabilitado |
|---|---|---|---|
| Número de página | transparente / herdado / sem borda (Button `ghost`) | `--accent` / `--accent-foreground` | não tem |
| Página atual | `--background` / `--foreground` / `--border`, sombra `--shadow-flat` (Button `secondary`) | fundo `--border` | não tem |
| Anterior e Próximo | como o número de página (`ghost`) | `--accent` / `--accent-foreground` | transparente / `--disabled-text`, sem clique |
| Elipse | ícone na cor do texto em volta | não tem | não tem |
| Moldura dos controles | `--border` a 50% | | |
| Card do `spaced` | fundo `--card`, borda `--border` a 50% | | |
| Linha do `divided` | `--border` | | |
| Contagem e "por página" | `--muted-foreground` | | |

**Foco:** contorno sólido de 2px em `--ring`, afastado 2px (decisão 18), em cada controle.

**Tipografia:** contagem e "por página" em `text-body` (14/20px); números, Anterior e Próximo em `text-label` (14/20px, peso 500), a do Button.

## Conteúdo

- **Contagem:** "Mostrando 1 a 10 de 124 resultados". O "resultados" muda para o que é contado ("tickets", "colaboradores"). **Sempre "a", nunca hífen nem travessão** entre os números.
- **Sem itens:** "Nenhum resultado".
- **Seletor:** as opções 10, 25, 50 e 100; padrão 10. Ao lado, "por página".
- **Controles:** "Anterior" e "Próximo".
- **Janela de páginas:** a primeira, a última, a atual e uma vizinha de cada lado; onde sobra buraco, a elipse.
- **Página atual sempre indicada.**
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Estados

| Peça | Estado | Como fica |
|---|---|---|
| Número | Padrão, hover, foco | Fantasma; hover em `--accent`; foco com o contorno de 2px |
| Número | Atual | Secundário (fundo `--background` com borda `--border`) |
| Anterior | Na primeira página | Desabilitado: `--disabled-text`, sem clique, fora do Tab |
| Próximo | Na última página | Desabilitado: `--disabled-text`, sem clique, fora do Tab |
| Contagem | Sem itens | "Nenhum resultado" |
| Rodapé | Carregando a página nova | Continua na tela; só o corpo da tabela vira Skeleton (ficha do Skeleton) |

## Comportamento e teclado

- **Tab** passa por Anterior, cada número e Próximo, e pelo seletor. Controles desabilitados e a elipse não entram.
- **Enter** vai para a página do controle com foco.
- Clicar na página atual não faz nada.
- **Trocar a quantidade por página volta para a página 1** (ficha da Table).
- Trocar de página mantém a seleção da tabela; mudar filtro ou busca limpa (ficha da Table, decisão 13).
- Paginação no servidor: a página, o total e a contagem vêm da resposta do servidor, com as mesmas regras.

**Foco quando o controle fica desabilitado:** o foco vai para a página atual. Exemplo: a pessoa aperta Enter em Próximo, chega à última página e Próximo fica desabilitado; o foco passa ao número da página atual (decidido em 18/12/2026).

## Responsivo

- **No celular, "Anterior" e "Próximo" viram só a seta** (ficha da Table). O nome acessível continua completo.
- Contagem, seletor e navegação quebram para a linha de baixo quando não cabem.
- Abaixo de 768px, cada controle tem a área de toque de 44 × 44px (decisão 18), por dentro, sem mudar o desenho.

## Acessibilidade

- A navegação é um `<nav>` com nome: `aria-label="paginação"`.
- Os controles ficam numa lista (`<ul>`).
- A página atual tem `aria-current="page"`.
- Cada número tem nome completo: "Ir para a página 3". Anterior e Próximo: "Ir para a página anterior" e "Ir para a próxima página", também quando só a seta aparece.
- Controle desabilitado: `aria-disabled="true"` e fora do Tab.
- A elipse diz "Mais páginas" ao leitor de tela; o ícone dela é decorativo (`aria-hidden`).
- O seletor tem nome: "Itens por página".
- O carregamento da página nova é anunciado pela tabela, numa região de anúncio (ficha da Table).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Mostrando 1 a 10 de 124 resultados" | "Mostrando 1-10 de 124" |
| 1 … 4 5 6 … 40, com elipse | Uma régua com as 40 páginas |
| Select de itens por página, com 10, 25, 50 e 100 | Texto fixo "10 resultados por página" no lugar do seletor |
| A paginação da tabela pronta, com a variante da tabela | Rodapé de paginação montado à mão |
| Rodapé `spaced` sem borda nos controles | Moldura dupla (borda dos controles dentro do card) |
| Load More num feed de atividades | Paginação num histórico que se lê em sequência |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/pagination.tsx` (base do shadcn, "Direto", sobre o `buttonVariants`). Exporta as peças `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis` e o rodapé pronto `TablePagination`.

**Não monte o rodapé de tabela à mão.** Use o `TablePagination`, com o estado do `useTablePagination` (em `registry/cit/ui/table.tsx`):

| Prop do `TablePagination` | O que é |
|---|---|
| `page`, `pageCount`, `onPageChange` | Página atual, total de páginas e a troca |
| `total`, `from`, `to` | Total de itens e o intervalo da página (base 1) |
| `pageSize`, `onPageSizeChange` | Itens por página; sem eles, o seletor some |
| `pageSizeOptions` | Opções do seletor (padrão `[10, 25, 50, 100]`) |
| `variant` | `"spaced"` (padrão) ou `"divided"`; case com a da `Table` |
| `siblingCount` | Vizinhas de cada lado da atual (padrão 1) |
| `itemLabel` | O que é contado, no plural (padrão "resultados") |
| `labels` | Textos, parcial; o que faltar cai no padrão pt-BR (`DEFAULT_TABLE_PAGINATION_LABELS`) |

```tsx
const pg = useTablePagination(chamados) // página inicial 1, 10 por página

<TablePagination
  {...pg}
  onPageChange={pg.setPage}
  onPageSizeChange={pg.setPageSize}
  variant="divided"
  itemLabel="chamados"
/>
```

Peças, para paginação fora da tabela: `PaginationLink` com `isActive` (página atual), `disabled` e `size`; `PaginationPrevious` e `PaginationNext` com `label` (texto visível) e `aria-label`; `PaginationEllipsis` com `label`; `Pagination` com `aria-label` (padrão "paginação").

O que o React já faz sozinho:
- A janela de páginas com elipse (`buildPageWindow`): primeira, última e as vizinhas.
- Esconde o texto de Anterior e Próximo abaixo de 768px (`md`).
- Quando Anterior ou Próximo fica desabilitado pelo clique, leva o foco ao número da página atual.
- A contagem, o seletor como `Select` de verdade e a anatomia de cada variante, incluindo tirar a borda dos controles no `spaced`.
- Página atual na variante `secondary` do Button, com `aria-current="page"`; as outras em `ghost`.
- Desabilitado sem `href`, fora do Tab e com `aria-disabled`.
- O utilitário `touch-target` em cada controle (44px abaixo de 768px).
- Navega por clique sem sair da página: mantém o `href="#"` (para o controle continuar no Tab e responder a Enter) e cancela o salto.
- Textos e nomes acessíveis em pt-BR por padrão, trocáveis por prop.

## O que muda no código

Nada pendente.
