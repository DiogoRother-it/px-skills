# Filter Panel

**Para que serve:** reunir a busca e os filtros de uma lista: a faixa acima da lista (Filter Bar) e o painel de filtros avançados com "Limpar" e "Aplicar" (Filter Panel), mostrando quantos filtros estão ativos.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha. As fichas dos filtros ativos são o [Filter Chip](filter-chip.md); a contagem é anunciada pela [Live Region](live-region.md).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Listagem com busca, filtros rápidos e filtros avançados (padrão Tabelas com Filtros) | Um filtro só, que aplica na hora → **Toggle Group**, **Select** ou **Button** ativo na faixa |
| Filtros que valem juntos, só depois de "Aplicar" (decisão 14) | Busca e ir a uma tela → **Command** |
| | Editar um registro → **Sheet** de edição |

**Parecidos:** Guia 3 (Sheet para filtrar). Decisão 14: os rápidos aplicam na hora, na faixa; os avançados ficam no Sheet pela direita e aplicam com "Aplicar".

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Sheet (padrão) | `sheet` | Toda listagem: os avançados ficam no Sheet (decisão 14). Obrigatório com mais de 3 filtros |
| À vista | `inline` | Aceita no DS para listagens com até 3 filtros; com mais, use o Sheet (decidido em 17/12/2026). A partir de 768px ficam num card na página; abaixo, viram o botão com o Sheet |

## Especificação

### Anatomia

**Faixa (Filter Bar)**, em duas linhas:

1. **Busca**, à esquerda: Input com ícone de busca, dentro de uma região de busca. Opcional.
2. **Filtros rápidos**: opcionais.
3. **Botão "Filtros"**: o painel, no fim da primeira linha. Opcional.
4. **Fichas dos filtros ativos**: Filter Chip, na segunda linha. Opcionais.
5. **Contagem de resultados**, à direita da segunda linha ("124 chamados"), anunciada quando muda. Opcional.

**Painel (Filter Panel):**

1. **Botão "Filtros"**: Secundário, com ícone de ajustes e a contagem de ativos num Badge.
2. **Sheet** pela direita, tamanho `sm`.
3. **Título** "Filtros" e descrição opcional.
4. **Campos**.
5. **Rodapé**: "2 filtros ativos" à esquerda, "Limpar" (Secundário) e "Aplicar" (Primário) por último.

Na variante `inline`, a partir de 768px, o painel é um card na página com título, campos e rodapé, sem o botão.

### Medidas

As geradas pelo script de medidas ainda estão **a gerar**. Do código:

| Parte | Medida | Origem |
|---|---|---|
| Entre as peças da faixa e entre as linhas | 8px | `gap-2` |
| Busca | largura base de 256px, cresce para ocupar a linha | `basis-64`, `flex-1` |
| Botão "Filtros" | 40px de altura | Button padrão |
| Badge da contagem | largura mínima de 20px, 4px nas laterais, sem espaço em cima e embaixo | `min-w-5`, `px-1`, `py-0` |
| Painel (Sheet `sm`) | teto de 320px, com o piso de 35vw do Sheet a partir de 640px; largura toda abaixo de 768px | `sm:max-w-xs`, `sm:min-w-[35vw]`, `max-md:w-full` |
| Entre os campos | 16px | `gap-4` |
| Card da variante `inline` | 16px de espaçamento interno, 16px entre as partes, raio de 12px, borda de 1px | `p-4`, `gap-4`, `rounded-lg`, `border` |
| Entre título e descrição no card | 4px | `gap-1` |
| Entre os botões do rodapé no card | 8px | `gap-2` |

### Cores

| Parte | Token |
|---|---|
| Botão "Filtros" | os do Button Secundário |
| Badge da contagem | Badge padrão: fundo `--primary`, texto `--primary-foreground` |
| "2 filtros ativos" e contagem de resultados | `--muted-foreground` |
| Card da variante `inline` | fundo `--card`, borda `--border`; título `--foreground`, descrição `--muted-foreground` |
| Painel | os do Sheet |

### Tipografia

- "2 filtros ativos", contagem de resultados e descrição: `text-body` (14px).
- Título do card `inline`: `text-title-4` (16px, peso 600).
- Título do painel no Sheet: o do Sheet.

## Conteúdo

