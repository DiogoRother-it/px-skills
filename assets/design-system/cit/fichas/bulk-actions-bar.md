# Bulk Actions Bar

**Para que serve:** oferecer ações para vários itens selecionados de uma lista ("3 selecionados", as ações e o X que limpa a seleção), avisando o leitor de tela quando aparece.
**Status:** `beta` · **Código:** `registry/cit/ui/bulk-actions-bar.tsx` (seleção pelo `useRowSelection` de `table.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A lista tem seleção e ação em lote (Exportar, Arquivar, Excluir) | Ação de um item só → na linha (ficha da Table, Guia 4) |
| Lista de cards, árvore ou tabela com seleção | Ação da página inteira → **Page Header** |
| | Mostrar o andamento da ação em lote → **Batch Toast** |

**Parecidos:** a barra de seleção da Table (`TableSelectionBar`), que tem o mesmo desenho; esta é a versão para qualquer lista, com anúncio e foco. Guia 8 (Batch Toast para o andamento).

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Barra | `BulkActionsBar` (`role="toolbar"`, "Ações da seleção") | Sim |
| Contador | `countLabel` ("3 selecionados") | Sim |
| Ações | `children`: `TableSelectionAction` (ícone em cima, rótulo embaixo) na tabela | Sim |
| Divisória e X | X "Limpar seleção", Fantasma, com tooltip | Sim |

## Variantes

Nenhuma. Mesmo desenho da barra da Table.

## Conteúdo

- Contador com plural: "1 selecionado", "3 selecionados".
- Ações com verbo ("Exportar", "Excluir"). Excluir em lote abre Alert Dialog.

## Estados

| Estado | Como fica |
|---|---|
| Sem seleção | A barra não existe |
| Com seleção | Flutua no rodapé, centralizada, com sombra `priority`; entra deslizando (sem animação com movimento reduzido) |

## Comportamento

- Liga direto no `useRowSelection`: `<BulkActionsBar selection={sel}>`. Ou `count` e `onClear`.
- Quando aparece, anuncia "3 selecionados. Ações em lote disponíveis." sem mover o foco. As marcações seguintes o próprio checkbox anuncia.
- O X limpa a seleção e a barra some; o foco vai para `focusAfterClear` (o checkbox "marcar todos"), não para o topo da página.
- **Ordem do Tab:** a barra flutua, mas fica no código logo depois da lista, para o Tab do último checkbox chegar às ações.

## Responsivo

- Teto de largura: a tela menos 16px de cada lado.
- Abaixo de 640px, duas linhas: contador e X em cima, ações embaixo, centralizadas.

## Acessibilidade

- Barra de ferramentas com nome ("Ações da seleção").
- Anúncio pela região educada (`live-region`).
- O X é botão só com ícone, com tooltip e nome (decisão 2).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Barra logo depois da lista no código | Barra no fim da página, longe da lista na ordem do Tab |
| `focusAfterClear` no "marcar todos" | Deixar o foco sumir com a barra |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar**.

Do código, hoje: as da barra da Table (24px do fim da tela, 16px entre os blocos, divisória de 32px).

## A decidir pela UX

- A Table passa a usar esta barra no lugar da `TableSelectionBar` (mesmo desenho, com anúncio e foco)?
- Esc limpa a seleção quando o foco está na barra?
- Anunciar também cada mudança de contagem, ou só quando aparece (como está)?
- Texto do anúncio ("Ações em lote disponíveis").
- Barra dentro de um Sheet ou card (sem flutuar), para listas que não ocupam a página.

## O que muda no código

- Componente novo (decisão 20). A `TableSelectionBar` continua como está.
