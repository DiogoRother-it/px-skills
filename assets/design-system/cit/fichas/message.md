# Message

**Para que serve:** mostrar uma mensagem da conversa com a IA ou com uma pessoa: o turno, o avatar, o cabeçalho e o rodapé com as ações.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** AI Elements do shadcn, ajustado ao DS (prancha 05 da vitrine)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Uma pergunta ou resposta numa conversa com a IA | Comentário numa tela de detalhe, fora de conversa → **Card** ou lista |
| A resposta tem ações (copiar, avaliar, gerar de novo) | Aviso do sistema → **Alert** ou **Sonner** |

**Parecidos:** o Message é o turno; o **Bubble** é o balão dentro dele. Toda mensagem tem os dois.

## Partes

| Parte | Identificador | O que leva |
|---|---|---|
| Grupo | `message-group` | Várias mensagens seguidas da mesma pessoa |
| Mensagem | `message` | Alinhamento `start` (IA) ou `end` (a pessoa) |
| Avatar | `message-avatar` | Opcional. Só quando há mais de duas pessoas na conversa |
| Cabeçalho | `message-header` | Opcional: nome e hora |
| Conteúdo | `message-content` | O Bubble, anexos e blocos de código |
| Rodapé | `message-footer` | As ações da resposta |
| Interrompida | `message-stopped` | A linha "Resposta interrompida.", com a ação "Continuar", depois do texto que chegou |
| Erro | `message-error` | O Bubble `destructive` com o aviso e o botão "Tentar novamente" |

## Alinhamento

| Alinhamento | Identificador | Quando usar |
|---|---|---|
| Início | `start` | Resposta da IA (padrão) |
| Fim | `end` | Pergunta da pessoa: a mensagem se inverte (avatar à direita) e o conteúdo e o rodapé encostam à direita |

## Especificação

**Anatomia**

1. Grupo: as mensagens seguidas da mesma pessoa, uma embaixo da outra.
2. Mensagem: a linha do turno, com o avatar e o conteúdo lado a lado.
3. Avatar (opcional): redondo, alinhado à base da mensagem.
4. Cabeçalho (opcional): nome e hora, acima do conteúdo.
5. Conteúdo: o Bubble, anexos e blocos de código, empilhados.
6. Linha "Resposta interrompida." com a ação "Continuar" (só no estado `stopped`), depois do Bubble.
7. Rodapé: as ações da resposta, embaixo do conteúdo.

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Espaço entre mensagens do grupo | 8px | `gap-2` |
| Espaço entre avatar e conteúdo | 8px | `gap-2` |
| Espaço entre as peças do conteúdo | 8px | `gap-2` |
| Largura mínima do avatar | 32px | `min-w-8` |
| Raio do avatar | redondo | `rounded-full` |
| Avatar com rodapé | sobe 32px, para alinhar à base do balão e não do rodapé | `-translate-y-8` |
| Recuo lateral do cabeçalho, do rodapé e da linha interrompida | 16px (0 quando o balão é `ghost`, para alinhar ao texto) | `px-4` |
| Espaço entre o aviso de erro e o botão | 8px | `gap-2` |
| Botão "Tentar novamente" | Secundário, tamanho `sm` | ficha do Button |
| Ação "Continuar" | Button variante Link, tamanho `sm`, sem recuo lateral, 8px depois do texto da linha (decidido em 21/12/2026) | ficha do Button, guia de escolha (ação de baixo destaque dentro de um texto) |

**Cores**

| Peça | Token |
|---|---|
| Fundo do avatar | `muted` |
| Texto do cabeçalho e do rodapé | `muted-foreground` |
| Linha "Resposta interrompida." | `muted-foreground` |
| Balão de erro | fundo `destructive-bg`, texto `destructive-ink`, borda `destructive-border` (ficha do Bubble) |

**Tipografia**

| Peça | Estilo |
|---|---|
| Texto da mensagem | `text-body` (14/20px), no código `text-sm` |
| Cabeçalho e rodapé | 12/16px, peso 500: `text-caption`, no código `text-xs font-medium` |
| Linha "Resposta interrompida." | `text-body` (14/20px), no código `text-sm`; fica em 14px, o tamanho do texto da mensagem (decidido em 17/12/2026) |

