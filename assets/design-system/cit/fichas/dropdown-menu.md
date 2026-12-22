# Dropdown Menu

**Para que serve:** reunir, num menu que abre por um botão, a lista de ações sobre um item ou uma área.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha (o menu do botão direito, com o mesmo desenho, é o Context Menu)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Várias ações sobre um item: o botão "⋮" na linha da tabela ou no card | São 2 a 5 ações que cabem e devem ficar visíveis → **Button Group** (Guia 4) |
| | Sobra uma ação só além do CTA da linha → a ação fica à vista, como botão só com ícone (ficha da Table, "Ações por linha"). O "⋮" só existe com pelo menos duas ações dentro |
| Ações da página ou da seleção que não cabem no cabeçalho: o botão "Ações" | É a ação principal com variações dela (Salvar / Salvar e novo) → **Split Button** (Guia 4) |
| Ações raras, que não merecem botão próprio | É escolher o valor de um campo → **Select** ou **Combobox** (Guia 1) |
| | É ir para outra página → **Link** (Guia 5); menu de navegação → **Navigation Menu** |
| | É atalho de comandos e busca → **Command** (Guia 1) |
| | É conteúdo ou formulário rápido → **Popover** (Guia 3) |

**Parecidos:** Guia 4 (ações agrupadas). **Context Menu** é o mesmo menu aberto pelo botão direito: é só atalho e sempre repete ações que já estão visíveis em outro lugar, em geral no "⋮" da mesma linha. Nunca é o único caminho para uma ação.

## Variantes

O menu não tem variante. O que varia são os **itens**:

| Item | Identificador | Quando usar |
|---|---|---|
| Ação | item, `default` | Toda ação comum: Editar, Duplicar, Exportar |
| Ação de perigo | item, `destructive` | Excluir, Remover, Desvincular. Texto e ícone na cor de erro. **Sempre por último, separado por um separador** |
| Liga e desliga | item de marcar | **Só em menu de exibição** ("Exibir"): opções secundárias, como as colunas visíveis da tabela (decisão da UX, 2026-11-26) |
| Um entre vários | grupo de escolha e item de escolha | **Só em menu de exibição**: escolher a ordem ("Ordenar por"). O modo principal da tela (lista ou grade) continua no Toggle Group (Guia 2) (decisão da UX, 2026-11-26) |
| Submenu | item que abre submenu e o submenu | Um grupo de ações da mesma família ("Mover para" com os destinos). Um nível só |
| Rótulo de grupo | rótulo, dentro de um grupo | Nomear um grupo quando o menu tem dois ou mais grupos de natureza diferente |
| Separador | separador | Entre grupos de ações e antes do item de perigo |
| Atalho | atalho | O atalho de teclado da ação, à direita do rótulo |

**Recuo** (`inset`): alinha um item sem ícone com os que têm ícone ou marca. Use quando o menu mistura os dois.

## Tamanhos

Um tamanho só. O menu tem no mínimo 128px de largura e cresce com o rótulo mais longo. A altura acompanha os itens e rola quando passa do espaço da tela.

O gatilho segue a ficha do Button:

| Gatilho | Como é | Onde |
|---|---|---|
| "⋮" | Botão só com ícone, ícone de três pontos na vertical (decidido em 22/12/2026), **com tooltip** "Mais ações". `secondary` na coluna de ações da Table e nos Cartões; `ghost` no resto | Linha de tabela e card (`icon-sm`, 32) |
| "Ações" | Botão `secondary` com rótulo e seta para baixo à direita | Cabeçalho da página ou de seção |

## Especificação

**Anatomia**

1. Gatilho: um Button (ver acima).
2. Contêiner do menu: a superfície flutuante, com borda, fundo e sombra.
3. Item: ícone (opcional), rótulo e atalho (opcional).
4. Marca do item de marcar (check) ou do item de escolha (ponto), no início.
5. Rótulo de grupo (opcional).
6. Separador.
7. Seta do item que abre submenu, no fim.
8. Submenu: um segundo contêiner, igual ao primeiro.

**Medidas**

