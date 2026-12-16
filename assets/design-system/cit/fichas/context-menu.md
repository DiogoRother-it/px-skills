# Context Menu

**Para que serve:** atalho pelo botão direito (ou pressão longa no toque) para as ações de um item, repetindo ações que já estão visíveis em outro lugar.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/context-menu.tsx` (mesmo desenho do `registry/cit/ui/dropdown-menu.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Atalho para as ações de uma linha da tabela que já estão no "…" da mesma linha: o botão direito no chamado 4821 mostra Atribuir a mim, Duplicar, Encerrar | A ação só existiria no botão direito → **Dropdown Menu** no "…" ou um **Button** visível (Guia 4) |
| Atalho para as ações de um card ou de um anexo que já têm botão próprio | É a lista de ações principal do item → **Dropdown Menu** (Guia 4) |
| Telas de uso intenso, onde a pessoa ganha tempo sem levar o ponteiro até o "…" | São 2 a 5 ações que devem ficar visíveis → **Button Group** (Guia 4) |
| | É atalho de comandos e navegação → **Command** (Guia 1) |
| | É ir para outra página → **Link** (Guia 5) |

**Nunca o único caminho para uma ação** (Guia 4). Quem não sabe do botão direito, quem usa o toque e quem usa o teclado não encontram o menu.

**Parecidos:** Guia 4 (ações agrupadas). A ficha do **Dropdown Menu** traz os itens, o conteúdo e os estados, que valem igual aqui.

## Qual usar (Guia 4)

| Situação | Use |
|---|---|
| 2 a 5 ações relacionadas, todas visíveis | Button Group |
| Uma ação principal frequente com variações dela (Salvar / Salvar e novo) | Split Button |
| Lista de ações sobre um item (botão "…" na linha ou "Ações" no cabeçalho) | Dropdown Menu |
| Atalho pelo botão direito | **Context Menu**, sempre repetindo ações que já estão visíveis em outro lugar |

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Área que abre o menu | `ContextMenuTrigger`, composto com a linha ou o card pelo `render` | Sim |
| Menu | `ContextMenuContent` | Sim |
| Itens | `ContextMenuItem` e os demais, os mesmos do Dropdown Menu | Sim |

## Variantes

O menu não tem variante. Os itens são os do Dropdown Menu, com o prefixo `ContextMenu`:

| Item | Nome no código | Quando usar |
|---|---|---|
| Ação | `ContextMenuItem`, `variant="default"` | Toda ação comum |
| Ação de perigo | `ContextMenuItem`, `variant="destructive"` | Excluir, Remover. **Sempre por último, depois de um separador** |
| Liga e desliga | `ContextMenuCheckboxItem` | Só em menu de exibição (decisão da UX, 2026-11-26) |
| Um entre vários | `ContextMenuRadioGroup` e `ContextMenuRadioItem` | Só em menu de exibição (decisão da UX, 2026-11-26) |
| Submenu | `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` | Um grupo da mesma família ("Mover para"). Um nível só |
| Rótulo de grupo | `ContextMenuLabel`, **sempre dentro de** `ContextMenuGroup` | Nomear grupos de natureza diferente |
| Separador | `ContextMenuSeparator` | Entre grupos e antes do item de perigo |
| Atalho | `ContextMenuShortcut` | O atalho de teclado da ação, à direita |

**Recuo** (`inset`): alinha um item sem ícone com os que têm ícone ou marca.

## Tamanhos

Um só, o mesmo do Dropdown Menu: no mínimo 128px de largura, cresce com o rótulo mais longo e rola quando passa do espaço da tela.

## Conteúdo

- **Os mesmos itens, na mesma ordem e com os mesmos rótulos do "…" da mesma linha.** A pessoa aprende um menu e reconhece o outro.
- Pode mostrar menos itens que o "…", nunca mais. Se o botão direito mostra só parte das ações: **A decidir pela UX**.
- **Rótulo com verbo**, curto: "Atribuir a mim", "Duplicar", "Encerrar chamado".
- Ícone de 16px à esquerda, em cinza; no perigo, na cor de erro. Ou todos os itens do grupo têm ícone, ou nenhum.
- Ação que pede mais informação termina com reticências: "Mover para…".
- **Ordem:** as mais usadas em cima; o perigo por último, depois de um separador.
- Até 7 itens sem grupos, como no Dropdown Menu.

## Posição

