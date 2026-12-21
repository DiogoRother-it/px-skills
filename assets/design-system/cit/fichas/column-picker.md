# Column Picker

**Para que serve:** deixar a pessoa escolher quais colunas aparecem numa tabela e em que ordem.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Listagem com muitas colunas possíveis e públicos que usam colunas diferentes | A tabela tem poucas colunas, todas essenciais → não ponha |
| A pessoa precisa de uma coluna que o padrão esconde (regra "priorizar" da Table) | É filtrar linhas → filtros acima da tabela |
| | É trocar a densidade → densidade da Table |

## Variantes e tamanhos

Uma só. O gatilho pode ser trocado por outro.

## Especificação

**Anatomia**

1. Gatilho: botão Secundário `sm` "Colunas", com ícone de colunas, acima da tabela à direita.
2. Popover, alinhado ao fim do gatilho.
3. Cabeçalho do Popover: título e uma linha de apoio, com divisória embaixo.
4. A lista: em cada coluna, o Checkbox com o nome.
5. Os botões de subir e descer da coluna (ícone com tooltip).
6. Rodapé com "Restaurar padrão", quando há padrão, com divisória em cima.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Largura do Popover | 320px, sem preenchimento próprio | `w-80`, `p-0` |
| Cabeçalho | 16px de preenchimento, divisória de 1px embaixo | `p-4`, `border-b` |
| Lista | até 320px de altura, com rolagem; 8px de preenchimento | `max-h-80`, `p-2` |
| Linha da coluna | 8px nas laterais, 4px em cima e embaixo, cantos de 8px; 8px entre as partes | `px-2`, `py-1`, `rounded-md`, `gap-2` |
| Checkbox e nome | 8px entre eles, 4px a mais em cima e embaixo | `gap-2`, `py-1` |
| Botões de subir e descer | 24px, `ghost` | Button `icon-xs` |
| Área de toque dos botões, abaixo de 768px | 44px | decisão 18 |
| Rodapé | 8px de preenchimento, divisória de 1px em cima, botão alinhado ao fim | `p-2`, `border-t` |
| "Restaurar padrão" | Button `ghost` `sm` | código |

**Cores**

| Parte | Estado | Token |
|---|---|---|
| Linha da coluna | hover | fundo `muted` a 50% |
| Nome da coluna | padrão | a cor do texto do Popover |
| Nome da coluna | travada | `muted-foreground` |
| Divisórias | | `border` |
| Popover, Checkbox e botões | todos | os das fichas de cada um |

**Tipografia**

- Nome da coluna: `text-body` (14px), cortado com reticências quando não cabe.
- Título e linha de apoio: os do Popover.

## Conteúdo

- Nomes iguais aos cabeçalhos da tabela.
- **Coluna travada** (`locked`): a que identifica o registro. Fica visível e no lugar, com o Checkbox desabilitado. As outras não passam por cima dela.
- **A última coluna visível** não se esconde: a tabela nunca fica vazia.
- **Textos configuráveis** (ADR-0014): o gatilho ("Colunas"), o título ("Colunas da tabela"), a linha de apoio, o nome completo e o curto (tooltip) de subir e de descer, o anúncio da nova posição e "Restaurar padrão". O rótulo padrão do botão de voltar é "Restaurar padrão" (decidido em 17/12/2026).

## Estados

| Estado | Como fica |
|---|---|
| Marcada | Coluna visível |
| Desmarcada | Coluna escondida |
| Travada | Checkbox desabilitado em cores (decisão 18), nome em `muted-foreground`, sem mover |
| Mover na ponta | Botão desabilitado em cores |

## Comportamento e teclado

- Tab passa por Checkbox, subir e descer de cada coluna. Espaço marca; Enter ou Espaço movem.
- Depois de mover, o foco segue a coluna; se o botão usado ficou desabilitado (chegou na ponta), vai para o outro botão da mesma coluna. O leitor de tela ouve "Prazo na posição 2 de 7".
- A mudança vale na hora, sem "Aplicar".
- Esc fecha e devolve o foco ao botão "Colunas" (Popover).
- No computador, arrastar reordena, como atalho; subir e descer continuam valendo e servem ao teclado e ao toque (decidido em 17/12/2026).
- A escolha fica guardada por pessoa e por tela, no navegador. O produto pode levar a escolha para a conta da pessoa (decidido em 17/12/2026).

## Responsivo

- Botões de 24px com área de toque de 44px abaixo de 768px (decisão 18).
- No celular, a tabela empilha (ficha da Table) e o Column Picker escolhe os campos do cartão.

## Acessibilidade

- Botões de mover com nome completo no `aria-label` ("Mover Prioridade para cima") e tooltip curto.
- Anúncio da nova posição numa região `role="status"`, só para o leitor de tela.
- O nome da coluna é o `label` do Checkbox: clicar no nome marca.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Número do chamado travado como primeira coluna | Deixar esconder a coluna que identifica o registro |
| "Restaurar padrão" | Obrigar a desmarcar tudo à mão para voltar |
| Subir e descer com teclado | Só arrastar |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/column-picker.tsx`, com `ColumnPicker` e o hook `useColumnPicker`. Monta `Popover`, `Checkbox` e `Button`.
- **Props do `ColumnPicker`:** `columns` (cada uma com `id`, `label`, `visible` e `locked`), `onColumnsChange`, `defaultColumns` (com ela, aparece o "Restaurar padrão"), `trigger` (troca o gatilho), `labels` (`trigger`, `title`, `description`, `moveUp`, `moveDown`, `moveUpShort`, `moveDownShort`, `moved`, `reset`) e `className` (no conteúdo do Popover).
- **`useColumnPicker(defaultColumns, { storageKey, storage })`** devolve `columns`, `setColumns`, `visible` (as visíveis, na ordem), `reset` e `pickerProps`. O estado fica no app, e a Table recebe só as colunas visíveis.
- **Guardar a escolha:** com `storageKey` (uma chave por pessoa e por tela, como `colunas:${usuario.id}:fila-de-chamados`), a ordem e as colunas à vista ficam no `localStorage`. Para levar à conta da pessoa, passe `storage` com `load` e `save`. Coluna nova entra no fim; coluna que saiu do padrão some; a `locked` volta ao lugar e fica à vista.
- **Arrastar:** cada linha que não é `locked` arrasta para reordenar (atalho do computador), com o mesmo anúncio de posição de subir e descer.
- Exemplo:

```tsx
const picker = useColumnPicker(COLUNAS)
<ColumnPicker {...picker.pickerProps} />
{picker.visible.map((c) => <TableHead key={c.id}>{c.label}</TableHead>)}
```

## O que muda no código

Nada pendente.
