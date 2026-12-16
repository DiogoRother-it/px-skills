# Message Scroller

**Para que serve:** a rolagem da conversa: acompanha a resposta enquanto chega e para quando a pessoa sobe para reler.
**Status:** `beta` · **Código:** `registry/cit/ui/message-scroller.tsx` · **Base:** AI Elements do shadcn, com `@shadcn/react`

## Comportamento

- **Acompanha a resposta** enquanto a pessoa está no fim da conversa (`autoScroll`).
- **Para de acompanhar** quando a pessoa sobe para reler. Não puxa a tela de volta.
- **Botão de voltar ao fim:** aparece quando a pessoa não está no fim. Só ícone (seta para baixo), Secundário, 32px, centralizado acima do campo. Nome acessível "Ir para a mensagem mais recente" (`toEndLabel`).
- **Mensagens fora da tela** não são desenhadas (`content-visibility`), para a conversa longa não pesar.

## Acessibilidade

- A lista (`MessageScrollerContent`) é um `role="log"` com `aria-live="off"`: não anuncia cada pedaço da resposta. Quem anuncia, uma vez no fim, é o `Message` com `status` (ficha do Message).
- Os textos do botão vêm por prop, em pt-BR por padrão (ADR-0014).
- Com "reduzir movimento", a rolagem não anima.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Conversa numa área com altura definida | Conversa que empurra a página inteira |
| Campo de pergunta fixo embaixo, fora da rolagem | Campo de pergunta que rola junto |
