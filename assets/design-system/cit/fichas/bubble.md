# Bubble

**Para que serve:** o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS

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

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Resposta da IA sem balão (`ghost`) | Resposta longa dentro de balão estreito |
| Erro em `destructive`, com a ação de tentar de novo | Erro em texto vermelho solto |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/bubble.tsx`. Peças: `BubbleGroup`, `Bubble` (props `variant` e `align`), `BubbleContent` (aceita `render` para virar botão ou link) e `BubbleReactions`. O balão de erro pronto é o `MessageError`, da ficha do Message. Sem `variant`, vale `secondary`.

## O que muda no código

- Reações (`BubbleReactions`) ficam fora do DS até um produto pedir.
- Tirar `default`, `muted`, `tinted` e `outline` do código na versão 2.0.0.
