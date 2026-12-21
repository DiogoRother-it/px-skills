# Filter Chip

**Para que serve:** mostrar um filtro que está valendo numa lista ("Status: Aberto") e removê-lo pelo X, sem abrir o painel de filtros.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha. É o Badge removível na variante `outline`.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Embaixo da faixa de filtros, um por filtro ativo (padrão Tabelas com Filtros) | Vários valores que a pessoa digita num campo → **Tag input** |
| | Status de um item → **Badge** sem X |
| | Ligar e desligar um filtro rápido → **Toggle** ou **Toggle Group** |

**Parecidos:** Filter Panel (a faixa e o painel), Tag input, Badge.

## Variantes

Nenhuma. É sempre a etiqueta `outline` do Badge.

## Especificação

### Anatomia

1. **Ficha**: Badge `outline` removível. Obrigatória.
2. **Nome do filtro** ("Status:"), em `--muted-foreground`. Opcional.
3. **Valor** ("Aberto"). Obrigatório.
4. **X**: o botão de remover do Badge, com nome "Remover filtro Status: Aberto". Obrigatório.
5. **Fila**: as fichas juntas, com "Limpar filtros" no fim. Recomendada.

### Medidas

As do Badge: a ficha tem a altura do Badge, 24px, e não cresce por ser clicável; o X ganha área de toque de 44px no celular (decidido em 17/12/2026).

| Medida | Valor | Origem |
|---|---|---|
| Espaçamento interno | 3px em cima e embaixo, mais 1px de borda transparente (24px de altura, como o Badge); 8px à esquerda e 4px à direita, ao lado do X | `py-[3px]`, `border`, `ps-2`, `pe-1` |
| Entre o texto e o X | 4px | `gap-1` |
| Raio | redondo | `rounded-full` |
| Borda | 1px | `border` |
| X | 14px; área de toque de 44px abaixo de 768px | `size-3.5`, `touch-target` |
| Largura máxima da ficha | 256px | `max-w-64` |
| Entre as fichas | 8px | `gap-2` |
| "Limpar filtros" | botão Link `sm`, 8px nas laterais | `px-2` |

### Cores

| Parte | Estado | Token |
|---|---|---|
| Ficha | padrão | borda `--border`, texto `--foreground`, fundo transparente |
| Nome do filtro | padrão | `--muted-foreground` |
| X | padrão | a cor do texto a 70% |
| X | hover | fundo na cor do texto a 20%, ícone na cor do texto |
| X | foco | contorno de 2px `--ring` afastado 2px (decisão 18) |
| "Limpar filtros" | padrão | as do Button Link (`--primary`) |

### Tipografia

- Ficha: `text-caption` (12px, peso 500).

## Conteúdo

- "Nome: valor" ("Status: Aberto", "Prioridade: Alta"). Sem o nome quando o valor já se explica ("Meus chamados").
- Uma ficha por valor: dois status marcados são duas fichas.
- "Limpar filtros" aparece com duas fichas ou mais.
- Textos padrão, trocáveis: X "Remover filtro {filtro}"; anúncio "Filtro {filtro} removido"; botão "Limpar filtros"; nome da fila "Filtros ativos".

## Estados

| Estado | Como fica |
|---|---|
| Padrão | Badge `outline`, texto de 12px |
| Hover e foco no X | Fundo do X um tom acima; contorno de foco de 2px (decisão 18) |

## Comportamento

- O X remove o filtro (quem monta tira o filtro e a lista atualiza na hora).
- Remover a ficha aplica na hora; não volta ao rascunho do painel nem pede "Aplicar" (decidido em 17/12/2026).
- Anuncia "Filtro Status: Aberto removido", sem mover o foco. A tela pode desligar o anúncio.
- Dentro da fila, o foco vai para o X da ficha seguinte, ou da anterior quando era a última.
- A fila some quando não há ficha. Se a pessoa removeu a única ficha pelo X, o foco vai para o botão "Filtros" da barra de filtros, ou para o lugar que a tela indicar, como depois de "Limpar filtros", e não cai no topo da página (corrigido em 21/12/2026).
- "Limpar filtros" só aparece quando a tela oferece limpar tudo.

## Responsivo

- As fichas quebram em linhas. Texto longo corta com reticências (até 256px).
- O X de 14px tem área de toque de 44px abaixo de 768px (do Badge).

## Acessibilidade

- O X diz qual filtro sai (`aria-label` "Remover filtro Status: Aberto"), não só "Remover".
- A fila é um grupo com nome (`role="group"`, `aria-label` "Filtros ativos").
- O anúncio da remoção vai numa região que o leitor de tela lê sem interromper (`aria-live="polite"`, ver Live Region).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Status: Aberto" | "Aberto" sozinho quando há mais de um filtro com valores parecidos |
| Remover pelo X e atualizar a lista na hora | Pedir "Aplicar" depois de remover uma ficha |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/filter-chip.tsx`, sobre o Badge removível de `registry/cit/ui/badge.tsx`. O anúncio usa o `useAnnouncer` de `live-region`.

| Parte | No código |
|---|---|
| Ficha | `FilterChip` (`data-slot="filter-chip"`): `Badge` `variant="outline"` com `onRemove` |
| Nome do filtro | `label` |
| Valor | `value` |
| X | o botão do `Badge`, com `removeLabel` |
| Fila | `FilterChips` (`data-slot="filter-chips"`) |

**Props da ficha:** `label`, `value`, `onRemove`, `removeLabel(filtro)` (padrão "Remover filtro {filtro}"), `removedAnnouncement(filtro)` (padrão "Filtro {filtro} removido"; `false` desliga).

**Props da fila:** `onClearAll` (sem ele, o "Limpar filtros" não aparece), `clearAllLabel` (padrão "Limpar filtros"), `aria-label` (padrão "Filtros ativos"), `emptyFocusTarget` (ref do elemento que recebe o foco quando a fila some; sem ele, o `FilterPanel` da mesma `FilterBar`). O "Limpar filtros" é um `Button` `variant="link"` `size="sm"`.

```tsx
<FilterChips onClearAll={limparTudo}>
  <FilterChip label="Status" value="Aberto" onRemove={() => tirar("status")} />
  <FilterChip label="Prioridade" value="Alta" onRemove={() => tirar("prioridade")} />
</FilterChips>
```

## O que muda no código

Nada pendente.
