# Message Scroller

**Para que serve:** a rolagem da conversa: acompanha a resposta enquanto chega e para quando a pessoa sobe para reler.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, com `@shadcn/react`

## Especificação

**Anatomia**

1. Moldura: ocupa a altura e a largura da área da conversa, sem rolar ela mesma.
2. Área que rola (`aria-label` "Mensagens"): a rolagem vertical, com a barra fina e a borda de baixo esmaecendo.
3. Lista (`role="log"`): as mensagens, uma embaixo da outra.
4. Item: cada mensagem da lista.
5. Botão de voltar ao fim: só ícone (seta para baixo), sobre a área, centralizado.

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Espaço entre mensagens | 24px | `gap-6` |
| Altura reservada para a mensagem fora da tela | 160px | `contain-intrinsic-size: auto 10rem` |
| Botão de voltar ao fim | 32px, Secundário | tamanho `icon-sm` do Button (`size-8`) |
| Distância do botão até a base da área | 16px | `bottom-4` |
| Barra de rolagem | fina, com espaço reservado | `scrollbar-thin`, `scrollbar-gutter-stable` |

**Cores**

| Peça | Estado | Token |
|---|---|---|
| Botão de voltar ao fim | normal | fundo `background`, texto `foreground`, borda `border` |
| Botão de voltar ao fim | mouse em cima | fundo `muted`, texto `foreground` |

**Tempos**

| Momento | Valor |
|---|---|
| Botão aparecendo | 200ms, curva `cubic-bezier(0.23, 1, 0.32, 1)`, sobe e cresce de 95% a 100% |
| Botão saindo | 400ms, curva `cubic-bezier(0.7, 0, 0.84, 0)`, desce e some |

## Comportamento

- **Acompanha a resposta** enquanto a pessoa está no fim da conversa.
- **Para de acompanhar** quando a pessoa sobe para reler. Não puxa a tela de volta.
- **Botão de voltar ao fim:** aparece quando a pessoa não está no fim. Só ícone (seta para baixo), Secundário, 32px, centralizado acima do campo. Nome acessível "Ir para a mensagem mais recente".
- **Mensagens fora da tela** não são desenhadas (`content-visibility`), para a conversa longa não pesar.

## Acessibilidade

- A lista é um `role="log"` com `aria-live="off"`: não anuncia cada pedaço da resposta. Quem anuncia, uma vez no fim, é a mensagem com estado (ficha do Message).
- Os textos do botão são configuráveis, em pt-BR por padrão (ADR-0014): "Ir para a mensagem mais recente" e, para o botão que leva ao início, "Ir para o início da conversa".
- **A área que rola é uma região focável** (as setas rolam a conversa), com o foco de 2px em `--ring` desenhado por dentro da borda (corrigido em 20/12/2026).
- **Foco depois de "Ir para a mensagem mais recente":** o botão some depois do clique, e o foco vai para a área que rola. Não cai no início da página, e as setas continuam rolando a conversa (corrigido em 20/12/2026).
- Com "reduzir movimento", a rolagem não anima.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Conversa numa área com altura definida | Conversa que empurra a página inteira |
| Campo de pergunta fixo embaixo, fora da rolagem | Campo de pergunta que rola junto |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/message-scroller.tsx`, sobre o primitivo `@shadcn/react/message-scroller`.

| Parte | Componente |
|---|---|
| Moldura | `MessageScroller` (e `MessageScrollerProvider` por fora) |
| Área que rola | `MessageScrollerViewport` (`aria-label` padrão "Mensagens") |
| Lista | `MessageScrollerContent` (já vem com `aria-live="off"`) |
| Item | `MessageScrollerItem` (`scrollAnchor`) |
| Botão de voltar ao fim | `MessageScrollerButton` (`direction`, `toEndLabel`, `toStartLabel`) |

Acompanhar a resposta é o `autoScroll` do primitivo. Os ganchos `useMessageScroller`, `useMessageScrollerScrollable` e `useMessageScrollerVisibility` são exportados para quem precisa do estado da rolagem.

## O que muda no código

Nada pendente.
