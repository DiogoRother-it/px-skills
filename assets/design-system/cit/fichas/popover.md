# Popover

**Para que serve:** mostrar conteúdo ou uma ação rápida ancorada num elemento, que abre no clique e pode ter coisas para clicar, sem tirar a pessoa da tela.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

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

Uma variante só: painel claro (`--popover`), com borda, sombra e texto `--popover-foreground`. Sem seta. Não há Popover colorido por status.

## Tamanhos

Um tamanho só, que acompanha o conteúdo: **no mínimo 240px e no máximo 360px** de largura (decidido em 18/12/2026), e nunca mais que a tela menos 32px. **Conteúdo maior vai para um Sheet**, não para um Popover mais largo. Conteúdo de forma fixa, como um calendário, uma paleta ou a lista de um campo, tem a largura dele (nunca para caber mais texto).

## Especificação

**Anatomia**

| Parte | O que leva |
|---|---|
| 1. Gatilho | O botão ou elemento que abre |
| 2. Âncora | Opcional: outro elemento onde o painel se prende, quando não é o gatilho |
| 3. Painel | O conteúdo |
| 4. Cabeçalho | Título e descrição, quando o painel tem mais que uma frase |
| 5. Fechar | Opcional: o botão de dentro que fecha o painel ("Cancelar", ou a ação que conclui) |

**Medidas**

| Parte | Medida | Origem no código |
|---|---|---|
| Painel | largura do conteúdo, de 240px a 360px, no máximo a tela menos 32px (decidido em 18/12/2026); padding de 16px; borda de 1px; raio 8px; sem seta | `w-fit`, `min-w-60`, `max-w-[min(22.5rem,calc(100vw-2rem))]`, `p-4`, `border`, `rounded-md` (`--radius`) |
| Distância do gatilho | 4px, embaixo e centralizado por padrão | posição `bottom`, alinhamento `center`, distância 4px |
| Cabeçalho | 4px entre título e descrição | `gap-1` |
| Altura máxima | nenhuma: o painel cresce com o conteúdo (decidido em 21/12/2026) | o código não limita a altura |

**Cores**

| Parte | Fundo | Texto | Borda e sombra |
|---|---|---|---|
| Painel | `--popover` | `--popover-foreground` | borda `--border`; sombra `--shadow-priority` |
| Título | não se aplica | herdado | não se aplica |
| Descrição | não se aplica | `--muted-foreground` | não se aplica |

O painel não tem estados de cor próprios: os estados são dos controles dentro dele.

**Tipografia:** título em 14/20px, peso 600, como o título do Dialog e do Sheet (decidido em 17/12/2026); descrição em `text-body` (14/20px, peso 400). O texto solto no painel, fora do cabeçalho, não tem tamanho definido no código (herda da página).

**Movimento e camada:** camada `--z-overlay`; abre com esmaecimento, zoom de 95% e deslize de 8px a partir do gatilho, em `--duration-fast` (150ms), com `--ease-enter` na entrada e `--ease-exit` na saída.

## Conteúdo

- **Curto e de uma coisa só.** Uma explicação, um resumo ou uma ação. Sem rolagem dentro do Popover.
- **Título** quando há mais que uma frase: o assunto, em poucas palavras ("Regras de SLA", "Responsável").
- **Até dois campos** num mini formulário. Mais que isso é Dialog.
- **Botões dentro:** no máximo dois, no fim do painel, secundário antes e primário por último à direita. O primário com verbo ("Aplicar", "Salvar cor").
- **Link "Saiba mais"** pode fechar uma ajuda; se abre em outra aba, ícone `arrow-up-right` à direita (Guia 5).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Embaixo do gatilho por padrão** (`bottom`), centralizado (`center`), afastado 4px. Se não há espaço embaixo, abre em cima sozinho, como as listas que abrem.
- Os outros lados existem (`top`, `left`, `right`). Use quando embaixo cobriria o que a pessoa precisa ver.
- Gatilho na borda da tela (fim de linha de tabela, canto do cabeçalho): alinhe o painel pela borda (`end` ou `start`) para ele não sair da tela.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Painel ancorado no gatilho, com fade e leve zoom; a tela atrás continua usável | Depois do clique no gatilho |
| Carregando | Skeleton no painel com a forma do conteúdo | O conteúdo vem do servidor |
| Ação carregando | O botão do painel segue o Guia 8; o Popover só fecha no sucesso | A ação chamou o servidor |
| Erro | Mensagem dentro do painel, que continua aberto | A ação falhou |

