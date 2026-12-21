# Context Menu

**Para que serve:** atalho pelo botão direito (ou pressão longa no toque) para as ações de um item, repetindo ações que já estão visíveis em outro lugar.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha (mesmo desenho do Dropdown Menu)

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

## Variantes

O menu não tem variante. Os itens são os do Dropdown Menu:

| Item | Identificador | Quando usar |
|---|---|---|
| Ação | item, `default` | Toda ação comum |
| Ação de perigo | item, `destructive` | Excluir, Remover. **Sempre por último, depois de um separador** |
| Liga e desliga | item de marcar | Só em menu de exibição (decisão da UX, 2026-11-26) |
| Um entre vários | grupo de escolha e item de escolha | Só em menu de exibição (decisão da UX, 2026-11-26) |
| Submenu | item que abre submenu e o submenu | Um grupo da mesma família ("Mover para"). Um nível só |
| Rótulo de grupo | rótulo, **sempre dentro de** um grupo | Nomear grupos de natureza diferente |
| Separador | separador | Entre grupos e antes do item de perigo |
| Atalho | atalho | O atalho de teclado da ação, à direita |

**Recuo** (`inset`): alinha um item sem ícone com os que têm ícone ou marca.

## Tamanhos

Um só, o mesmo do Dropdown Menu: no mínimo 128px de largura, cresce com o rótulo mais longo e rola quando passa do espaço da tela.

## Especificação

**Anatomia**

| Parte | Obrigatória |
|---|---|
| 1. Área que abre o menu: a própria linha, o card ou o anexo | Sim |
| 2. Contêiner do menu | Sim |
| 3. Itens: os mesmos do Dropdown Menu (ícone, rótulo, atalho, marca, seta do submenu) | Sim |
| 4. Rótulo de grupo e separador | Não |
| 5. Submenu | Não |

**Medidas:** as mesmas do Dropdown Menu, com duas diferenças de posição.

| Parte | Medida | Origem no código |
|---|---|---|
| Contêiner | largura mínima 128px; altura máxima o espaço livre da tela, com rolagem; 4px de espaço interno; borda de 1px; raio 8px | `min-w-[8rem]`, `max-h-(--available-height)`, `p-1`, `border`, `rounded-md` (`--radius`) |
| Posição do menu | canto superior esquerdo no ponteiro, distância 0 | embaixo, alinhado ao início, sem distância |
| Posição do submenu | à direita do item, sem distância, 3px acima do item | à direita, deslocamento de alinhamento -3px |
| Item | padding de 8px nos dois eixos, raio 4px, 8px entre ícone e rótulo; abaixo de 768px, altura mínima 44px | `px-2 py-2`, `rounded-sm`, `gap-2`, `min-h-11` |
| Item recuado, de marcar e de escolha | começa a 32px; marca a 8px da borda, numa caixa de 14px; check de 16px, ponto de 8px | `ps-8`, `start-2`, `size-3.5`, `size-4`, `size-2` |
| Ícone e seta do submenu | 16px | `size-4` |
| Separador | 1px, 4px acima e abaixo | `h-px`, `my-1` |

**Cores por parte e estado** (fundo / texto)

| Parte | Padrão | Em foco | Desabilitado |
|---|---|---|---|
| Contêiner | `--popover` / `--popover-foreground`; borda `--border`; sombra `--shadow-priority` | não se aplica | não se aplica |
| Item `default` | transparente / herdado; ícone `--muted-foreground` | `--accent` / `--accent-foreground` | transparente / `--disabled-text`, ícone também |
| Item `destructive` | transparente / `--destructive-ink`; ícone `--destructive-ink` (corrigido em 21/12/2026: o `--destructive` dava 4,1:1 com foco no claro e 2,9:1 no escuro) | `--destructive` a 10% (20% no escuro) / `--destructive-ink`; no mínimo 5,2:1 nas duas marcas, no claro e no escuro | transparente / `--disabled-text` |
| Item que abre submenu | transparente / herdado | `--accent` / `--accent-foreground`, também com o submenu aberto | igual ao padrão (transparente / herdado, seta em `--muted-foreground`): o código não dá cor de desabilitado ao gatilho; o submenu não abre (decidido em 21/12/2026) |
| Separador | `--border` | não se aplica | não se aplica |
| Atalho | texto `--muted-foreground` | não se aplica | não se aplica |

