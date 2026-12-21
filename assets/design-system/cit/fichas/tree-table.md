# Tree Table

**Para que serve:** mostrar registros com hierarquia numa tabela, com grupos que abrem e fecham: grupos e subgrupos de atendimento, catálogo de serviços, centros de custo.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Os registros têm pai e filhos, e as colunas valem para todos os níveis (abertos, atrasados, SLA) | Lista plana → **Table** |
| A pessoa compara números entre grupos e desce no detalhe | A linha abre um detalhe diferente, não filhos → **Sheet** (a linha que expande da Table fica fora até um produto pedir) |
| | É navegação por pastas, sem colunas → árvore de navegação (não existe no DS) |

## Variantes e tamanhos

As da Table: variante (padrão `divided` aqui), densidade e zebra. Colunas de valor com o alinhamento de valores e a largura de valor, como na Table.

## Especificação

**Anatomia**

1. A **Table**, com cabeçalho e linhas.
2. A primeira coluna leva a hierarquia: o recuo por nível.
3. O botão de abrir e fechar (seta para a direita fechada, para baixo aberta).
4. O Checkbox da linha, só com a seleção ligada.
5. O nome do grupo.
6. As outras colunas, como na Table.
7. "Abrir todos" ou "Fechar todos", no cabeçalho da primeira coluna, em árvore de até 500 linhas.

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
| Espaço entre botão, Checkbox e nome | 8px | `gap-2` |
| Checkbox | 16px, o da ficha do Checkbox | `size-4` |
| "Abrir todos" e "Fechar todos" | Button `ghost` `xs`, 24px de altura, 8px depois do título da coluna | `gap-2` |
| Foco na linha | contorno de 2px, 2px para dentro | `focus-ring`, `-outline-offset-2` |

**Cores**

| Parte | Estado | Token |
|---|---|---|
| Seta | padrão | `muted-foreground` |
| Botão de abrir | hover | fundo `accent`, seta `accent-foreground` |
| Linha | foco | contorno `ring` |
| Linha | hover, zebra, selecionada | os da Table (selecionada em `--muted`) |
| Primeira coluna fixa, abaixo de 768px | padrão | fundo `--background`, opaco, com a cor da linha no hover, na zebra e na selecionada |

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
| Selecionada | Checkbox marcado, fundo `--muted` como a linha selecionada da Table |
| Alguns | Checkbox do pai com o traço, quando só parte dos filhos está marcada |

## Comportamento e teclado

Uma linha só recebe Tab (as outras pelas setas), como manda o padrão de árvore:

| Tecla | Faz |
|---|---|
| Seta para baixo e para cima | Próxima e anterior linha visível |
| Seta para a direita | Abre o grupo; se já aberto, vai ao primeiro filho |
| Seta para a esquerda | Fecha o grupo; se fechado ou folha, volta ao pai |
| Home e End | Primeira e última linha visível |
| Enter | Abre ou fecha o grupo |
| Espaço | Marca e desmarca a linha, com a seleção ligada |

Teclas dentro de um botão ou campo da célula ficam com eles. Clique na seta abre e fecha e leva o foco à linha. Os grupos abertos no início podem ser escolhidos. Abrir não carrega nada por padrão.

- **Filhos que vêm do servidor:** enquanto carregam, aparece dentro do grupo um Skeleton de uma linha; se falham, a linha mostra o erro com "Tentar novamente" (decidido em 17/12/2026).
- **Seleção com Checkbox:** marcar o pai marca os filhos; com só parte dos filhos marcada, o pai fica no estado "alguns" (decidido em 17/12/2026). Desmarcar o pai, marcado ou em "alguns", desmarca o ramo. Filhos que chegam do servidor num pai marcado já chegam marcados. O Checkbox fica fora do Tab, como o botão de abrir: pelo teclado, Espaço na linha.
- **"Abrir todos":** existe, como ação no cabeçalho da coluna da hierarquia, para árvores de até 500 linhas (decidido em 17/12/2026). Conta as linhas já conhecidas; acima de 500, a ação não aparece. Abre os grupos com filhos já conhecidos; os grupos de filhos do servidor continuam fechados, para não disparar uma carga por grupo.
- **"Fechar todos":** quando todos os grupos com filhos conhecidos estão abertos, o mesmo botão vira "Fechar todos" e fecha a árvore inteira, inclusive os grupos de filhos do servidor já abertos (decidido em 21/12/2026). Com algum grupo conhecido fechado, ele volta a ser "Abrir todos". O foco continua no botão.
- **Sem "Marcar todos" no cabeçalho, por enquanto** (decidido em 21/12/2026): marcar o pai já marca o ramo inteiro. Quem precisa marcar tudo marca os grupos do primeiro nível.

## Responsivo