## Comportamento

- **Abre no clique** ou no toque, nunca no mouse em cima. Abrir no mouse em cima é do Tooltip: não ligue a abertura por mouse em cima no gatilho.
- **Fecha** com: clique fora, Esc, clique de novo no gatilho, e ao concluir a ação de dentro (pelo botão de fechar, ou pela tela, quando a ação espera o servidor). Sair do painel com Tab também fecha.
- **Foco:** ao abrir, vai para o primeiro elemento clicável dentro do painel. Ao fechar, volta para o gatilho.
- **Teclado:** Enter ou Espaço no gatilho abrem; Tab percorre o que há dentro; Esc fecha e devolve o foco ao gatilho.
- **Não modal:** o Popover não escurece a tela, não trava a rolagem e não prende o foco. É isso que o separa do Dialog.
- **Clique fora com algo digitado** fecha e perde o que foi digitado. Por isso o Popover não guarda formulário que dê trabalho refazer: nesse caso, é Dialog.

## Responsivo

- No celular, o painel fica entre 240px e 360px, nunca mais que a tela menos 32px; perto da borda, ele se desloca para caber.
- Área de toque mínima de 44px no gatilho e nos botões dentro do painel.
- Conteúdo que no celular fica apertado no Popover vai para o Responsive Dialog.

## Acessibilidade

- **O gatilho é um botão**, com nome acessível. Se é só ícone, tooltip obrigatório (regra do Button).
- O gatilho diz que abre algo e se está aberto: o componente já marca `aria-expanded`.
- O título vira o nome do painel e a descrição, a descrição dele, para o leitor de tela. Use quando o painel tem mais que uma frase.
- O foco entra no painel ao abrir e volta ao gatilho ao fechar.
- Foco sempre visível nos controles dentro do painel.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Popover com a regra do SLA e o link "Saiba mais" | Tooltip com link dentro |
| Tooltip "Editar" no botão de lápis | Popover que abre ao passar o mouse |
| Popover com um campo e "Aplicar" | Popover com um formulário de seis campos |
| Sheet para o conteúdo que passa de 360px | Popover alargado para caber mais texto |
| Ação do Popover que fecha o Popover e abre o Alert Dialog no lugar | Alert Dialog empilhado sobre o Popover aberto |
| Dropdown Menu para a lista de ações da linha | Popover com uma lista de botões fazendo papel de menu |
| Popover alinhado pela borda no fim da linha | Painel cortado na borda da tela |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/popover.tsx`.

| Peça da ficha | Componente e props |
|---|---|
| Gatilho | `PopoverTrigger` (não use o `openOnHover`) |
| Fechar | `PopoverClose`, ou o estado controlado (`open`) quando a ação espera o servidor |
| Âncora | `PopoverAnchor` |
| Painel | `PopoverContent`, com `side` (padrão `bottom`), `align` (padrão `center`), `sideOffset` (padrão 4) e `alignOffset` |
| Cabeçalho | `PopoverHeader`, com `PopoverTitle` e `PopoverDescription` |

Largura: o `PopoverContent` já vem com o piso de 240px e o teto de 360px (`w-fit min-w-60`, teto `22.5rem`). Para conteúdo de forma fixa (calendário, paleta, a lista de um campo), passe a largura no `className` (`w-auto`, `w-(--anchor-width)`): com uma largura própria, o piso e o teto saem. Nunca use isso para caber mais texto.

## O que muda no código

Nada pendente.