| Parte | Medida | Origem no código |
|---|---|---|
| Contêiner | largura mínima 128px; altura máxima o espaço livre da tela, com rolagem | `min-w-[8rem]`, `max-h-(--available-height)` |
| Contêiner | 4px de espaço interno, borda de 1px, raio 8px | `p-1`, `border`, `rounded-md` (`--radius`) |
| Distância do gatilho | 4px | posição a 4px, embaixo, alinhada ao início |
| Item | padding de 8px nos dois eixos, raio 4px, 8px entre ícone e rótulo; altura de 36px (8 + linha de 20 + 8), e no mínimo 44px abaixo de 768px | `px-2 py-2`, `rounded-sm` (`--radius` menos 4px), `gap-2` |
| Item abaixo de 768px | altura mínima 44px | `min-h-11` |
| Item recuado, de marcar e de escolha | começa a 32px; a marca fica a 8px da borda, numa caixa de 14px | `ps-8`, `start-2`, `size-3.5` |
| Ícone do item | 16px | `size-4` |
| Ponto do item de escolha | 8px | `size-2` |
| Seta do submenu | 16px, no fim | `size-4` |
| Rótulo de grupo | padding de 8px | `px-2 py-2` |
| Separador | 1px de altura, 4px acima e abaixo, de borda a borda | `h-px`, `my-1`, `-mx-1` |

**Cores por parte e estado** (fundo / texto)

| Parte | Padrão | Em foco (ponteiro ou teclado) | Desabilitado |
|---|---|---|---|
| Contêiner | `--popover` / `--popover-foreground`; borda `--border`; sombra `--shadow-priority` | não se aplica | não se aplica |
| Item `default` | transparente / herdado; ícone `--muted-foreground` | `--accent` / `--accent-foreground` | transparente / `--disabled-text`, ícone `--disabled-text` |
| Item `destructive` | transparente / `--destructive-ink`; ícone `--destructive-ink` (corrigido em 21/12/2026: o `--destructive` dava 4,1:1 com foco no claro e 2,9:1 no escuro) | `--destructive` a 10% (a 20% no escuro) / `--destructive-ink`; no mínimo 5,2:1 nas duas marcas, no claro e no escuro | transparente / `--disabled-text` |
| Item que abre submenu | transparente / herdado | `--accent` / `--accent-foreground`; fica assim enquanto o submenu está aberto | igual ao padrão (transparente / herdado, seta em `--muted-foreground`): o código não dá cor de desabilitado ao gatilho; o submenu não abre (decidido em 21/12/2026) |
| Separador | `--border` | não se aplica | não se aplica |
| Atalho | texto `--muted-foreground` | não se aplica | não se aplica |

Sem opacidade no desabilitado (decisão 18). **Item bloqueado** (decidido em 21/12/2026): as cores do desabilitado (texto e ícone `--disabled-text`), também em foco; em foco ganha o fundo `--accent` do item comum, para mostrar onde as setas estão, e o ponteiro vira o de "não permitido".

**Tipografia:** item em `text-body` (14/20px, peso 400); rótulo de grupo em `text-label` (14/20px, peso 500); atalho em 12/16px peso 400 (`text-body-sm`), com letras espaçadas (`tracking-widest`).

**Movimento e camada:** camada `--z-overlay`; abre e fecha em `--duration-fast` (150ms), com `--ease-enter` na entrada e `--ease-exit` na saída; aparece com esmaecimento e leve zoom (95%), deslizando a partir do lado do gatilho.

## Conteúdo

- **Rótulo com verbo**, curto, primeira letra maiúscula: "Editar", "Duplicar", "Exportar CSV", "Excluir chamado". Sem caixa alta, sem travessão.
- **Ícone** de 16px à esquerda, em cinza; no item de perigo, na cor de erro. Ou todos os itens do grupo têm ícone, ou nenhum.
- **Ação que pede mais informação** antes de executar termina com reticências: "Mover para…", "Renomear…".
- **Ordem:** as mais usadas em cima; as que mudam dados no meio; o perigo por último, depois de um separador.
- **Quantidade:** até 7 itens sem grupos. Acima disso, separe em grupos com separador e, se precisar, rótulo. O menu não tem busca: lista longa de ações é sinal de que a tela precisa de outra organização.
- **Atalho:** só mostre se ele funciona de verdade na tela. Escreva como a pessoa digita ("Ctrl+D"; no Mac, "⌘D").

