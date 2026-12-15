# Popover

**Para que serve:** mostrar conteúdo ou uma ação rápida ancorada num elemento, que abre no clique e pode ter coisas para clicar, sem tirar a pessoa da tela.
**Status:** `stable` · **Código:** `registry/cit/ui/popover.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Uma ajuda passa de duas linhas, ou tem um link "Saiba mais" | É um texto curto que só explica o elemento, sem interação → **Tooltip** (Guia 3) |
| Uma ação rápida ligada a um elemento: escolher uma cor, ajustar uma opção, um mini formulário de um ou dois campos | A tarefa tem mais de dois campos, ou pede foco total → **Dialog** (Guia 3) |
| Um resumo do item ao clicar nele (quem é o responsável, o status, um atalho) | É editar, filtrar ou ver o detalhe completo do item → **Sheet** (Guia 3) |
| Conteúdo de apoio que a pessoa consulta e fecha | É uma lista de ações sobre o item → **Dropdown Menu** (Guia 4) |
| | É escolher um valor de campo de formulário → **Select**, **Combobox** ou **Date Picker** (Guia 1), que já usam o Popover por dentro |
| | É confirmar uma ação destrutiva → **Alert Dialog** (Guia 3) |
| | É informação essencial para a tarefa → texto visível na tela, ou **Alert** |

**Parecidos:** Guia 3 (sobreposições).

### Popover, Tooltip ou Dialog?

| | Tooltip | Popover | Dialog |
|---|---|---|---|
| Abre com | Mouse em cima, foco pelo teclado ou toque | Clique ou toque | Clique |
| Conteúdo | Texto curto, 1 ou 2 linhas | Texto, lista, até dois campos, ações | Formulário curto, detalhe |
| Interação dentro | Nenhuma | Pode ter | Tem |
| Fundo da tela | Normal | Normal, a tela continua usável | Escurecido, a tela para |
| Fecha | Ao tirar o mouse, sair do foco, Esc ou tocar fora | Ao clicar fora, Esc, sair com Tab ou na ação | Pelo X, Esc, clique fora ou Cancelar |
| Recebe foco | Não | Sim | Sim, e fica preso |

Se tem algo para clicar ou ler com calma, é Popover. Se a pessoa precisa terminar antes de voltar à tela, é Dialog.

**Um overlay por vez.** O Popover nunca abre Dialog, Sheet ou Alert Dialog por cima dele. Se uma ação no Popover precisa de um overlay, o Popover fecha e o overlay abre no lugar (troca). O Popover pode abrir dentro de um Dialog ou de um Sheet, como as listas dos campos.

## Variantes

Uma variante só: painel claro (`popover`), com borda, sombra e texto `popover-foreground`. Sem seta. Não há Popover colorido por status.

As partes:

| Parte | Nome no código | O que leva |
|---|---|---|
| Gatilho | `PopoverTrigger` | O botão ou elemento que abre |
| Âncora | `PopoverAnchor` | Opcional: outro elemento onde o painel se prende, quando não é o gatilho |
| Painel | `PopoverContent` | O conteúdo |
| Cabeçalho | `PopoverHeader`, com `PopoverTitle` e `PopoverDescription` | Título e descrição, quando o painel tem mais que uma frase |

## Tamanhos

Um tamanho padrão: 288px de largura (`w-72`), a mesma largura máxima do Tooltip. Conteúdo mais largo, como um calendário ou uma paleta, pode mudar a largura pelo `className` (só para conteúdo de forma fixa, nunca para caber mais texto). Se o texto não cabe em 288px, é Dialog ou Sheet.

## Conteúdo

- **Curto e de uma coisa só.** Uma explicação, um resumo ou uma ação. Sem rolagem dentro do Popover.
- **Título** (`PopoverTitle`) quando há mais que uma frase: o assunto, em poucas palavras ("Regras de SLA", "Responsável").
- **Até dois campos** num mini formulário. Mais que isso é Dialog.
- **Botões dentro:** no máximo dois, no fim do painel, secundário antes e primário por último à direita. O primário com verbo ("Aplicar", "Salvar cor").
- **Link "Saiba mais"** pode fechar uma ajuda; se abre em outra aba, ícone `arrow-up-right` à direita (Guia 5).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Embaixo do gatilho por padrão** (`side="bottom"`), centralizado (`align="center"`), afastado 4px. Se não há espaço embaixo, abre em cima sozinho, como as listas que abrem.
- Os outros lados existem (`top`, `left`, `right`). Use quando embaixo cobriria o que a pessoa precisa ver.
- Gatilho na borda da tela (fim de linha de tabela, canto do cabeçalho): alinhe o painel pela borda (`align="end"` ou `"start"`) para ele não sair da tela.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Painel ancorado no gatilho, com fade e leve zoom; a tela atrás continua usável | Depois do clique no gatilho |
| Carregando | Skeleton no painel com a forma do conteúdo | O conteúdo vem do servidor |
| Ação carregando | O botão do painel segue o Guia 8; o Popover só fecha no sucesso | A ação chamou o servidor |
| Erro | Mensagem dentro do painel, que continua aberto | A ação falhou |

## Comportamento

- **Abre no clique** ou no toque, nunca no mouse em cima. Abrir no mouse em cima é do Tooltip.
- **Fecha** com: clique fora, Esc, clique de novo no gatilho, e ao concluir a ação de dentro. Sair do painel com Tab também fecha.
- **Foco:** ao abrir, vai para o primeiro elemento clicável dentro do painel. Ao fechar, volta para o gatilho.
- **Teclado:** Enter ou Espaço no gatilho abrem; Tab percorre o que há dentro; Esc fecha e devolve o foco ao gatilho.
- **Não modal:** o Popover não escurece a tela, não trava a rolagem e não prende o foco. É isso que o separa do Dialog.
- **Clique fora com algo digitado** fecha e perde o que foi digitado. Por isso o Popover não guarda formulário que dê trabalho refazer: nesse caso, é Dialog.

## Responsivo

- No celular, o painel de 288px cabe na tela; perto da borda, ele se desloca para caber.
- Área de toque mínima de 44px no gatilho e nos botões dentro do painel.
- Conteúdo que no celular fica apertado no Popover vai para o Responsive Dialog.

## Acessibilidade

- **O gatilho é um botão**, com nome acessível. Se é só ícone, tooltip obrigatório (regra do Button).
- O gatilho diz que abre algo e se está aberto: o componente já marca `aria-expanded`.
- Título (`PopoverTitle`) vira o nome do painel e a descrição (`PopoverDescription`) a descrição, para o leitor de tela. Use quando o painel tem mais que uma frase.
- O foco entra no painel ao abrir e volta ao gatilho ao fechar.
- Foco sempre visível nos controles dentro do painel.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Popover com a regra do SLA e o link "Saiba mais" | Tooltip com link dentro |
| Tooltip "Editar" no botão de lápis | Popover que abre ao passar o mouse |
| Popover com um campo e "Aplicar" | Popover com um formulário de seis campos |
| Ação do Popover que fecha o Popover e abre o Alert Dialog no lugar | Alert Dialog empilhado sobre o Popover aberto |
| Dropdown Menu para a lista de ações da linha | Popover com uma lista de botões fazendo papel de menu |
| Popover alinhado pela borda no fim da linha | Painel cortado na borda da tela |

## Medidas

Geradas do código, nunca escritas à mão: largura, padding, raio, sombra, fonte e token de cada parte. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: largura de 288px (`w-72`), padding de 16px, raio `rounded-md` (8px no tema centralit), borda, sombra `shadow-md` do Tailwind, fundo `popover` e texto `popover-foreground`, afastado 4px do gatilho (`sideOffset`), embaixo e centralizado por padrão, sem seta. Cabeçalho com 4px entre título e descrição, texto de 14px; título peso 500; descrição em `muted-foreground`. Abre com fade, zoom de 95% e deslize de 8px a partir do gatilho.

## O que muda no código

Diferenças entre esta ficha e o código atual:
- **Fechar por dentro:** o `popover.tsx` não exporta um `PopoverClose`. Botões "Cancelar" ou ações que fecham o painel dependem de estado controlado. Exportar o `Popover.Close` do Base UI.
- **Abrir no mouse em cima:** o Base UI permite (`openOnHover` no gatilho). O DS não usa. Avaliar bloquear ou deixar claro na documentação.
- **Sombra:** `shadow-md` do Tailwind; trocar por uma sombra do DS (item 3.5). Qual: `--sh-priority` ou outra a criar.
- **Raio:** o Popover usa 8px e os modais 12px (decisão 8). Confirmar se o Popover fica em 8px, igual a menus e listas.
- **Largura:** o 288px é fixo (`w-72`), não um máximo. Avaliar largura que acompanha o conteúdo até 288px, como o Tooltip.
- **Título:** usa peso 500, enquanto Dialog, Sheet e Alert Dialog usam 600. Alinhar ou registrar o motivo.

Diferenças entre a documentação antiga e o código ou as decisões:
- A documentação antiga diz que o Popover não abre "Modal nem Drawer" por cima. Pelo Guia 3, não abre nenhum overlay (Dialog, Sheet, Alert Dialog). O Drawer saiu do DS.
- A documentação antiga cita Select com busca, Combobox e Date Picker como "Popover + Command". No código são componentes prontos. Quem desenha usa os componentes, não monta Popover.
- A documentação antiga diz "Popover sobre Modal proibido". O que vale: o Popover pode abrir dentro de Dialog ou Sheet (as listas dos campos dependem disso), mas nunca dispara um overlay.
