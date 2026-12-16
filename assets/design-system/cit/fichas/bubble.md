# Bubble

**Para que serve:** o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA.
**Status:** `beta` · **Código:** `registry/cit/ui/bubble.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Secundário | `secondary` | **Pergunta da pessoa** |
| Fantasma | `ghost` | **Resposta da IA**: o texto sem balão, na largura toda |
| Perigo | `destructive` | Erro na resposta. Fundo `destructive-bg`, texto `destructive-ink`. Pronto no `MessageError` (ficha do Message) |

São só estas três (decisão 19). Sem `variant`, o balão é o Secundário.

**Saíram do DS** (decisão 19): Primário (`default`), Suave (`muted`), Tingido (`tinted`) e Contorno (`outline`). Seguem aceitas no código, com o mesmo visual, até a versão 2.0.0, mas não use em tela nova. Um papel novo no chat (por exemplo, a mensagem de um agente diferente da resposta da IA) entra como variante nova, com regra, quando um produto tiver o caso real.

O padrão do DS são três: `secondary` para a pessoa, `ghost` para a IA e `destructive` para erro. As outras quatro ficam no código até a UX decidir.

## Medidas

Raio de 12px (`rounded-lg`, igual ao card). Largura máxima de 80% da conversa; o `ghost` ocupa a largura toda. Espaço interno de 8px em cima e embaixo e 16px dos lados.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Resposta da IA sem balão (`ghost`) | Resposta longa dentro de balão estreito |
| Erro em `destructive`, com a ação de tentar de novo | Erro em texto vermelho solto |

## O que muda no código

- Reações (`BubbleReactions`) ficam fora do DS até um produto pedir.
- Tirar `default`, `muted`, `tinted` e `outline` do código na versão 2.0.0.
