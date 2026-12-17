# Tree Table

**Para que serve:** mostrar registros com hierarquia numa tabela, com grupos que abrem e fecham: grupos e subgrupos de atendimento, catálogo de serviços, centros de custo.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Os registros têm pai e filhos, e as colunas valem para todos os níveis (abertos, atrasados, SLA) | Lista plana → **Table** |
| A pessoa compara números entre grupos e desce no detalhe | A linha abre um detalhe diferente, não filhos → linha que expande da Table (decisão 13, a desenhar) ou **Sheet** |
| | É navegação por pastas, sem colunas → árvore de navegação (não existe no DS) |

## Variantes e tamanhos

As da Table: variante (padrão `divided` aqui), densidade e zebra. Colunas de valor com o alinhamento de valores e a largura de valor, como na Table.

## Especificação

**Anatomia**

1. A **Table**, com cabeçalho e linhas.
2. A primeira coluna leva a hierarquia: o recuo por nível.
3. O botão de abrir e fechar (seta para a direita fechada, para baixo aberta).
4. O nome do grupo.
5. As outras colunas, como na Table.

Folhas têm o espaço do botão vazio, para o texto alinhar.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Linhas, células e cabeçalho | os da Table | ficha da Table |
| Recuo por nível | 24px (o primeiro nível sem recuo) | código |
| Botão de abrir | 24px, cantos de 8px | `size-6`, `rounded-md` |
| Área de toque do botão, abaixo de 768px | 44px, sem mudar o desenho | `touch-target` (decisão 18) |
| Seta | 16px; gira 90° ao abrir | `size-4`, `rotate-90` |
| Espaço vazio das folhas | 24px | `size-6` |
| Espaço entre botão e nome | 8px | `gap-2` |
| Foco na linha | contorno de 2px, 2px para dentro | `focus-ring`, `-outline-offset-2` |

**Cores**

| Parte | Estado | Token |
|---|---|---|
| Seta | padrão | `muted-foreground` |
| Botão de abrir | hover | fundo `accent`, seta `accent-foreground` |
| Linha | foco | contorno `ring` |
| Linha | hover, zebra | os da Table |

**Tipografia**

- A da Table (célula em `text-body`, 14px). Cabeçalho e células da primeira coluna alinhados ao início.

## Conteúdo

- **Primeira coluna:** o nome do grupo, alinhada à esquerda (o recuo só se lê assim). As outras seguem a regra da Table (centralizadas; valores alinhados à direita num bloco centralizado).
- Totais do pai somam os filhos, quando faz sentido; o componente não soma.
- **Textos configuráveis** (ADR-0014): o nome do botão de abrir e o de fechar ("Abrir Suporte N1", "Fechar Suporte N1"), com o nome da linha.

## Estados

| Estado | Como fica |
|---|---|
| Fechado | Seta para a direita; filhos fora da tela |
| Aberto | Seta para baixo; filhos logo abaixo, recuados |
| Foco na linha | Contorno de 2px na cor `--ring`, 2px para dentro da linha, para o contêiner rolável não cortar a borda (decidido em 17/12/2026; vale só aqui e na Table rolável) |
| Hover | O da Table |
| Carregando, vazio, erro | Os da Table (Skeleton de tabela e linha de estado) |
| Filhos carregando | Skeleton de uma linha dentro do grupo |
| Erro nos filhos | Erro na linha, com "Tentar novamente" |

## Comportamento e teclado

Uma linha só recebe Tab (as outras pelas setas), como manda o padrão de árvore:

| Tecla | Faz |
|---|---|
| Seta para baixo e para cima | Próxima e anterior linha visível |
| Seta para a direita | Abre o grupo; se já aberto, vai ao primeiro filho |
| Seta para a esquerda | Fecha o grupo; se fechado ou folha, volta ao pai |
| Home e End | Primeira e última linha visível |
| Enter | Abre ou fecha o grupo |

Teclas dentro de um botão ou campo da célula ficam com eles. Clique na seta abre e fecha e leva o foco à linha. Os grupos abertos no início podem ser escolhidos. Abrir não carrega nada por padrão.

- **Filhos que vêm do servidor:** enquanto carregam, aparece dentro do grupo um Skeleton de uma linha; se falham, a linha mostra o erro com "Tentar novamente" (decidido em 17/12/2026).
- **Seleção com Checkbox:** marcar o pai marca os filhos; com só parte dos filhos marcada, o pai fica no estado "alguns" (decidido em 17/12/2026).
- **"Abrir todos":** existe, como ação no cabeçalho da coluna da hierarquia, para árvores de até 500 linhas (decidido em 17/12/2026).

## Responsivo

- Não empilha como a Table: a hierarquia se perde no cartão. Abaixo de 768px, a tabela rola de lado, com a primeira coluna (a da hierarquia) fixa (decidido em 17/12/2026).
- Botão de abrir de 24px com área de toque de 44px abaixo de 768px (decisão 18).

## Acessibilidade

- `role="treegrid"`, com `aria-level`, `aria-posinset`, `aria-setsize` e `aria-expanded` em cada linha; células com `role="gridcell"`.
- Só a linha ativa tem `tabindex="0"`; as outras, `tabindex="-1"`.
- O botão de abrir tem nome com o grupo ("Abrir Infraestrutura") e fica fora do Tab; no teclado, quem abre é a linha.
- Nome da tabela por `aria-label`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Hierarquia na primeira coluna, alinhada à esquerda | Recuo numa coluna centralizada |
| Até 3 ou 4 níveis | Árvore de 8 níveis numa tabela |
| Abrir o primeiro grupo de propósito | Tudo aberto em árvore grande |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/tree-table.tsx`. Monta as peças da `Table` (`Table`, `TableRow`, `TableCell`), sem duplicar.
- **Props:** `data`, `getId`, `getChildren`, `getRowLabel` (nome da linha para os botões), `columns` (cada uma com `id`, `header`, `cell`, `numeric` e `valueWidth`), `aria-label`, `expanded` e `onExpandedChange` (controlado), `defaultExpanded` (não controlado) e `labels` (`expand`, `collapse`).
- As da Table passam direto: `variant` (padrão `divided`), `density`, `striped`.
- Carregando, vazio e erro: `TableSkeleton` e `TableStateRow`.
- Exemplo:

```tsx
<TreeTable
  aria-label="Grupos de atendimento"
  data={grupos}
  getId={(g) => g.id}
  getChildren={(g) => g.filhos}
  getRowLabel={(g) => g.nome}
  columns={colunas}
  defaultExpanded={["n1"]}
/>
```

## O que muda no código

- Componente novo, sobre as peças da Table (sem duplicar).
- **Foco por dentro da linha** (2px para dentro), e não afastado 2px como a decisão 18: por fora, o contêiner rolável da Table corta as bordas. Confirmado em 17/12/2026, só na Tree Table e na Table rolável.
- **Abaixo de 768px:** falta a rolagem de lado com a primeira coluna fixa.
- **Filhos do servidor:** falta o carregamento dentro do grupo (Skeleton de uma linha) e o erro na linha com "Tentar novamente".
- **Seleção em árvore:** falta o Checkbox em que marcar o pai marca os filhos, com o estado "alguns" no pai.
- **"Abrir todos":** falta a ação no cabeçalho da coluna, limitada a árvores de até 500 linhas.
