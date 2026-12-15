# Bubble

**Para que serve:** o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA.
**Status:** `beta` · **Código:** `registry/cit/ui/bubble.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Secundário | `secondary` | **Pergunta da pessoa** |
| Fantasma | `ghost` | **Resposta da IA**: o texto sem balão, na largura toda |
| Perigo | `destructive` | Erro na resposta. Fundo `destructive-bg`, texto `destructive-ink` |
| Primário | `default` | A decidir pela UX: balão verde cheio |
| Suave | `muted` | A decidir pela UX |
| Tingido | `tinted` | A decidir pela UX |
| Contorno | `outline` | A decidir pela UX |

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
- Decidir se `default`, `muted`, `tinted` e `outline` ficam.
