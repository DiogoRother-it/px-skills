# Tooltip

**Para que serve:** explicar um elemento com um texto curto, que aparece ao passar o mouse, ao chegar pelo teclado ou ao tocar, sem nenhuma interação dentro dele.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um botão só com ícone precisa dizer o que faz (obrigatório) | O conteúdo tem link, botão, campo ou qualquer coisa clicável → **Popover** (Guia 3) |
| Um botão bloqueado precisa dizer o motivo (obrigatório) | O texto passa de duas linhas → **Popover**, ou o texto direto na tela |
| Um ícone ou sigla precisa de um nome | A informação é essencial para a tarefa e não está em nenhum outro lugar → texto visível na tela, ou **Alert** |
| Um ponto de ajuda (?) ao lado de um rótulo traz uma explicação curta | É uma condição da página que a pessoa precisa ver → **Alert** (Guia 8) |
| | É o resultado de uma ação → **Toast** (Guia 8) |

**Parecidos:** Guia 3 (sobreposições).

### Tooltip ou Popover?

| | Tooltip | Popover |
|---|---|---|
| Abre com | Mouse em cima, foco pelo teclado ou toque | Clique ou toque |
| Conteúdo | Texto curto, 1 ou 2 linhas | Texto, lista, formulário curto, ações |
| Interação dentro | Nenhuma | Pode ter |
| Fecha | Ao tirar o mouse, sair do foco, Esc ou tocar fora | Ao clicar fora ou Esc |
| Recebe foco | Não | Sim |

Se tem algo para clicar ou ler com calma, é Popover.

## Variantes

Uma variante só: balão escuro (`--foreground`) com texto claro (`--background`) e seta apontando para o gatilho. Não há tooltip colorido por status.

## Tamanhos

Um tamanho só: a largura acompanha o texto até o máximo de 288px (uns 48 caracteres por linha). **Sem outra largura** (decisão da UX, 2026-11-26).

## Especificação

**Anatomia**

1. Gatilho: o elemento que o tooltip explica. Precisa receber foco.
2. Balão: o texto.
3. Seta: aponta para o gatilho.

**Medidas**

| Parte | Medida | Origem no código |
|---|---|---|
| Balão | largura do texto, até 288px; padding de 16px nas laterais e 8px em cima e embaixo; raio 8px; sem borda | `w-fit max-w-72`, `px-4 py-2`, `rounded-md` (`--radius`) |
| Seta | quadrado de 10px girado 45°, raio 2px | `size-2.5 rotate-45 rounded-xs` |
| Distância do gatilho | 0 (a seta encosta no gatilho); em cima e centralizado por padrão | posição `top`, alinhamento `center`, distância 0 |

**Cores**

| Parte | Fundo | Texto | Borda |
|---|---|---|---|
| Balão | `--foreground` | `--background` | sem borda |
| Seta | `--foreground` | não se aplica | sem borda |

O balão não tem estados de cor: ou está aberto, ou não existe.

**Tipografia:** `text-body-sm` (12/16px, peso 400).

**Tempos:** atraso de 500ms para abrir no mouse, no token `--delay-tooltip` (decidido em 17/12/2026); na hora com teclado e toque. Abre com esmaecimento, zoom de 95% e deslize de 8px a partir do gatilho, em `--duration-fast` (150ms), com `--ease-enter` na entrada e `--ease-exit` na saída. Camada `--z-overlay`.

## Conteúdo

- **Curto: 1 ou 2 linhas.** Um nome ("Editar"), uma frase ("Falta: anexar o contrato") ou uma explicação breve.
- **Só texto.** Sem link, botão, imagem, lista ou formatação.
- **Botão só com ícone:** o tooltip é o nome da ação, com verbo: "Editar", "Excluir chamado", "Abrir em nova aba". É dele que sai o nome acessível.
- **Botão bloqueado:** o tooltip diz o que falta, começando por "Falta:" quando é um requisito ("Falta: escolher o responsável"), ou o motivo quando é permissão ("Só o gestor da fila pode aprovar").
- **Não repita o rótulo visível.** Um botão "Salvar" não ganha tooltip "Salvar".
- **Atalho de teclado** pode vir no fim: "Buscar (Ctrl+K)".
- Sem ponto final em nome curto; com ponto final em frase completa.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Em cima do gatilho por padrão** (`top`), centralizado (`center`).
- Os outros lados existem (`bottom`, `left`, `right`). Use quando o de cima cobriria o que a pessoa precisa ver, ou no topo da tela. Se não houver espaço, o balão troca de lado sozinho.
- **Nunca cubra o resultado da ação**, como o menu que o botão acabou de abrir.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Sempre, até a pessoa chegar no gatilho |
| Abrindo | Aparece com fade e leve zoom, deslizando a partir do gatilho | Depois do atraso, ou na hora com teclado e toque |
| Aberto | Balão com seta | Enquanto o mouse, o foco ou o toque estão no gatilho |
| Desativado | Não abre | Quando o tooltip não deve aparecer naquele momento |

