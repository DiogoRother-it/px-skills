# Filter Chip

**Para que serve:** mostrar um filtro que está valendo numa lista ("Status: Aberto") e removê-lo pelo X, sem abrir o painel de filtros.
**Status:** `beta` · **Código:** `registry/cit/ui/filter-chip.tsx` (sobre o Badge removível de `badge.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Embaixo da faixa de filtros, um por filtro ativo (padrão Tabelas com Filtros) | Vários valores que a pessoa digita num campo → **Tag input** |
| | Status de um item → **Badge** sem X |
| | Ligar e desligar um filtro rápido → **Toggle** ou **Toggle Group** |

**Parecidos:** Filter Panel (a faixa e o painel), Tag input, Badge.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Ficha | `FilterChip`: Badge `outline` com `onRemove` | Sim |
| Nome do filtro | `label` ("Status"), em `muted-foreground` | Não |
| Valor | `value` ("Aberto") | Sim |
| X | botão do Badge, nome "Remover filtro Status: Aberto" | Sim |
| Fila | `FilterChips`, com "Limpar filtros" no fim | Recomendada |

## Variantes

Nenhuma. É sempre a etiqueta `outline` do Badge.

## Conteúdo

- "Nome: valor" ("Status: Aberto", "Prioridade: Alta"). Sem o nome quando o valor já se explica ("Meus chamados").
- Uma ficha por valor: dois status marcados são duas fichas.
- "Limpar filtros" aparece com duas fichas ou mais.

## Estados

| Estado | Como fica |
|---|---|
| Padrão | Badge `outline`, texto de 12px |
| Hover e foco no X | Fundo do X um tom acima; contorno de foco de 2px (decisão 18) |

## Comportamento

- O X chama `onRemove` (quem monta tira o filtro e a lista atualiza na hora).
- Anuncia "Filtro Status: Aberto removido", sem mover o foco.
- Dentro de `FilterChips`, o foco vai para o X da ficha seguinte, ou da anterior quando era a última.
- `FilterChips` some quando não há ficha.

## Responsivo

- As fichas quebram em linhas. Texto longo corta com reticências (até 256px).
- O X de 14px tem área de toque de 44px abaixo de 768px (do Badge).

## Acessibilidade

- O X diz qual filtro sai: "Remover filtro Status: Aberto", não só "Remover".
- A fila é um grupo com nome ("Filtros ativos").

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Status: Aberto" | "Aberto" sozinho quando há mais de um filtro com valores parecidos |
| Remover pelo X e atualizar a lista na hora | Pedir "Aplicar" depois de remover uma ficha |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar**.

Do código, hoje: as do Badge (texto de 12px, 4px por 8px de espaço interno, X de 14px); 8px entre as fichas; largura máxima de 256px.

## A decidir pela UX

- Remover a ficha aplica na hora (como está, coerente com "remoção individual" do padrão) ou volta ao rascunho do painel?
- Tamanho da ficha: o do Badge (12px) ou maior, por ser clicável?

## O que muda no código

- Componente novo (decisão 20), montado sobre o Badge removível.
