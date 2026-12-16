# Message

**Para que serve:** mostrar uma mensagem da conversa com a IA ou com uma pessoa: o turno, o avatar, o cabeçalho e o rodapé com as ações.
**Status:** `beta` · **Código:** `registry/cit/ui/message.tsx` · **Base:** AI Elements do shadcn, ajustado ao DS (prancha 05 da vitrine)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Uma pergunta ou resposta numa conversa com a IA | Comentário numa tela de detalhe, fora de conversa → **Card** ou lista |
| A resposta tem ações (copiar, avaliar, gerar de novo) | Aviso do sistema → **Alert** ou **Sonner** |

**Parecidos:** o Message é o turno; o **Bubble** é o balão dentro dele. Toda mensagem tem os dois.

## Partes

| Parte | Nome no código | O que leva |
|---|---|---|
| Grupo | `MessageGroup` | Várias mensagens seguidas da mesma pessoa |
| Mensagem | `Message` | `align="start"` (IA) ou `align="end"` (a pessoa) |
| Avatar | `MessageAvatar` | Opcional. Só quando há mais de duas pessoas na conversa |
| Cabeçalho | `MessageHeader` | Opcional: nome e hora |
| Conteúdo | `MessageContent` | O Bubble, anexos e blocos de código |
| Rodapé | `MessageFooter` | As ações da resposta |
| Interrompida | `MessageStopped` | A linha "Resposta interrompida.", depois do texto que chegou |
| Erro | `MessageError` | O Bubble `destructive` com o aviso e o botão "Tentar novamente" |

## Ações da resposta

Nesta ordem, só ícone, com Tooltip e nome acessível:
1. **Copiar.** Vira check por 2 s e o rótulo passa a "Copiado".
2. **Resposta boa** e **Resposta ruim.** Botões que ficam marcados (`aria-pressed`). Marcar um desmarca o outro.
3. **Gerar de novo.** Só na última resposta da IA.

Na mensagem da pessoa, só **Editar**, e só na última.

## Estados

| Estado | `status` | Como fica |
|---|---|---|
| Respondendo | `streaming` | O texto chega aos poucos; o rodapé ainda não aparece |
| Respondida | `done` | Texto completo e o rodapé com as ações |
| Parada pela pessoa | `stopped` | O texto até onde chegou e a linha "Resposta interrompida." em `muted-foreground` (`MessageStopped`) |
| Erro | `error` | Bubble `destructive` com "Não foi possível responder." e o botão Secundário pequeno "Tentar novamente" (`MessageError`) |

O `status` vai no `Message` da resposta da IA. A resposta nova nasce `streaming` e passa para `done`, `stopped` ou `error`; é essa troca que faz o anúncio (ver Acessibilidade).

```tsx
<Message status={status}>
  <MessageContent>
    {status === "error" ? (
      <MessageError onRetry={tentarDeNovo} />
    ) : (
      <Bubble variant="ghost">
        <BubbleContent>{texto}</BubbleContent>
      </Bubble>
    )}
    {status === "stopped" && <MessageStopped />}
    {status === "done" && <MessageFooter>{/* ações */}</MessageFooter>}
  </MessageContent>
</Message>
```

| Peça | Prop | Padrão | O que faz |
|---|---|---|---|
| `Message` | `status` | nenhum | `streaming`, `done`, `stopped` ou `error`. Sem ele, a mensagem não anuncia nada (a pergunta da pessoa fica sem) |
| `Message` | `announcement` | o texto da mensagem na tela | Texto anunciado no fim, no lugar do que está na tela |
| `MessageStopped` | `label` | "Resposta interrompida." | O texto da linha |
| `MessageError` | `label` | "Não foi possível responder." | O aviso |
| `MessageError` | `retryLabel` | "Tentar novamente" | O rótulo do botão |
| `MessageError` | `onRetry` | nenhum | Tentar de novo. Sem ele, não há botão. Se devolver uma Promise, o botão fica carregando (o `loading` do Button) até ela terminar, dando certo ou não |
| `MessageError` | `retrying` | o tempo da Promise | Carregando controlado por fora |

## Acessibilidade

- O leitor de tela anuncia a resposta uma vez, quando ela termina, não a cada pedaço. Vem pronto no `Message` com `status`: ele tem a própria região `aria-live="polite"`, que fica vazia no `streaming` e recebe o texto ao passar para `done`, `stopped` (o texto que chegou e "Resposta interrompida.") ou `error` ("Não foi possível responder."). O texto sai da região depois de 7 s, para não ser lido de novo quando a pessoa percorre a conversa.
- Só a troca de estado anuncia: a mensagem que já abre `done` (o histórico) fica quieta.
- A lista do `MessageScrollerContent` vem com `aria-live="off"`, para não anunciar cada pedaço por conta própria. Não ponha `aria-live` na lista.
- Enquanto responde, a mensagem fica com `aria-busy`.
- As ações têm nome acessível e Tooltip com o mesmo texto.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Pergunta da pessoa à direita (`end`) e resposta à esquerda (`start`) | As duas do mesmo lado |
| Ações só no rodapé, só ícone com Tooltip | Botões com texto embaixo de cada resposta |
| Avatar só com várias pessoas | Avatar da IA em toda resposta |

## O que muda no código

Nada pendente. Os estados de erro e de resposta interrompida e o anúncio no fim vêm prontos (`MessageError`, `MessageStopped` e `status`).

## A decidir pela UX

- **Continuar ou gerar de novo na resposta interrompida:** a ficha não prevê ação própria. Hoje só a linha; o "Gerar de novo" do rodapé continua valendo se o produto mostrar o rodapé.
- **Rodapé na resposta interrompida e no erro:** aparece ou não (copiar o que chegou, avaliar).
- **Tamanho da linha "Resposta interrompida.":** hoje 14px, o do texto da mensagem.
- **Lugar e variante do "Tentar novamente":** hoje dentro do balão de erro, embaixo do aviso, Secundário pequeno.
- **Foco depois de "Tentar novamente":** o balão de erro sai e a resposta volta a chegar; para onde o foco vai.
- **Detalhe do erro** (código, motivo): não previsto; o `MessageError` não mostra.
