# Tree Table

**Para que serve:** mostrar registros com hierarquia numa tabela, com grupos que abrem e fecham: grupos e subgrupos de atendimento, catálogo de serviços, centros de custo.
**Status:** `beta` · **Código:** `registry/cit/ui/tree-table.tsx` (monta a `Table`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Os registros têm pai e filhos, e as colunas valem para todos os níveis (abertos, atrasados, SLA) | Lista plana → **Table** |
| A pessoa compara números entre grupos e desce no detalhe | A linha abre um detalhe diferente, não filhos → linha que expande da Table (decisão 13, a desenhar) ou **Sheet** |
| | É navegação por pastas, sem colunas → árvore de navegação (não existe no DS) |

## Anatomia

A Table do @cit com a primeira coluna levando a hierarquia: recuo de 24px por nível, o botão de abrir e fechar (seta para a direita fechada, para baixo aberta) e o nome. Folhas têm o espaço do botão vazio, para o texto alinhar.

## Variantes e tamanhos

As da Table: `variant` (padrão `divided` aqui), `density`, `striped`. Colunas de valor com `numeric` e `valueWidth`, como na Table.

## Conteúdo

- **Primeira coluna:** o nome do grupo, alinhada à esquerda (o recuo só se lê assim). As outras seguem a regra da Table (centralizadas; valores alinhados à direita num bloco centralizado).
- Totais do pai somam os filhos, quando faz sentido; o componente não soma.
- **Textos por prop** (ADR-0014): `labels.expand` e `labels.collapse` ("Abrir Suporte N1", "Fechar Suporte N1"), com o nome de `getRowLabel`.

## Estados

| Estado | Como fica |
|---|---|
| Fechado | Seta para a direita; filhos fora da tela |
| Aberto | Seta para baixo; filhos logo abaixo, recuados |
| Foco na linha | Contorno de 2px na cor `--ring`, por dentro da linha |
| Hover | O da Table |
| Carregando, vazio, erro | Os da Table (`TableSkeleton`, `TableStateRow`) |

## Comportamento e teclado

Uma linha só recebe Tab (as outras pelas setas), como manda o padrão de árvore:

| Tecla | Faz |
|---|---|
| Seta para baixo e para cima | Próxima e anterior linha visível |
| Seta para a direita | Abre o grupo; se já aberto, vai ao primeiro filho |
| Seta para a esquerda | Fecha o grupo; se fechado ou folha, volta ao pai |
| Home e End | Primeira e última linha visível |
| Enter | Abre ou fecha o grupo |

Clique na seta abre e fecha. Abrir não carrega nada por padrão; filhos que vêm do servidor **ficam a decidir pela UX** (carregando dentro da linha).

## Responsivo

- Não empilha como a Table: a hierarquia se perde no cartão. Abaixo de 768px, priorize colunas (regra "sem rolagem horizontal" da Table) e use `compact`.
- Botão de abrir de 24px com área de toque de 44px abaixo de 768px (decisão 18).

## Acessibilidade

- `role="treegrid"`, com `aria-level`, `aria-posinset`, `aria-setsize` e `aria-expanded` em cada linha.
- O botão de abrir tem nome com o grupo ("Abrir Infraestrutura"); no teclado, quem abre é a linha.
- Nome da tabela por `aria-label`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Hierarquia na primeira coluna, alinhada à esquerda | Recuo numa coluna centralizada |
| Até 3 ou 4 níveis | Árvore de 8 níveis numa tabela |
| Abrir o primeiro grupo de propósito (`defaultExpanded`) | Tudo aberto em árvore grande |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as da Table; recuo de 24px por nível; botão de 24px com seta de 16px; 8px entre botão e nome.

## O que muda no código

- Componente novo, sobre as peças da Table (sem duplicar).
- **Foco por dentro da linha** (2px para dentro), e não afastado 2px como a decisão 18: por fora, o contêiner rolável da Table corta as bordas. *A decidir pela UX.*
- **A decidir pela UX:** comportamento abaixo de 768px (hoje não empilha); filhos carregados do servidor; seleção com Checkbox em árvore (marcar o pai marca os filhos?); "abrir todos".
