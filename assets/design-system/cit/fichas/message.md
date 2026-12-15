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

## Ações da resposta

Nesta ordem, só ícone, com Tooltip e nome acessível:
1. **Copiar.** Vira check por 2 s e o rótulo passa a "Copiado".
2. **Resposta boa** e **Resposta ruim.** Botões que ficam marcados (`aria-pressed`). Marcar um desmarca o outro.
3. **Gerar de novo.** Só na última resposta da IA.

Na mensagem da pessoa, só **Editar**, e só na última.

## Estados

| Estado | Como fica |
|---|---|
| Respondendo | O texto chega aos poucos; o rodapé ainda não aparece |
| Respondida | Texto completo e o rodapé com as ações |
| Parada pela pessoa | O texto até onde chegou e a linha "Resposta interrompida." em `muted-foreground` |
| Erro | Bubble `destructive` com "Não foi possível responder." e o botão "Tentar novamente" |

## Acessibilidade

- A lista de mensagens fica numa região com `aria-live="polite"`: o leitor de tela anuncia a resposta quando ela termina, não a cada pedaço.
- As ações têm nome acessível e Tooltip com o mesmo texto.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Pergunta da pessoa à direita (`end`) e resposta à esquerda (`start`) | As duas do mesmo lado |
| Ações só no rodapé, só ícone com Tooltip | Botões com texto embaixo de cada resposta |
| Avatar só com várias pessoas | Avatar da IA em toda resposta |

## O que muda no código

- Estados de erro e "resposta interrompida" não vêm prontos: são montados com o Bubble `destructive` e o rodapé. Avaliar um componente pronto.
