# Bubble

**Para que serve:** o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O texto de uma mensagem da conversa com a IA, dentro do Message: a pergunta da pessoa (`secondary`) ou a resposta da IA (`ghost`) | Comentário numa tela de detalhe, fora de conversa → **Card** ou lista (ficha do Message) |
| O erro de uma resposta da IA (`destructive`), já pronto no balão de erro do Message | Aviso do sistema → **Alert** ou **Sonner** (ficha do Message) |
| | O turno inteiro, com avatar, cabeçalho e ações → **Message**, que leva o Bubble dentro |

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Secundário | `secondary` | **Pergunta da pessoa** |
| Fantasma | `ghost` | **Resposta da IA**: o texto sem balão, na largura toda |
| Perigo | `destructive` | Erro na resposta. Fundo `destructive-bg`, texto `destructive-ink`. Pronto no balão de erro do Message (ficha do Message) |

São só estas três (decisão 19). Sem variante, o balão é o Secundário.

**Saíram do DS** (decisão 19): Primário (`default`), Suave (`muted`), Tingido (`tinted`) e Contorno (`outline`). Seguem aceitas no código, com o mesmo visual, até a versão 2.0.0, mas não use em tela nova. Um papel novo no chat (por exemplo, a mensagem de um agente diferente da resposta da IA) entra como variante nova, com regra, quando um produto tiver o caso real.

O padrão do DS são três: `secondary` para a pessoa, `ghost` para a IA e `destructive` para erro. As outras quatro saem do código na versão 2.0.0 (decidido em 17/12/2026).

**Reações no balão:** ficam fora do DS até um produto pedir (decidido em 17/12/2026).

## Especificação

**Anatomia**

1. Balão: a caixa externa, que define a largura e o alinhamento (`start` ou `end`, herdado da mensagem).
2. Conteúdo: a superfície com fundo, borda, raio e o texto.

Vários balões seguidos formam um grupo, com 8px entre eles (`gap-2`).

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Raio | 12px, igual ao card | `rounded-lg` (`--radius-lg`) |
| Largura máxima | 80% da conversa; o `ghost` ocupa a largura toda | `max-w-[80%]`, `max-w-full` no `ghost` |
| Espaço interno | 8px em cima e embaixo e 16px dos lados; 0 no `ghost` | `px-4 py-2`, `p-0` no `ghost` |
| Borda | 1px, transparente salvo no `destructive` | `border border-transparent` |
| Raio do `ghost` | sem raio | `rounded-none` |

**Cores**

| Variante | Fundo | Texto | Borda | Fundo ao passar o mouse (balão clicável) |
|---|---|---|---|---|
| `secondary` | `secondary` | `secondary-foreground` | transparente | `secondary` com 5% de `foreground` |
| `ghost` | transparente | herdado (`foreground`) | nenhuma | `muted` (no escuro, `muted` a 50%), texto `foreground` |
| `destructive` | `destructive-bg` | `destructive-ink` | `destructive-border` | `destructive-bg` com 5% de `foreground` |

Balão clicável (botão ou link) recebe o contorno de foco do tema (`focus-ring`, 2px com 2px de afastamento) no foco pelo teclado.

**Tipografia**

| Peça | Estilo |
|---|---|
| Texto do balão | 14px com entrelinha 1,625: `text-body` no tamanho, no código `text-sm leading-relaxed` |

## Estados

| Estado | Quando | Como fica |
|---|---|---|
| Normal | Sempre | As cores da variante (tabela de cores) |
| Mouse em cima | Só no balão clicável (botão ou link) | O fundo de hover da variante (tabela de cores) |
| Foco | Só no balão clicável, pelo teclado | Contorno de 2px em `--ring`, afastado 2px (`focus-ring`, decisão 18) |

O balão não tem estado de carregando nem de desabilitado. O andamento da resposta (respondendo, interrompida, erro) é estado do Message, não do balão (ficha do Message).

## Comportamento

- **Alinhamento:** o balão segue o alinhamento da mensagem. No fim (`end`, a pessoa), ele vai para a direita; no início (`start`, a IA), para a esquerda.
- **Largura:** o balão cresce com o texto até 80% da conversa; o `ghost` usa a largura toda.
- **Texto longo** quebra a linha, e uma palavra ou endereço sem espaço quebra no meio para não vazar do balão. Nada é cortado.
- **Balão clicável:** só quando o balão inteiro leva a uma ação, e então ele é um botão ou um link de verdade, com o texto alinhado ao início. O balão comum não tem clique.
- Sem teclado próprio: o balão clicável segue o botão ou o link (Tab chega nele; Enter, e Espaço no botão, acionam).

## Acessibilidade

- O balão é um contêiner sem papel próprio: o leitor de tela lê o texto dele na ordem da conversa. Quem diz de quem é a mensagem e anuncia a resposta é o Message (ficha do Message).
- O balão clicável é um `button` ou um `a` com `href`, nunca um `div` com clique, para entrar no Tab e ser anunciado como botão ou link.
- Foco sempre visível no balão clicável.
- O erro nunca é só cor: o balão `destructive` traz o aviso escrito ("Não foi possível responder.") e a ação de tentar de novo (ficha do Message).
- As cores de texto das três variantes são os pares de texto do tema (`secondary-foreground` sobre `secondary`, `destructive-ink` sobre `destructive-bg`, e o texto da página no `ghost`), que passam de 4.5:1.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Resposta da IA sem balão (`ghost`) | Resposta longa dentro de balão estreito |
| Erro em `destructive`, com a ação de tentar de novo | Erro em texto vermelho solto |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/bubble.tsx`. Peças: `BubbleGroup`, `Bubble` (props `variant` e `align`), `BubbleContent` (aceita `render` para virar botão ou link) e `BubbleReactions` (`@deprecated`: fora do DS até um produto pedir). As variantes `default`, `muted`, `tinted` e `outline` estão marcadas `@deprecated` e saem do código na versão 2.0.0. O balão de erro pronto é o `MessageError`, da ficha do Message. Sem `variant`, vale `secondary`.

## O que muda no código

Nada pendente.