## Posição

- O menu abre **embaixo** do gatilho, alinhado ao início (borda esquerda), a 4px dele. Se não há espaço, vira para cima.
- No "⋮" da última coluna de uma tabela, alinhar pelo fim (borda direita), para o menu não sair da tela.
- O submenu abre à direita do item.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Só o gatilho | Padrão |
| Aberto | Menu com sombra sobre a tela; a linha da tabela fica destacada enquanto ele está aberto | Clique ou Enter no gatilho |
| Item em foco | Fundo `accent` | Ponteiro em cima ou setas do teclado |
| Item de perigo em foco | Fundo na cor de erro a 10% | Ponteiro ou teclado |
| Item desabilitado | Texto e ícone em `--disabled-text`, sem opacidade (decisão 18), sem clique | A ação não vale para este item, e o motivo é óbvio |
| Item bloqueado | Igual ao desabilitado, mas alcançável pelas setas e pelo ponteiro; um Tooltip mostra o motivo; não executa a ação (decidido em 21/12/2026) | A ação não vale agora, e o motivo não é óbvio |
| Item marcado | Check à esquerda (liga e desliga) ou ponto (um entre vários) | Opção ativa |
| Submenu aberto | O item que abriu fica com o fundo `accent` | Submenu à vista |

**Desabilitado ou sumir?** Se a ação nunca vale para este tipo de item, ela não aparece. Se vale às vezes, aparece desabilitada. Quando o motivo não é óbvio, o item fica **bloqueado**: desenha como desabilitado e mostra o motivo num Tooltip, como o Button bloqueado (decidido em 21/12/2026). O motivo é curto, no máximo 2 linhas, e diz por que, e se der o que fazer: "Só o responsável pode reabrir o chamado".

## Carregamento

- O menu **fecha ao escolher** a ação. O retorno vem fora dele: carregamento na linha ou no botão que abriu, e toast no fim (Guia 8).
- Ação de perigo abre o **Alert Dialog** de confirmação; o Perigo cheio fica lá, não no menu.
- Ação que pede mais informação abre um **Sheet** ou **Dialog**. Como o menu já fechou, não há dois overlays ao mesmo tempo.

## Comportamento

- **Abre** pelo clique, por Enter, Espaço ou seta para baixo no gatilho.
- **Teclado:** setas para cima e para baixo passam pelos itens, pulando os desabilitados; seta para a direita abre o submenu e para a esquerda volta; digitar a primeira letra pula para o item; Enter aciona.
- **Item bloqueado** (decidido em 21/12/2026): as setas não o pulam. Com o foco nele, pelo teclado, o Tooltip com o motivo abre na hora; com o ponteiro em cima, abre depois do atraso do Tooltip (500ms). Enter, Espaço e clique não fazem nada e o menu continua aberto. Fecha o Tooltip ao sair do item.
- **Fecha** ao escolher um item, com Esc, ou clicando fora. O foco volta ao gatilho.
- Item que não deve fechar o menu (liga e desliga de colunas, por exemplo) é exceção e precisa de motivo.
- Um menu aberto por vez. O menu não abre outro overlay enquanto está aberto: fecha e então abre o próximo.

## Responsivo

- No celular, o menu continua ancorado no gatilho; abaixo de 768px, cada item (comum, de marcar, de escolha e o que abre submenu) tem no mínimo 44px de altura, a área de toque da decisão 18. Sem painel vindo de baixo: o Drawer saiu do DS (decisão 10). Menu longo no celular é sinal de que a tela precisa de outra organização.
- O gatilho "⋮" fica dentro de uma área de toque de 44px abaixo de 768px.
- Context Menu no toque abre por pressão longa; por isso ele nunca pode ser o único caminho.
- Submenu no celular: evite.

## Acessibilidade

