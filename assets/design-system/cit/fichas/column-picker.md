# Column Picker

**Para que serve:** deixar a pessoa escolher quais colunas aparecem numa tabela e em que ordem.
**Status:** `beta` · **Código:** `registry/cit/ui/column-picker.tsx` (`ColumnPicker` e o hook `useColumnPicker`; monta `Popover`, `Checkbox` e `Button`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Listagem com muitas colunas possíveis e públicos que usam colunas diferentes | A tabela tem poucas colunas, todas essenciais → não ponha |
| A pessoa precisa de uma coluna que o padrão esconde (regra "priorizar" da Table) | É filtrar linhas → filtros acima da tabela |
| | É trocar a densidade → `density` da Table |

## Anatomia

Botão Secundário `sm` "Colunas", com ícone, acima da tabela à direita. Abre um Popover com o título, uma linha de apoio e a lista: em cada coluna, o Checkbox com o nome e os botões de subir e descer (ícone com tooltip). "Restaurar padrão" no rodapé, quando há padrão.

## Variantes e tamanhos

Uma só. O gatilho pode ser trocado (`trigger`).

## Conteúdo

- Nomes iguais aos cabeçalhos da tabela.
- **Coluna travada** (`locked`): a que identifica o registro. Fica visível e no lugar, com o Checkbox desabilitado.
- **A última coluna visível** não se esconde: a tabela nunca fica vazia.
- **Textos por prop** (ADR-0014): `labels.trigger`, `title`, `description`, `moveUp`, `moveDown`, `moveUpShort`, `moveDownShort`, `moved`, `reset`.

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
- Arrastar para reordenar não existe: subir e descer servem ao teclado e ao toque.

## Responsivo

- Botões de 24px com área de toque de 44px abaixo de 768px (decisão 18).
- No celular, a tabela empilha (ficha da Table) e o Column Picker escolhe os campos do cartão.

## Acessibilidade

- Botões de mover com nome completo ("Mover Prioridade para cima") e tooltip curto.
- Anúncio da nova posição numa região `status`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Número do chamado travado como primeira coluna | Deixar esconder a coluna que identifica o registro |
| "Restaurar padrão" | Obrigar a desmarcar tudo à mão para voltar |
| Subir e descer com teclado | Só arrastar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: Popover de 320px, lista com no máximo 320px de altura e rolagem; linhas com 8px de espaço; botões `icon-xs` (24px) `ghost`.

## O que muda no código

- Componente novo. A Table não tinha configuração de colunas; o estado fica no app (`useColumnPicker`), e a Table recebe só as colunas visíveis.
- **A decidir pela UX:** guardar a escolha da pessoa (por usuário, por tela); arrastar como atalho no computador; o rótulo do "Restaurar padrão".