## Comportamento

- **Atraso de 500 ms** no mouse (`--delay-tooltip`), para não abrir quando o ponteiro só passa a caminho de um clique. O tempo é um só para a tela inteira e só muda com motivo.
- **Teclado:** abre quando o gatilho recebe foco pelo Tab e fecha ao sair dele ou com Esc. O tooltip nunca recebe foco.
- **Toque no celular e no tablet:** um toque no gatilho abre, outro toque no gatilho fecha, e um toque fora fecha. A opção "abrir pelo toque" decide quando o toque abre:

| Abrir pelo toque | O toque abre o tooltip? | Quando usar |
|---|---|---|
| automático (padrão) | Só quando o gatilho não é uma ação: ícone, ponto de ajuda, botão bloqueado | Quase sempre |
| sempre | Sempre, e a ação acontece junto | Botão de ação cujo tooltip precisa aparecer mesmo no toque |
| nunca | Nunca | Gatilho dentro de algo clicável (linha de tabela, card), em que o toque já age no que está em volta |

- **O gatilho precisa receber foco.** Um ícone solto ou um ponto de ajuda (?) vira um botão focável, senão o teclado não chega nele.
- **Botão bloqueado:** use o estado bloqueado do Button, com o tooltip. Ele já alcança foco e ponteiro para o tooltip abrir. Não ponha tooltip num botão desabilitado: ele não recebe foco nem ponteiro, e o tooltip nunca abre.

## Responsivo

- No celular não há mouse: o tooltip abre pelo toque, nas regras acima.
- A largura máxima de 288px cabe em telas de celular. Perto da borda, o balão se desloca para caber.
- Ponto de ajuda (?) no celular: área de toque de no mínimo 44px, mesmo com ícone pequeno.

## Acessibilidade

- **Nunca é a única forma de uma informação essencial.** O que a pessoa precisa para concluir a tarefa fica visível na tela. O tooltip complementa.
- **Exceções obrigatórias:** o nome do botão só com ícone e o motivo do botão bloqueado moram no tooltip (decisão 2 e Button). Por isso o toque abre o tooltip, e por isso o tooltip é obrigatório nesses dois casos.
- No botão só com ícone, o texto do tooltip vira o nome acessível (`aria-label`), sem precisar repetir.
- Não dependa só do mouse: abrir por foco e por toque é obrigatório, e o componente já faz.
- Contraste do balão: texto claro sobre fundo escuro, com os tokens `--background` e `--foreground`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Ícone de lápis com tooltip "Editar" | Ícone de lápis sem tooltip |
| Botão bloqueado com "Falta: anexar o contrato" | Botão desabilitado com tooltip que nunca abre |
| Tooltip de uma linha | Parágrafo de três linhas com lista |
| Popover para a ajuda com link "Saiba mais" | Tooltip com link dentro |
| Regra do campo escrita embaixo do campo | Regra do campo só no tooltip do (?) |
| Ponto de ajuda (?) num botão focável | Ícone (?) solto que o teclado não alcança |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/tooltip.tsx`.

| Conceito da ficha | Componente e props |
|---|---|
| Atraso da tela | `delay` do `TooltipProvider`; sem ele, o provider lê `--delay-tooltip` do tema ao montar (500 quando o token não existe) |
| Gatilho | `TooltipTrigger` |
| Balão | `TooltipContent`, com `side` (padrão `top`), `align` (padrão `center`), `sideOffset` (padrão 0) e `alignOffset` |
| Abrir pelo toque | `openOnTouch` no `Tooltip`: omitido é o automático (abre quando o gatilho não é uma ação), `true` sempre, `false` nunca |
| Desativado | `disabled` no `Tooltip` |
| Botão só com ícone ou bloqueado | a prop `tooltip` do `Button` (com `blocked` no bloqueado), que monta o tooltip e o `aria-label` |
| Ponto de ajuda (?) | `TooltipHelp`, com o texto da ajuda nos filhos: botão focável de 16px com área de toque de 44px abaixo de 768px, `label` (nome acessível, padrão "Ajuda") e `side`. O texto da ajuda também vira a descrição do botão (`aria-describedby`), e o toque abre o balão |

## O que muda no código

Nada pendente.
