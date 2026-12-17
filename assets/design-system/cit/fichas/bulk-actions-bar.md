# Bulk Actions Bar

**Para que serve:** oferecer ações para vários itens selecionados de uma lista ("3 selecionados", as ações e o X que limpa a seleção), avisando o leitor de tela quando aparece.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A lista tem seleção e ação em lote (Exportar, Arquivar, Excluir) | Ação de um item só → na linha (ficha da Table, Guia 4) |
| Lista de cards, árvore ou tabela com seleção | Ação da página inteira → **Page Header** |
| | Mostrar o andamento da ação em lote → **Batch Toast** |

**Parecidos:** a barra de seleção da Table, que tem o mesmo desenho. Um desenho só: a Table passa a usar esta barra no lugar da barra de seleção dela (decidido em 17/12/2026). Guia 8 (Batch Toast para o andamento).

## Variantes

Mesmo desenho da barra da Table. Em lista dentro de um Sheet ou de um card, a barra é aceita presa ao pé do contêiner, sem flutuar (decidido em 17/12/2026).

## Especificação

**Anatomia**

| Parte | Obrigatória |
|---|---|
| 1. Barra (`role="toolbar"`, nome "Ações da seleção") | Sim |
| 2. Contador ("3 selecionados") | Sim |
| 3. Ações: na tabela, as ações da barra de seleção da Table (ícone em cima, rótulo embaixo) | Sim |
| 4. Divisória | Sim (some abaixo de 640px) |
| 5. X "Limpar seleção": Button Fantasma só com ícone, com tooltip | Sim |

**Medidas**

| Parte | Medida | Origem no código |
|---|---|---|
| Posição | fixa, a 24px do fim da tela, centralizada | `fixed bottom-6 left-1/2 -translate-x-1/2` |
| Largura | a dos itens, com teto da tela menos 16px de cada lado | `w-max max-w-[calc(100%-2rem)]` |
| Barra | padding de 24px nas laterais (16px abaixo de 640px) e 8px em cima e embaixo; 16px entre os blocos; borda de 1px; raio 12px | `px-6 py-2` (`max-sm:px-4`), `gap-4`, `border`, `rounded-lg` (`--radius` mais 4px) |
| Ações | 8px entre elas, centralizadas, quebram linha se não cabem | `gap-2`, `flex-wrap` |
| Divisória | 1 × 32px | `w-px h-8` |
| X | 32 × 32px, ícone de 16px | Button `ghost`, `icon-sm` |
| Abaixo de 640px | a 16px de cada lado da tela; duas linhas (contador e X em cima, ações embaixo, na largura toda); 8px entre as linhas; padding lateral de 16px; sem divisória | `inset-x-4`, `flex-wrap`, `gap-y-2`, `px-4` |
| Camada | 40, escrita como número (é o valor de `--z-dropdown`) | `z-40` |

**Cores**

| Parte | Fundo | Texto | Borda |
|---|---|---|---|
| Barra | `--background` | herdado | `--border`; sombra `--shadow-priority` |
| Divisória | `--border` | não se aplica | não se aplica |
| X | as do Button `ghost` | as do Button `ghost` | as do Button `ghost` |

**Tipografia:** contador em 14/20px peso 600, numa linha só. Não há estilo `text-*` com esse peso: o `text-label` é 14/20px peso 500.

**Tempos:** entra deslizando 8px de baixo para cima, com esmaecimento, em 200ms; sem animação com movimento reduzido.

## Conteúdo

- Contador com plural: "1 selecionado", "3 selecionados".
- Ações com verbo ("Exportar", "Excluir"). Excluir em lote abre Alert Dialog.

## Estados

| Estado | Como fica |
|---|---|
| Sem seleção | A barra não existe |
| Com seleção | Flutua no rodapé, centralizada, com sombra `priority`; entra deslizando (sem animação com movimento reduzido) |

## Comportamento

- Liga direto na seleção da lista: recebe a quantidade selecionada e como limpar.
- Anuncia só quando aparece, com o texto "N selecionados. Ações em lote disponíveis." ("3 selecionados. Ações em lote disponíveis."), sem mover o foco. As mudanças de contagem seguintes não são anunciadas pela barra: a contagem fica visível nela, e cada marcação o próprio checkbox anuncia (decidido em 17/12/2026).
- Esc com o foco na barra limpa a seleção, como o X (decidido em 17/12/2026).
- O X limpa a seleção e a barra some; o foco vai para um elemento indicado pela tela (o checkbox "marcar todos"), não para o topo da página.
- **Ordem do Tab:** a barra flutua, mas fica no código logo depois da lista, para o Tab do último checkbox chegar às ações.

## Responsivo

- Teto de largura: a tela menos 16px de cada lado.
- Abaixo de 640px, duas linhas: contador e X em cima, ações embaixo, centralizadas.

## Acessibilidade

- Barra de ferramentas com nome ("Ações da seleção").
- Anúncio pela região educada (`aria-live="polite"`, ficha da Live Region).
- O X é botão só com ícone, com tooltip e nome (decisão 2).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Barra logo depois da lista no código | Barra no fim da página, longe da lista na ordem do Tab |
| Foco depois de limpar no "marcar todos" | Deixar o foco sumir com a barra |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/bulk-actions-bar.tsx`. A seleção vem do `useRowSelection` de `registry/cit/ui/table.tsx`; a barra de seleção da Table é a `TableSelectionBar`, e as ações dela, `TableSelectionAction`.

| Conceito da ficha | Prop |
|---|---|
| Seleção da lista | `selection` (o retorno do `useRowSelection`, ou qualquer `{ count, clear }`); ou `count` e `onClear` |
| Foco depois de limpar | `focusAfterClear` (uma ref) |
| Texto do contador | `countLabel` (recebe a quantidade) |
| Tooltip e nome do X | `clearLabel` (padrão "Limpar seleção") |
| Anúncio ao aparecer | `appearAnnouncement`; `false` desliga. Sai pelo `useAnnouncer` da Live Region |
| Nome da barra | `aria-label` (padrão "Ações da seleção") |
| Ações | `children` |

```tsx
<BulkActionsBar selection={sel} focusAfterClear={marcarTodosRef}>
  <TableSelectionAction icon={<DownloadIcon />}>Exportar</TableSelectionAction>
</BulkActionsBar>
```

## O que muda no código

- Componente novo (decisão 20).
- A Table passa a usar esta barra no lugar da `TableSelectionBar`: falta trocar na Table e aposentar o desenho próprio dela.
- Esc com o foco na barra: falta limpar a seleção (hoje só o X limpa).
- Barra presa ao pé de um Sheet ou card, sem flutuar: falta a opção (hoje a barra é sempre fixa no rodapé da tela).