- **Gatilho só com ícone: tooltip obrigatório.** O nome acessível começa pelo texto do tooltip e diz de qual item são as ações ("Mais ações do chamado 123"), para que quem usa comando de voz encontre o botão pelo que vê.
- O leitor de tela anuncia o gatilho como botão que abre menu, e cada item como item de menu, com o estado de marcado quando houver (`role="menu"`, `menuitem`, `menuitemcheckbox`, `menuitemradio`).
- O item de perigo não depende só da cor: o rótulo diz a ação ("Excluir chamado").
- **Item bloqueado:** é anunciado como item de menu indisponível (`aria-disabled="true"`), e o motivo é a descrição dele (`aria-describedby`), lida pelo leitor de tela sem depender do Tooltip aberto (decidido em 21/12/2026).
- Foco sempre visível no item; volta ao gatilho ao fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Editar, Duplicar, separador, Excluir | Excluir no meio da lista, ou primeiro |
| "⋮" com tooltip "Mais ações" na linha da tabela | "⋮" sem tooltip, ou um ícone diferente em cada tela |
| Excluir no menu abrindo o Alert Dialog | Excluir que apaga direto, ao clicar no item |
| As mesmas ações no "⋮" e no botão direito | Ação que só existe no botão direito |
| Item bloqueado com o motivo, quando ele não é óbvio | Item desabilitado sem explicação, que a pessoa não sabe por que não funciona |
| Split Button para Salvar / Salvar e novo | Dropdown Menu com variações da ação principal |
| Select para escolher o status do chamado | Dropdown Menu fazendo papel de campo de formulário |
| Grupos com separador quando passa de 7 ações | Menu com 15 itens soltos ou submenu dentro de submenu |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/dropdown-menu.tsx` (o Context Menu, com as mesmas classes, em `registry/cit/ui/context-menu.tsx`).

| Peça da ficha | Componente |
|---|---|
| Item (`default` ou `destructive`) | `DropdownMenuItem` com `variant` |
| Item de marcar | `DropdownMenuCheckboxItem` |
| Grupo e item de escolha | `DropdownMenuRadioGroup` e `DropdownMenuRadioItem` |
| Submenu | `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` |
| Rótulo de grupo | `DropdownMenuLabel`, dentro de `DropdownMenuGroup` ou `DropdownMenuRadioGroup`. Solto, avisa no console (só no desenvolvimento) e vira texto comum, sem derrubar a tela |
| Separador | `DropdownMenuSeparator` |
| Atalho | `DropdownMenuShortcut` |
| Recuo | prop `inset` no item e no rótulo |
| Item bloqueado | `blockedReason` (texto) no `DropdownMenuItem` (decidido em 21/12/2026): o item fica `disabled` no Base UI, que o mantém focável pelas setas com `aria-disabled="true"` e não roda o `onClick`; marca `data-blocked`, devolve o ponteiro ao item e abre um `Tooltip` controlado no hover (500ms) e no foco pelo teclado. O motivo também vai num texto oculto ligado por `aria-describedby` |
| Gatilho "⋮" | `DropdownMenuMoreTrigger`: Button só com ícone (três pontos na vertical), `variant` `ghost` (padrão) ou `secondary` (coluna de ações da Table e Cartões), `size` `icon-sm` (padrão) ou `icon-xs` (lista densa), `label` (tooltip, padrão "Mais ações") e `aria-label` para o nome mais longo, que começa pelo `label` ("Mais ações do chamado 123") |
| Lista de ações | `DropdownMenuActions` com `actions` (`id`, `label`, `icon`, `onClick`, `variant`, `disabled`, `blockedReason`, `shortcut`): as comuns na ordem da lista, as de perigo no fim, depois de um separador. A mesma lista alimenta o `ContextMenuActions` da mesma linha |
| Perigo no fim | ao abrir, o `DropdownMenuContent` confere a ordem e avisa no console, só no desenvolvimento, se o item `destructive` não vem por último, depois de um separador |

O conteúdo (`DropdownMenuContent`) vem com `side="bottom"`, `align="start"` e `sideOffset={4}`; para alinhar pelo fim, `align="end"`.

## O que muda no código

Nada pendente.
