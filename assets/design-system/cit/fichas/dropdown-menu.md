# Dropdown Menu

**Para que serve:** reunir, num menu que abre por um botão, a lista de ações sobre um item ou uma área.
**Status:** `stable` · **Código:** `registry/cit/ui/dropdown-menu.tsx` (o menu do botão direito, com o mesmo desenho, em `registry/cit/ui/context-menu.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Várias ações sobre um item: o botão "…" na linha da tabela ou no card | São 2 a 5 ações que cabem e devem ficar visíveis → **Button Group** (Guia 4) |
| Ações da página ou da seleção que não cabem no cabeçalho: o botão "Ações" | É a ação principal com variações dela (Salvar / Salvar e novo) → **Split Button** (Guia 4) |
| Ações raras, que não merecem botão próprio | É escolher o valor de um campo → **Select** ou **Combobox** (Guia 1) |
| | É ir para outra página → **Link** (Guia 5); menu de navegação → **Navigation Menu** |
| | É atalho de comandos e busca → **Command** (Guia 1) |
| | É conteúdo ou formulário rápido → **Popover** (Guia 3) |

**Parecidos:** Guia 4 (ações agrupadas). **Context Menu** é o mesmo menu aberto pelo botão direito: é só atalho e sempre repete ações que já estão visíveis em outro lugar, em geral no "…" da mesma linha. Nunca é o único caminho para uma ação.

## Variantes

O menu não tem variante. O que varia são os **itens**:

| Item | Nome no código | Quando usar |
|---|---|---|
| Ação | `DropdownMenuItem`, `variant="default"` | Toda ação comum: Editar, Duplicar, Exportar |
| Ação de perigo | `DropdownMenuItem`, `variant="destructive"` | Excluir, Remover, Desvincular. Texto e ícone na cor de erro. **Sempre por último, separado por um separador** |
| Liga e desliga | `DropdownMenuCheckboxItem` | **Só em menu de exibição** ("Exibir"): opções secundárias, como as colunas visíveis da tabela (decisão da UX, 2026-11-26) |
| Um entre vários | `DropdownMenuRadioGroup` e `DropdownMenuRadioItem` | **Só em menu de exibição**: escolher a ordem ("Ordenar por"). O modo principal da tela (lista ou grade) continua no Toggle Group (Guia 2) (decisão da UX, 2026-11-26) |
| Submenu | `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` | Um grupo de ações da mesma família ("Mover para" com os destinos). Um nível só |
| Rótulo de grupo | `DropdownMenuLabel`, dentro de `DropdownMenuGroup` | Nomear um grupo quando o menu tem dois ou mais grupos de natureza diferente |
| Separador | `DropdownMenuSeparator` | Entre grupos de ações e antes do item de perigo |
| Atalho | `DropdownMenuShortcut` | O atalho de teclado da ação, à direita do rótulo |

**Recuo** (`inset`): alinha um item sem ícone com os que têm ícone ou marca. Use quando o menu mistura os dois.

## Tamanhos

Um tamanho só. O menu tem no mínimo 128px de largura e cresce com o rótulo mais longo. A altura acompanha os itens e rola quando passa do espaço da tela.

O gatilho segue a ficha do Button:

| Gatilho | Como é | Onde |
|---|---|---|
| "…" | Botão só com ícone, `ghost`, ícone de três pontos na horizontal, **com tooltip** "Mais ações" | Linha de tabela (`icon-xs`, 24), card (`icon-sm`, 32) |
| "Ações" | Botão `secondary` com rótulo e seta para baixo à direita | Cabeçalho da página ou de seção |

## Conteúdo

- **Rótulo com verbo**, curto, primeira letra maiúscula: "Editar", "Duplicar", "Exportar CSV", "Excluir chamado". Sem caixa alta, sem travessão.
- **Ícone** de 16px à esquerda, em cinza; no item de perigo, na cor de erro. Ou todos os itens do grupo têm ícone, ou nenhum.
- **Ação que pede mais informação** antes de executar termina com reticências: "Mover para…", "Renomear…".
- **Ordem:** as mais usadas em cima; as que mudam dados no meio; o perigo por último, depois de um separador.
- **Quantidade:** até 7 itens sem grupos. Acima disso, separe em grupos com separador e, se precisar, rótulo. O menu não tem busca: lista longa de ações é sinal de que a tela precisa de outra organização.
- **Atalho:** só mostre se ele funciona de verdade na tela. Escreva como a pessoa digita ("Ctrl+D"; no Mac, "⌘D").

## Posição

- O menu abre **embaixo** do gatilho, alinhado ao início (borda esquerda), a 4px dele. Se não há espaço, vira para cima.
- No "…" da última coluna de uma tabela, alinhar pelo fim (borda direita), para o menu não sair da tela.
- O submenu abre à direita do item.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Só o gatilho | Padrão |
| Aberto | Menu com sombra sobre a tela; a linha da tabela fica destacada enquanto ele está aberto | Clique ou Enter no gatilho |
| Item em foco | Fundo `accent` | Ponteiro em cima ou setas do teclado |
| Item de perigo em foco | Fundo na cor de erro a 10% | Ponteiro ou teclado |
| Item desabilitado | Opacidade de 50%, sem clique | A ação não vale para este item, e o motivo é óbvio |
| Item marcado | Check à esquerda (liga e desliga) ou ponto (um entre vários) | Opção ativa |
| Submenu aberto | O item que abriu fica com o fundo `accent` | Submenu à vista |

**Desabilitado ou sumir?** Se a ação nunca vale para este tipo de item, ela não aparece. Se vale às vezes, aparece desabilitada. Quando o motivo não é óbvio, o código hoje não tem como dizer: ver "O que muda no código".

## Carregamento

- O menu **fecha ao escolher** a ação. O retorno vem fora dele: carregamento na linha ou no botão que abriu, e toast no fim (Guia 8).
- Ação de perigo abre o **Alert Dialog** de confirmação; o Perigo cheio fica lá, não no menu.
- Ação que pede mais informação abre um **Sheet** ou **Dialog**. Como o menu já fechou, não há dois overlays ao mesmo tempo.

## Comportamento

- **Abre** pelo clique, por Enter, Espaço ou seta para baixo no gatilho.
- **Teclado:** setas para cima e para baixo passam pelos itens, pulando os desabilitados; seta para a direita abre o submenu e para a esquerda volta; digitar a primeira letra pula para o item; Enter aciona.
- **Fecha** ao escolher um item, com Esc, ou clicando fora. O foco volta ao gatilho.
- Item que não deve fechar o menu (liga e desliga de colunas, por exemplo) é exceção e precisa de motivo.
- Um menu aberto por vez. O menu não abre outro overlay enquanto está aberto: fecha e então abre o próximo.

## Responsivo

- No celular, o menu continua ancorado no gatilho; os itens já têm altura confortável para o toque. Sem painel vindo de baixo: o Drawer saiu do DS (decisão 10). Menu longo no celular é sinal de que a tela precisa de outra organização.
- O gatilho "…" de 24px fica dentro de uma área de toque de 44px.
- Context Menu no toque abre por pressão longa; por isso ele nunca pode ser o único caminho.
- Submenu no celular: evite.

## Acessibilidade

- **Gatilho só com ícone: tooltip obrigatório.** O nome acessível começa pelo texto do tooltip e diz de qual item são as ações ("Mais ações do chamado 123"), para que quem usa comando de voz encontre o botão pelo que vê.
- O leitor de tela anuncia o gatilho como botão que abre menu, e cada item como item de menu, com o estado de marcado quando houver.
- O item de perigo não depende só da cor: o rótulo diz a ação ("Excluir chamado").
- Foco sempre visível no item; volta ao gatilho ao fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Editar, Duplicar, separador, Excluir | Excluir no meio da lista, ou primeiro |
| "…" com tooltip "Ações" na linha da tabela | "…" sem tooltip, ou um ícone diferente em cada tela |
| Excluir no menu abrindo o Alert Dialog | Excluir que apaga direto, ao clicar no item |
| As mesmas ações no "…" e no botão direito | Ação que só existe no botão direito |
| Split Button para Salvar / Salvar e novo | Dropdown Menu com variações da ação principal |
| Select para escolher o status do chamado | Dropdown Menu fazendo papel de campo de formulário |
| Grupos com separador quando passa de 7 ações | Menu com 15 itens soltos ou submenu dentro de submenu |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: menu com largura mínima de 128px, a 4px do gatilho, 4px de espaço interno, borda, fundo `popover`, sombra média e cantos `rounded-md`. Item com 8px de espaço nos dois eixos, texto de 14px, ícone de 16px na cor `muted-foreground` a 8px do rótulo. Item recuado começa a 32px. Separador de 1px na cor `border`, com 4px acima e abaixo. Atalho em 12px, cinza, alinhado à direita. Rótulo de grupo em 14px peso 500. Desabilitado com opacidade de 50%. O Context Menu usa as mesmas classes.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem ficha antiga:** a documentação antiga não tem entrada para o Dropdown Menu; ele só aparece no Split Button e como "menu contextual" nas ações por linha da tabela. Esta ficha passa a ser a regra.
- **"Menu contextual":** a documentação antiga usa o termo para as ações por linha. Pela decisão, o "…" é Dropdown Menu e o Context Menu é só atalho do botão direito, repetindo as ações. Trocar o termo.
- **Item bloqueado:** o item desabilitado não tem como mostrar o motivo (tooltip), como o Button bloqueado tem. Avaliar o mesmo recurso no item.
- **Gatilho "…":** não há componente nem ícone padrão; cada tela monta o seu. Vale um gatilho pronto, com tooltip obrigatório.
- **Item de perigo no fim:** a regra de vir por último, depois de separador, depende de quem monta.
- **Itens com marca e escolha única** (`CheckboxItem`, `RadioItem`) existem sem uso definido; a UX decide.
- **Context Menu** está `beta`, com o mesmo desenho do Dropdown Menu; o `ContextMenuLabel` e o `DropdownMenuLabel` quebram a tela se ficarem fora de um grupo.

Das decisões da UX de 2026-11-26:
- Itens de marcar e de escolher um só em menu de exibição.

Das regras validadas em 2026-11-26:
- Botão só com ícone aceita um nome acessível mais longo que o tooltip, que começa pelo texto dele ("Mais ações do chamado 123").