- Título do painel e rótulo do botão: "Filtros". Botões: "Limpar" e "Aplicar" (Sheet: título com o objeto da tarefa).
- Contagem do botão: só os filtros que estão **valendo**, não o rascunho.
- Rodapé: "1 filtro ativo", "2 filtros ativos". Nome do botão com contagem: "Filtros, 1 ativo", "Filtros, 2 ativos". Todos os textos são trocáveis.
- Contagem de resultados: "124 chamados", com o nome do que é contado.
- Campos: Field com Select, Combobox, Date Picker, Checkbox (as fichas de cada um).

## Estados

| Estado | Como fica |
|---|---|
| Sem filtro ativo | Botão "Filtros" sem contagem; rodapé sem "filtros ativos" |
| Com filtros ativos | Badge Primário com o número no botão; nome acessível "Filtros, 2 ativos"; fichas embaixo da faixa |
| Painel aberto | Sheet pela direita, com fundo escurecido |

## Comportamento

- **O painel não guarda valores.** Quem monta mantém o rascunho, copia os filtros valendo para ele ao abrir e copia de volta ao aplicar. Fechar sem aplicar descarta o rascunho.
- "Aplicar" aplica e fecha. "Limpar" só zera o rascunho e não fecha; os filtros só mudam no "Aplicar" (decidido em 17/12/2026).
- Depois de "Limpar filtros" nas fichas, o grupo some e o foco vai para o botão "Filtros" que abre o painel (decidido em 17/12/2026).
- Esc e o X fecham sem aplicar; o foco volta ao botão "Filtros".
- Mudar filtro ou busca limpa a seleção da Table (ficha da Table).

## Responsivo

- No celular, o painel é o Sheet pela direita, não um painel vindo de baixo (decidido em 17/12/2026).
- Abaixo de 768px, o Sheet ocupa a largura toda e os botões do rodapé ficam empilhados, com "Aplicar" em cima (ficha do Sheet).
- A faixa quebra em linhas: a busca ocupa a primeira, os filtros e o botão vêm embaixo.
- A variante `inline` vira o botão com o Sheet abaixo de 768px.

## Acessibilidade

- Busca dentro de `role="search"`; o campo precisa de nome (`aria-label` ou rótulo).
- O número do Badge é escondido do leitor de tela (`aria-hidden="true"`); o botão diz "Filtros, 2 ativos" (`aria-label`), com `aria-haspopup="dialog"` e `aria-expanded`.
- A contagem de resultados é uma região de anúncio visível (`aria-live="polite"`, ver Live Region): o leitor de tela ouve "12 chamados" quando muda, sem o foco sair do campo.
- O card `inline` é uma seção com nome pelo título (`aria-labelledby`).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Filtros rápidos na faixa, avançados no painel | Todos os filtros no painel, inclusive os mais usados |
| "Limpar" antes de "Aplicar", "Aplicar" à direita | "Aplicar" à esquerda |
| Contagem de ativos no botão | Botão "Filtros" que não mostra que há filtro valendo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/filter-panel.tsx`, com `FilterBar` e `FilterPanel`. As fichas vêm de `filter-chip.tsx` e a contagem usa o `LiveRegion` de `live-region.tsx`. A troca da variante `inline` abaixo de 768px usa o `useIsMobile`.

**`FilterBar`:** `search` (o Input de busca, dentro de `role="search"`), `children` (filtros rápidos), `panel` (o `FilterPanel`), `chips` (o `FilterChips`) e `resultCount` (vai num `LiveRegion visible`).

**`FilterPanel`:** `children` (os campos), `activeCount` (os filtros valendo), `onApply`, `onClear`, `open` e `onOpenChange` (controlado; descarte o rascunho no `onOpenChange(false)`), `layout` (`"sheet"` ou `"inline"`), `description`, `labels` (`trigger`, `triggerWithCount`, `apply`, `clear`, `activeCount`; padrão em `DEFAULT_FILTER_PANEL_LABELS`). O botão é um `Button` `variant="secondary"` com `startIcon={<SlidersHorizontal />}`; o painel é um `SheetContent` `side="right"` `size="sm"`.

```tsx
<FilterBar
  search={<Input startIcon={<Search />} aria-label="Buscar chamados" />}
  panel={<FilterPanel activeCount={2} onApply={aplicar} onClear={limparRascunho}>{campos}</FilterPanel>}
  chips={<FilterChips onClearAll={limparTudo}>{fichas}</FilterChips>}
  resultCount="124 chamados"
/>
```

## O que muda no código

- Componentes novos (decisão 20). Os padrões da documentação já citavam "Filter Bar", sem componente.
- Foco depois de "Limpar filtros": hoje o grupo das fichas some e o foco não vai a lugar nenhum. Falta levar o foco ao botão "Filtros" do painel.