- Não empilha como a Table: a hierarquia se perde no cartão. Abaixo de 768px, a tabela rola de lado, com a primeira coluna (a da hierarquia) fixa (decidido em 17/12/2026). As outras colunas não quebram o texto; a primeira quebra, para não tomar a tela.
- Botão de abrir de 24px com área de toque de 44px abaixo de 768px (decisão 18).

## Acessibilidade

- `role="treegrid"`, com `aria-level`, `aria-posinset`, `aria-setsize` e `aria-expanded` em cada linha; células com `role="gridcell"`.
- Só a linha ativa tem `tabindex="0"`; as outras, `tabindex="-1"`.
- O botão de abrir tem nome com o grupo ("Abrir Infraestrutura") e fica fora do Tab; no teclado, quem abre é a linha.
- Com a seleção ligada, a linha marcada tem `aria-selected="true"`; o Checkbox tem nome com a linha ("Selecionar Infraestrutura") e diz "alguns" (`aria-checked="mixed"`) no pai com parte dos filhos marcada.
- Nome da tabela por `aria-label`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Hierarquia na primeira coluna, alinhada à esquerda | Recuo numa coluna centralizada |
| Até 3 ou 4 níveis | Árvore de 8 níveis numa tabela |
| Abrir o primeiro grupo de propósito | Tudo aberto em árvore grande |
| "Fechar todos" para voltar à visão dos grupos | Um segundo botão "Fechar todos" ao lado do "Abrir todos" |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/tree-table.tsx`. Monta as peças da `Table` (`Table`, `TableRow`, `TableCell`), sem duplicar.
- **Props:** `data`, `getId`, `getChildren` (devolve `undefined` para os filhos que ainda vêm do servidor), `getRowLabel` (nome da linha para os botões), `columns` (cada uma com `id`, `header`, `cell`, `numeric` e `valueWidth`), `aria-label`, `expanded` e `onExpandedChange` (controlado), `defaultExpanded` (não controlado), `selectable`, `selected`, `defaultSelected`, `onSelectedChange` e `labels` (`expand`, `collapse`, `loading`, `loadError`, `retry`, `loaded`, `select`, `expandAll`, `collapseAll`).
- **Filhos do servidor:** `hasChildren` (a linha tem filhos no servidor) e `loadChildren` (busca os filhos ao abrir; devolve uma promessa). Os que chegam ficam guardados na tabela. Enquanto carrega, uma linha dentro do grupo com o Skeleton de uma linha (depois dos 300ms do padrão Loading State) e o grupo com `aria-busy`; se falha, a mesma linha mostra "Não foi possível carregar os itens." e o botão "Tentar novamente" (fora do Tab; pelo teclado, Enter na linha). A linha anda pelas setas como as outras; se o foco estava nela quando a carga termina, ele vai ao primeiro filho (ou ao grupo, sem filhos). O leitor de tela ouve o início, o erro e o fim da carga (`useAnnouncer` do Live Region). Sem filhos na resposta, o grupo vira folha.
- **Seleção:** `selectable` liga o Checkbox; `selected` e `onSelectedChange` (controlado) ou `defaultSelected` (não controlado), com os ids marcados. O pai entra na lista quando todos os filhos estão marcados. Textos em `labels.select` ("Selecionar {nome}").
- **"Abrir todos":** aparece sozinho no cabeçalho da primeira coluna com até `TREE_TABLE_EXPAND_ALL_LIMIT` (500) linhas conhecidas e algum grupo; muda o `expanded` pelo `onExpandedChange`. Texto em `labels.expandAll` ("Abrir todos"). Com todos os grupos conhecidos abertos, o mesmo botão fecha tudo (`expanded` vazio) e mostra `labels.collapseAll` ("Fechar todos"); o botão marca `data-state` com `expanded` ou `collapsed` (decidido em 21/12/2026). Não há "Marcar todos" no cabeçalho (decidido em 21/12/2026).
- **Abaixo de 768px:** a primeira coluna fica fixa (`sticky`) enquanto o contêiner da Table rola de lado; o fundo da célula fixa segue a linha no hover, na zebra e na selecionada.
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

<TreeTable
  aria-label="Centros de custo"
  data={centros}
  getId={(c) => c.id}
  getChildren={(c) => c.filhos}
  hasChildren={(c) => c.temFilhos}
  loadChildren={(c) => api.subcentros(c.id)}
  getRowLabel={(c) => c.nome}
  columns={colunas}
/>

<TreeTable
  aria-label="Catálogo de serviços"
  data={catalogo}
  getId={(s) => s.id}
  getChildren={(s) => s.filhos}
  getRowLabel={(s) => s.nome}
  columns={colunas}
  selectable
  selected={marcados}
  onSelectedChange={setMarcados}
/>
```

## O que muda no código

Nada pendente.