- O menu nasce com o canto superior esquerdo **no ponteiro**, sem distância. Sem espaço, vira para o lado que cabe.
- O submenu abre à direita do item.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Só a área, sem marca nenhuma de que tem menu | Padrão |
| Aberto | Menu com sombra no ponteiro. Se a linha da tabela fica destacada enquanto ele está aberto, como no "…": **A decidir pela UX** | Botão direito ou pressão longa |
| Item em foco | Fundo `accent` | Ponteiro em cima ou setas do teclado |
| Item de perigo em foco | Fundo na cor de erro a 10% (20% no escuro) | Ponteiro ou teclado |
| Item desabilitado | Texto e ícone em `--disabled-text`, sem opacidade (decisão 18), sem clique | A ação não vale para este item, e o motivo é óbvio |
| Item marcado | Check (liga e desliga) ou ponto (um entre vários) à esquerda | Opção ativa |
| Submenu aberto | O item que abriu fica com fundo `accent` | Submenu à vista |

**Desabilitado ou sumir?** A mesma regra do Dropdown Menu, e o mesmo resultado nos dois menus: o que aparece desabilitado no "…" aparece desabilitado aqui.

## Comportamento

- **Abre** com o botão direito sobre a área e, no toque, com pressão longa de meio segundo (padrão do Base UI).
- **Substitui o menu do navegador** só na área do gatilho. Fora dela, o botão direito continua o do navegador.
- **Dentro do menu, o teclado** é o do Dropdown Menu: setas passam pelos itens, seta para a direita abre o submenu e para a esquerda volta, primeira letra pula para o item, Enter aciona.
- **Fecha** ao escolher um item, com Esc ou clicando fora.
- **Ao escolher,** o retorno vem fora do menu: carregamento na linha e toast no fim (Guia 8). Perigo abre o **Alert Dialog**.
- Um menu aberto por vez. Abrir o botão direito em outra linha fecha o anterior.
- **Seleção em lote:** se o botão direito numa linha marcada age sobre todas as marcadas ou só sobre ela: **A decidir pela UX**.

## Responsivo

- No toque, abre por pressão longa. É mais um motivo para nunca ser o único caminho.
- No celular, submenu: evite.
- Abaixo de 768px, cada item tem no mínimo 44px de altura, a área de toque da decisão 18 (as mesmas classes do Dropdown Menu).
- Sem painel vindo de baixo: o Drawer saiu do DS (decisão 10).

## Acessibilidade

- **O teclado não tem caminho garantido** para abrir o Context Menu. Por isso toda ação dele tem de estar no "…" ou num botão visível, que o teclado e o leitor de tela alcançam.
- Dentro do menu, o leitor de tela anuncia cada item como item de menu, com o estado de marcado quando houver.
- O item de perigo não depende só da cor: o rótulo diz a ação ("Excluir chamado").
- Foco sempre visível no item.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Os mesmos itens do "…" no botão direito da linha | Um menu diferente em cada um |
| Encerrar no "…" e no botão direito | Encerrar só no botão direito |
| Editar, Duplicar, separador, Excluir | Excluir no meio, ou primeiro |
| Excluir abrindo o Alert Dialog | Excluir que apaga direto, ao clicar |
| `ContextMenuLabel` dentro de `ContextMenuGroup` | Rótulo solto, que derruba a tela |
| Botão direito só na linha da tabela | Botão direito na tela inteira, escondendo o menu do navegador |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as mesmas classes do Dropdown Menu. Menu com largura mínima de 128px, no ponteiro (sem distância), 4px de espaço interno, borda, fundo `popover`, sombra `shadow-priority` e cantos `rounded-md`. Item com 8px nos dois eixos, texto de 14px, ícone de 16px em `muted-foreground`, 8px entre ícone e rótulo; recuado começa a 32px. Separador de 1px em `border`, com 4px acima e abaixo. Atalho em 12px, cinza, à direita. Rótulo de grupo em 14px peso 500. Desabilitado com o texto e o ícone em `--disabled-text`, sem opacidade. Submenu a 3px acima do item, à direita.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Status `beta`:** deixou de ser cópia do `@shadcn/context-menu` e passou ao Base UI com as classes do Dropdown Menu. Com esta ficha, pode subir para `stable`.
- **Sem entrada na documentação:** o Context Menu está fora até da lista de pendentes. A documentação antiga usa "menu contextual" para as ações por linha da tabela (`ds-patterns.md` e entrada da Table). Pela regra, o "…" é Dropdown Menu e o Context Menu é só o atalho do botão direito. Trocar o termo.
- **Rótulo fora de grupo:** o `ContextMenuLabel` solto derruba a tela ("MenuGroupContext is missing"), como o `DropdownMenuLabel`. Avaliar um aviso no desenvolvimento ou aceitar o rótulo solto.
- **Mesmos itens nos dois menus:** depende de quem monta repetir os itens à mão. Vale uma lista de ações única que alimente o "…" e o botão direito da mesma linha.
- **Item bloqueado** sem como mostrar o motivo, como no Dropdown Menu.
- **Exemplo da vitrine:** "Copiar", "Recortar" e "Colar" numa área tracejada, sem o "…" equivalente. Trocar por uma linha de tabela do ITSM com as mesmas ações do "…".