## Ações da resposta

Nesta ordem, só ícone, com Tooltip e nome acessível:
1. **Copiar.** Vira check por 2 s e o rótulo passa a "Copiado".
2. **Resposta boa** e **Resposta ruim.** Botões que ficam marcados (`aria-pressed`). Marcar um desmarca o outro.
3. **Gerar de novo.** Só na última resposta da IA.

Na mensagem da pessoa, só **Editar**, e só na última.

## Estados

| Estado | Identificador | Como fica |
|---|---|---|
| Respondendo | `streaming` | O texto chega aos poucos; o rodapé ainda não aparece |
| Respondida | `done` | Texto completo e o rodapé com as ações |
| Parada pela pessoa | `stopped` | O texto até onde chegou, a linha "Resposta interrompida." em `muted-foreground` com a ação "Continuar", e o rodapé, para copiar o que chegou |
| Erro | `error` | Bubble `destructive` com "Não foi possível responder." e o botão Secundário pequeno "Tentar novamente"; sem rodapé |

**Resposta interrompida e erro** (decidido em 17/12/2026):

- A resposta interrompida tem ação própria: "Continuar", na linha "Resposta interrompida.". É um Link pequeno logo depois do texto da linha, e não um botão com fundo (decidido em 21/12/2026): a ação é de baixo destaque e fica junto da frase que a explica.
- O rodapé aparece na resposta interrompida (para copiar o que chegou). Na resposta com erro, não aparece.
- O "Tentar novamente" fica dentro do balão de erro, embaixo do aviso, como botão Secundário pequeno.
- Depois de "Tentar novamente", o foco vai para o campo de pergunta.
- O balão de erro não mostra detalhe (código, motivo). O código do erro vai para o log.

O estado vale para a mensagem da resposta da IA. A resposta nova nasce `streaming` e passa para `done`, `stopped` ou `error`; é essa troca que faz o anúncio (ver Acessibilidade). A pergunta da pessoa não tem estado e não anuncia nada.

**Textos e opções**

| Opção | Padrão | O que faz |
|---|---|---|
| Texto anunciado | o texto da mensagem na tela | Texto anunciado no fim, no lugar do que está na tela |
| Texto da linha interrompida | "Resposta interrompida." | O texto da linha |
| Aviso de erro | "Não foi possível responder." | O texto do balão de erro |
| Rótulo do botão de erro | "Tentar novamente" | O rótulo do botão |
| Rótulo da ação de continuar | "Continuar" | O rótulo da ação na linha interrompida |
| Ação de continuar | nenhuma | "Continuar" só aparece se o produto oferecer a ação de continuar a resposta |
| Campo de pergunta | nenhum | O campo que recebe o foco depois de "Tentar novamente" e de "Continuar". O produto informa qual é |
| Ação de tentar de novo | nenhuma | O botão "Tentar novamente" só aparece se o produto oferecer a ação de tentar de novo. Se a ação demora, o botão fica carregando até ela terminar, dando certo ou não |
| Carregando do botão | o tempo da ação | O produto pode controlar o carregando por fora |

## Acessibilidade