**Item bloqueado** (decidido em 21/12/2026): as cores do desabilitado, também em foco, com o fundo `--accent` do foco, como no Dropdown Menu.

**Tipografia:** item em `text-body` (14/20px, peso 400); rótulo de grupo em `text-label` (14/20px, peso 500); atalho em 12/16px peso 400 (`text-body-sm`), com letras espaçadas.

**Movimento e camada:** aparece com esmaecimento e leve zoom (95%). A camada é o token `--z-overlay`. Duração `--duration-fast`, curva `--ease-enter` ao abrir e `--ease-exit` ao fechar, como o Dropdown Menu.

**Tempo:** pressão longa de meio segundo para abrir no toque.

## Conteúdo

- **Os mesmos itens, na mesma ordem e com os mesmos rótulos do "…" da mesma linha.** A pessoa aprende um menu e reconhece o outro.
- Pode mostrar menos itens que o "…", nunca mais (decidido em 17/12/2026).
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
| Aberto | Menu com sombra no ponteiro. A linha da tabela fica destacada enquanto ele está aberto, como no "…" (decidido em 17/12/2026) | Botão direito ou pressão longa |
| Item em foco | Fundo `accent` | Ponteiro em cima ou setas do teclado |
| Item de perigo em foco | Fundo na cor de erro a 10% (20% no escuro) | Ponteiro ou teclado |
| Item desabilitado | Texto e ícone em `--disabled-text`, sem opacidade (decisão 18), sem clique | A ação não vale para este item, e o motivo é óbvio |
| Item bloqueado | Igual ao desabilitado, mas alcançável pelas setas e pelo ponteiro; um Tooltip mostra o motivo; não executa a ação (decidido em 21/12/2026) | A ação não vale agora, e o motivo não é óbvio |
| Item marcado | Check (liga e desliga) ou ponto (um entre vários) à esquerda | Opção ativa |
| Submenu aberto | O item que abriu fica com fundo `accent` | Submenu à vista |

**Desabilitado ou sumir?** A mesma regra do Dropdown Menu, e o mesmo resultado nos dois menus: o que aparece desabilitado no "…" aparece desabilitado aqui, e o que aparece bloqueado, com o motivo, aparece bloqueado aqui com o mesmo motivo (decidido em 21/12/2026).

## Comportamento

- **Abre** com o botão direito sobre a área e, no toque, com pressão longa de meio segundo.
- **Substitui o menu do navegador** só na área do gatilho. Fora dela, o botão direito continua o do navegador.
- **Dentro do menu, o teclado** é o do Dropdown Menu: setas passam pelos itens, seta para a direita abre o submenu e para a esquerda volta, primeira letra pula para o item, Enter aciona. O item bloqueado se comporta como no Dropdown Menu: as setas param nele, o Tooltip com o motivo abre no foco e no hover, e Enter ou clique não fazem nada (decidido em 21/12/2026).
- **Fecha** ao escolher um item, com Esc ou clicando fora.
- **Ao escolher,** o retorno vem fora do menu: carregamento na linha e toast no fim (Guia 8). Perigo abre o **Alert Dialog**.
- Um menu aberto por vez. Abrir o botão direito em outra linha fecha o anterior.
- **Seleção em lote:** o botão direito numa linha marcada age sobre todas as linhas marcadas, e o título do menu diz quantas são (decidido em 17/12/2026).

## Responsivo

- No toque, abre por pressão longa. É mais um motivo para nunca ser o único caminho.
- No celular, submenu: evite.
- Abaixo de 768px, cada item tem no mínimo 44px de altura, a área de toque da decisão 18 (as mesmas medidas do Dropdown Menu).
- Sem painel vindo de baixo: o Drawer saiu do DS (decisão 10).

## Acessibilidade