- O leitor de tela anuncia a resposta uma vez, quando ela termina, não a cada pedaço. A mensagem com estado tem a própria região `aria-live="polite"` (`aria-atomic="true"`, visualmente oculta), que fica vazia no `streaming` e recebe o texto ao passar para `done`, `stopped` (o texto que chegou e "Resposta interrompida.") ou `error` ("Não foi possível responder."). O texto sai da região depois de 7 s, para não ser lido de novo quando a pessoa percorre a conversa.
- Só a troca de estado anuncia: a mensagem que já abre `done` (o histórico) fica quieta.
- O texto anunciado é o conteúdo da mensagem como está na tela, sem botões, cabeçalho, rodapé nem o que é `aria-hidden="true"`; blocos seguidos viram frases separadas.
- A lista do Message Scroller vem com `aria-live="off"`, para não anunciar cada pedaço por conta própria. Não ponha `aria-live` na lista.
- Enquanto responde, a mensagem fica com `aria-busy`.
- Depois de "Continuar", a linha interrompida sai da tela e o foco não fica perdido: vai para o campo de pergunta, quando o produto informa qual é, ou para a própria mensagem que volta a responder, que recebe o foco só por script, sem entrar na ordem do Tab (corrigido em 21/12/2026). Na mensagem, o foco vindo do teclado mostra o contorno de foco do DS (corrigido em 21/12/2026).
- As ações têm nome acessível e Tooltip com o mesmo texto.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Pergunta da pessoa à direita (`end`) e resposta à esquerda (`start`) | As duas do mesmo lado |
| Ações só no rodapé, só ícone com Tooltip | Botões com texto embaixo de cada resposta |
| Avatar só com várias pessoas | Avatar da IA em toda resposta |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/message.tsx`.

| Parte | Componente |
|---|---|
| Grupo | `MessageGroup` |
| Mensagem | `Message` (`align="start"` ou `align="end"`) |
| Avatar | `MessageAvatar` |
| Cabeçalho | `MessageHeader` |
| Conteúdo | `MessageContent` |
| Rodapé | `MessageFooter` |
| Interrompida | `MessageStopped` |
| Erro | `MessageError` |

```tsx
<Message status={status}>
  <MessageContent>
    {status === "error" ? (
      <MessageError onRetry={tentarDeNovo} focusAfterRetry={campoRef} />
    ) : (
      <Bubble variant="ghost">
        <BubbleContent>{texto}</BubbleContent>
      </Bubble>
    )}
    {status === "stopped" && <MessageStopped onContinue={continuar} />}
    {(status === "done" || status === "stopped") && <MessageFooter>{/* ações */}</MessageFooter>}
  </MessageContent>
</Message>
```

| Peça | Prop | Padrão | O que faz |
|---|---|---|---|
| `Message` | `status` | nenhum | `streaming`, `done`, `stopped` ou `error`. Sem ele, a mensagem não anuncia nada (a pergunta da pessoa fica sem) |
| `Message` | `announcement` | o texto da mensagem na tela | Texto anunciado no fim, no lugar do que está na tela |
| `MessageStopped` | `label` | "Resposta interrompida." | O texto da linha |
| `MessageStopped` | `continueLabel` | "Continuar" | O rótulo da ação |
| `MessageStopped` | `onContinue` | nenhum | Continuar a resposta. Sem ele, a linha não mostra "Continuar". A ação é `<Button variant="link" size="sm" className="px-0">` |
| `MessageError` | `label` | "Não foi possível responder." | O aviso |
| `MessageError` | `retryLabel` | "Tentar novamente" | O rótulo do botão |
| `MessageError` | `onRetry` | nenhum | Tentar de novo. Sem ele, não há botão. Se devolver uma Promise, o botão fica carregando (o `loading` do Button) até ela terminar, dando certo ou não |
| `MessageError` | `retrying` | o tempo da Promise | Carregando controlado por fora |
| `MessageStopped` | `focusAfterContinue` | a mensagem | Ref do campo de pergunta: recebe o foco depois do clique em "Continuar". Sem ela, o foco vai para o elemento `data-slot="message"`, que ganha `tabIndex={-1}` e o `focus-visible:focus-ring` (corrigido em 21/12/2026) |
| `MessageError` | `focusAfterRetry` | nenhum | Ref do campo de pergunta: recebe o foco logo depois do clique em "Tentar novamente" (no quadro seguinte, quando o balão de erro já pode ter saído) |

O que o React já faz sozinho: o `Message` com `status` cria a região `aria-live` (`sr-only`), lê o texto da tela numa cópia do `MessageContent`, limpa o anúncio depois de 7 s (`TEMPO_DO_ANUNCIO`) e põe `aria-busy` no `streaming`. O `MessageScrollerContent` já vem com `aria-live="off"`.

## O que muda no código

Nada pendente.