- **O teclado não tem caminho garantido** para abrir o Context Menu. Por isso toda ação dele tem de estar no "…" ou num botão visível, que o teclado e o leitor de tela alcançam.
- Dentro do menu, o leitor de tela anuncia cada item como item de menu, com o estado de marcado quando houver.
- O item de perigo não depende só da cor: o rótulo diz a ação ("Excluir chamado").
- **Item bloqueado:** anunciado como item de menu indisponível (`aria-disabled="true"`), com o motivo como descrição (`aria-describedby`), sem depender do Tooltip aberto (decidido em 21/12/2026).
- Foco sempre visível no item.
- Ao fechar o menu (Esc, clique fora ou escolha de um item), o foco volta para a área que abriu o menu: para o que tinha o foco dentro dela, para a própria área se ela recebe foco, ou para o primeiro controle dela (na linha da tabela, a caixa de marcar). A área sem nenhum controle recebe o foco só por script, sem entrar na ordem do Tab. O foco nunca cai no começo da página (corrigido em 21/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Os mesmos itens do "…" no botão direito da linha | Um menu diferente em cada um |
| Encerrar no "…" e no botão direito | Encerrar só no botão direito |
| Editar, Duplicar, separador, Excluir | Excluir no meio, ou primeiro |
| Excluir abrindo o Alert Dialog | Excluir que apaga direto, ao clicar |
| Rótulo de grupo dentro de um grupo | Rótulo solto, que derruba a tela |
| Botão direito só na linha da tabela | Botão direito na tela inteira, escondendo o menu do navegador |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/context-menu.tsx`, no Base UI, com as mesmas classes do `registry/cit/ui/dropdown-menu.tsx`. As peças são as do Dropdown Menu com o prefixo `ContextMenu`:

| Peça da ficha | Componente |
|---|---|
| Área que abre o menu | `ContextMenuTrigger`, composto com a linha ou o card pelo `render`. Com o menu aberto, ganha o fundo `--muted` a 50% (`data-popup-open`), o mesmo da linha com o "…" aberto |
| Menu | `ContextMenuContent` (`side="bottom"`, `align="start"`, `sideOffset={0}`) |
| Seleção em lote | `selectedCount` no `ContextMenuContent` (2 ou mais): título no topo do menu com a contagem, que também nomeia o menu, e um separador embaixo. Texto em `selectedLabel` (padrão "{n} selecionados"). As ações sobre as linhas marcadas são de quem monta |
| Lista de ações | `ContextMenuActions` com `actions`, no mesmo formato do `DropdownMenuActions`: a mesma lista alimenta o "…" e o botão direito da linha, e o perigo vai para o fim, depois de um separador |
| Item (`default` ou `destructive`) | `ContextMenuItem` com `variant` |
| Item de marcar | `ContextMenuCheckboxItem` |
| Grupo e item de escolha | `ContextMenuRadioGroup` e `ContextMenuRadioItem` |
| Submenu | `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` (`side="right"`, `alignOffset={-3}`) |
| Rótulo de grupo | `ContextMenuLabel`, dentro de `ContextMenuGroup` ou `ContextMenuRadioGroup`. Solto, avisa no console (só no desenvolvimento) e vira texto comum, sem derrubar a tela |
| Separador | `ContextMenuSeparator` |
| Atalho | `ContextMenuShortcut` |
| Recuo | prop `inset` |
| Item bloqueado | `blockedReason` (texto) no `ContextMenuItem` e na ação do `ContextMenuActions`, igual ao do `DropdownMenuItem` (decidido em 21/12/2026): `disabled` no Base UI (focável, `aria-disabled="true"`, sem `onClick`), `data-blocked`, `Tooltip` controlado no hover (500ms) e no foco, motivo num texto oculto ligado por `aria-describedby` |

A pressão longa de meio segundo é o padrão do Base UI. A camada é `--z-overlay`. Ao abrir, o `ContextMenuContent` confere a ordem do perigo como o Dropdown Menu e avisa no console, só no desenvolvimento.

## O que muda no código

Nada pendente.
