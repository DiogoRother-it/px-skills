# Telas de IA

**Para que serve:** montar as telas de conversa com a IA e com os agentes: a conversa, a resposta com as ações, o campo de pergunta, as sugestões, o raciocínio, as fontes, as tarefas do agente e a aprovação de uma ação do agente.
**Status:** `beta` · **Código:** sem componente próprio. Os blocos são montados com as peças do @cit: `registry/cit/ui/message.tsx`, `bubble.tsx`, `message-scroller.tsx`, `input-group.tsx`, `attachment.tsx`, `item.tsx` e `trace.tsx`. **Referência:** prancha 05 da vitrine (`apps/vitrine/src/routes/vitrine/-components/preview-05/`). **Base:** AI Elements do shadcn, ajustado ao DS.

**Por que uma ficha só** (decisão do PX, 16/12/2026). Os oito blocos dividem as mesmas regras: o que a aprovação diz, a ordem dos botões, o status com ícone e texto, o anúncio da resposta só no fim, o parar, o erro com saída, a rolagem e o movimento reduzido. Separados, cada bloco repetiria essas regras. As fichas das sete peças continuam e valem por cima desta no detalhe de cada peça: [Message](message.md), [Bubble](bubble.md), [Message Scroller](message-scroller.md), [Input Group](input-group.md), [Attachment](attachment.md), [Item](item.md) e [Trace](trace.md). Esta ficha diz como as peças se juntam em cada bloco.

**São montagens, sem regra de IA.** Os blocos mostram o que o produto passa: o texto da resposta, o status, as fontes, as etapas e a ação a aprovar. Quem decide o que a IA responde, quais fontes usa, o que o agente pode fazer e o que precisa de aprovação é o produto.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Uma conversa com a IA ou com um agente | Comentário numa tela de detalhe, fora de conversa → **Card** ou lista (ficha do Message) |
| A IA responde e a pessoa pode copiar, avaliar ou gerar de novo | Aviso do sistema → **Alert** ou **Sonner** (ficha do Message) |
| O campo onde a pessoa pergunta à IA, com anexos | Campo com só um ícone ou prefixo → **Input**; busca com lista de resultados → **Combobox** ou **Command** (ficha do Input Group) |
| Arquivo anexado à pergunta | Área de enviar arquivos num formulário → **Upload** (ficha do Attachment) |
| O agente pede aprovação para agir | A pessoa confirma uma ação que ela mesma pediu, fora da conversa → **Alert Dialog** |

## Os oito blocos

| Bloco | Use para | Peças | Regra principal |
|---|---|---|---|
| [Chat](#chat) | A conversa inteira, da pergunta à resposta | Message Scroller, Message, Bubble | Pessoa à direita em `secondary`, IA à esquerda em `ghost`; a rolagem acompanha a resposta e para quando a pessoa sobe |
| [Message](#message) | Uma resposta da IA com as ações | Message, Bubble, Button | Ações só no rodapé, só ícone com Tooltip: copiar, resposta boa, resposta ruim, gerar de novo |
| [Prompt Input](#prompt-input) | O campo de pergunta | Input Group, Attachment, Button | Enter envia, Shift + Enter quebra a linha; Enviar vira Parar enquanto a IA responde |
| [Suggestion](#suggestion) | Perguntas prontas para clicar | Button | Secundário pequeno, em fila que rola de lado; o clique envia |
| [Reasoning](#reasoning) | O raciocínio da IA | Trace | "Pensando" aberto enquanto pensa; "Pensou por N s" fechado ao terminar |
| [Sources](#sources) | As fontes que a IA usou | Trace | "Usou N fontes", fechado; os links abrem em outra aba |
| [Task](#task) | O que o agente está fazendo, etapa por etapa | Trace | Título no presente enquanto roda e no passado ao terminar; uma linha por etapa, com status |
| [Confirmation](#confirmation) | A pessoa aprova ou recusa a ação do agente | Item, Button | A pergunta diz a ação, a descrição diz o impacto; Recusar antes, a aprovação nomeada pela ação à direita; depois vira o registro |

Os **estados da resposta** (respondendo, respondida, interrompida e erro) não são um bloco à parte: vêm prontos no Message e valem para toda resposta da IA ([Estados da resposta](#estados-da-resposta)).

## Regras de toda tela de IA

1. **A aprovação diz o que vai acontecer.** O botão de aprovar é nomeado pela ação ("Isolar servidor"), nunca "Aprovar" ou "OK" (ficha do Item).
2. **Recusar antes, a ação à direita.** Recusar em Secundário e a aprovação em Primário, por último, à direita. Ação irreversível e grave: a aprovação usa Perigo (ficha do Item).
3. **O impacto vai na descrição.** O que acontece e quem é afetado ("6 serviços ficam fora do ar até ele voltar"). Nunca pedir aprovação sem dizer o que muda (ficha do Item).
4. **Status nunca só pela cor.** Toda etapa, anexo e linha de trace tem ícone e texto; o erro diz o motivo (fichas do Trace e do Attachment).
5. **Anúncio só no fim.** O leitor de tela ouve a resposta uma vez, quando ela termina, pela região do `Message` com `status`. A lista da conversa fica com `aria-live="off"`; não ponha `aria-live` nela (fichas do Message e do Message Scroller).
6. **A pessoa pode parar.** Enquanto a IA responde, o Enviar vira Parar. Parar mantém o que já chegou e mostra "Resposta interrompida." (fichas do Input Group e do Message).
7. **Erro tem saída.** A resposta com erro vem no balão `destructive` com "Tentar novamente"; o anexo com erro diz o motivo e pode ser removido; a etapa com erro diz o motivo (fichas do Message, do Attachment e do Trace).
8. **A rolagem respeita quem lê.** A conversa acompanha a resposta só enquanto a pessoa está no fim; quando ela sobe para reler, a tela não é puxada de volta, e aparece o botão de voltar ao fim (ficha do Message Scroller).
9. **Reduzir movimento.** Com "reduzir movimento", o brilho do título, o ícone girando e a rolagem animada param (fichas do Trace e do Message Scroller). O ícone girando é do produto: ponha `motion-reduce:animate-none` nele, como na prancha.

Valem também as regras de todo o DS: foco com contorno de 2px na cor `--ring` (decisão 18), área de toque de 44 × 44px abaixo de 768px (decisão 18, já vem no Button), botão só ícone com Tooltip (ficha do Button), textos por prop em pt-BR (ADR-0014), sem travessão e sem caixa alta.

## Chat

A conversa inteira: as perguntas da pessoa, as respostas da IA e a rolagem.

**Anatomia**

| Peça | Nome no código | O que leva |
|---|---|---|
| Área da conversa | `MessageScrollerProvider`, `MessageScroller`, `MessageScrollerViewport` | Altura definida pelo produto; `autoScroll` para acompanhar a resposta |
| Lista | `MessageScrollerContent` | `role="log"`, nome "Mensagens", `aria-live="off"` |
| Cada mensagem | `MessageScrollerItem` com `Message` | `align="end"` para a pessoa, `align="start"` para a IA |
| Balão | `Bubble` dentro do `MessageContent` | `secondary` para a pessoa, `ghost` para a IA, `destructive` para o erro (decisão 19) |
| Voltar ao fim | `MessageScrollerButton` | Só ícone (seta para baixo), Secundário, 32px, centralizado acima do campo |
| Grupo, avatar, cabeçalho | `MessageGroup`, `MessageAvatar`, `MessageHeader` | Opcionais. Avatar só quando há mais de duas pessoas na conversa |

**Balão** (decisão 19): só três variantes. `secondary` é o padrão e é a pergunta da pessoa; `ghost` é a resposta da IA, sem balão, na largura toda; `destructive` é o erro, pronto no `MessageError`. Primário, Suave, Tingido e Contorno saíram do DS: seguem aceitas no código até a 2.0.0, sem uso em tela nova. Papel novo no chat (a mensagem de um agente diferente da resposta da IA, por exemplo) entra como variante nova, com regra, quando houver caso real.

**Estados:** a conversa acompanha a resposta enquanto a pessoa está no fim; para de acompanhar quando ela sobe; o botão de voltar ao fim aparece quando ela não está no fim. As mensagens fora da tela não são desenhadas (`content-visibility`). Os estados de cada resposta estão em [Estados da resposta](#estados-da-resposta).

**Textos padrão:** nome da lista "Mensagens" (`aria-label`); botão "Ir para a mensagem mais recente" (`toEndLabel`) e "Ir para o início da conversa" (`toStartLabel`).

**Acessibilidade:** a lista é um `role="log"` que não anuncia nada por conta própria; quem anuncia é o `Message` com `status`, uma vez, no fim. Com "reduzir movimento", a rolagem não anima.

**Responsivo:** balão da pessoa com largura máxima de 80% da conversa; a resposta da IA (`ghost`) na largura toda. O botão de voltar ao fim tem a área de toque de 44px abaixo de 768px (Button).

| Faça | Não faça |
|---|---|
| Pergunta da pessoa à direita (`end`) e resposta à esquerda (`start`) | As duas do mesmo lado |
| Conversa numa área com altura definida | Conversa que empurra a página inteira |
| Campo de pergunta fixo embaixo, fora da rolagem | Campo de pergunta que rola junto |
| Resposta da IA sem balão (`ghost`) | Resposta longa dentro de balão estreito |
| Avatar só com várias pessoas | Avatar da IA em toda resposta |

## Message

Uma resposta da IA com as ações no rodapé.

**Anatomia:** `Message` (com `status`) › `MessageContent` › `Bubble variant="ghost"` com o texto › `MessageFooter` com as ações.

**Ações da resposta**, nesta ordem, só ícone (Button Fantasma `icon-sm`), com Tooltip e nome acessível:

| Ação | Ícone | Comportamento |
|---|---|---|
| Copiar | copiar | Vira check por 2 s e o rótulo passa a "Copiado" |
| Resposta boa | polegar para cima | Fica marcada (`aria-pressed`); marcar uma desmarca a outra; clicar de novo desmarca |
| Resposta ruim | polegar para baixo | Igual à anterior |
| Gerar de novo | setas em círculo | Só na última resposta da IA |

Na mensagem da pessoa, só **Editar**, e só na última.

**Estados:** o rodapé só aparece com a resposta `done` (ver [Estados da resposta](#estados-da-resposta)).

**Textos padrão:** "Copiar", "Copiado", "Resposta boa", "Resposta ruim", "Gerar de novo", "Editar".

**Acessibilidade:** cada ação tem nome acessível igual ao Tooltip; avaliar usa `aria-pressed`.

**Responsivo:** as ações têm a área de toque de 44px abaixo de 768px (Button).

| Faça | Não faça |
|---|---|
| Ações só no rodapé, só ícone com Tooltip | Botões com texto embaixo de cada resposta |
| "Gerar de novo" só na última resposta | "Gerar de novo" em todo o histórico |

### Estados da resposta

Prontos no `Message`: o `status` vai na resposta da IA, nasce `streaming` e passa para `done`, `stopped` ou `error`.

| Estado | `status` | Como fica | O leitor de tela ouve |
|---|---|---|---|
| Respondendo | `streaming` | O texto chega aos poucos; sem rodapé; `aria-busy` | Nada |
| Respondida | `done` | Texto completo e o rodapé com as ações | A resposta, uma vez |
| Interrompida | `stopped` | O texto até onde chegou e a linha "Resposta interrompida." em `muted-foreground` (`MessageStopped`) | O que chegou e "Resposta interrompida." |
| Erro | `error` | Balão `destructive` com "Não foi possível responder." e o botão Secundário pequeno "Tentar novamente" (`MessageError`) | "Não foi possível responder." |

- **Só a troca de estado anuncia.** A mensagem que já abre `done` (o histórico) fica quieta. O texto sai da região depois de 7 s, para não ser lido de novo quando a pessoa percorre a conversa.
- **`announcement`** troca o texto anunciado quando o da tela não serve.
- **Tentar novamente:** sem `onRetry`, não há botão. Se `onRetry` devolver uma Promise, o botão fica carregando até ela terminar.
- A pergunta da pessoa não leva `status`.

| Faça | Não faça |
|---|---|
| `status` na resposta da IA e a região dele anunciando no fim | `aria-live` na lista da conversa |
| Erro no balão `destructive`, com "Tentar novamente" | Erro em texto vermelho solto |

## Prompt Input

O campo de pergunta.

**Anatomia**

| Parte | Onde | O que leva |
|---|---|---|
| Anexos | `InputGroupAddon align="block-start"` | Os `Attachment` já anexados, tamanho `sm` (32px) |
| Campo | `InputGroupTextarea` | Começa com cerca de 3 linhas (64px) e cresce até 192px; depois rola |
| Ações | `InputGroupAddon align="block-end"` | Anexar à esquerda (Fantasma, só ícone); **Enviar** à direita (Primário, só ícone) |

**Estados**

| Estado | Como fica |
|---|---|
| Vazio | Enviar desabilitado. O grupo não fica desabilitado por isso: só o campo conta |
| Com texto | Enviar habilitado |
| Respondendo | O Enviar vira **Parar** (Secundário, ícone de quadrado). Parar mantém o que já chegou |
| Foco | Contorno de 2px na cor `--ring`, no grupo inteiro (decisão 18) |
| Desabilitado | Só com o campo desabilitado |
| Erro | Borda `destructive` |
| Anexo enviando, pronto ou com erro | Os estados do Attachment: brilho no título enquanto envia ou processa; no erro, borda, ícone e motivo em `destructive` |

**Teclado:** Enter envia; Shift + Enter quebra a linha.

**Textos padrão:** rótulo do campo "Pergunte à IA"; placeholder com o escopo, "Pergunte sobre {o produto}"; botões "Anexar arquivo", "Enviar" e "Parar a resposta" (os da prancha). No anexo: o nome do arquivo cortado com reticências, o tamanho ("2,4 MB") ou o motivo do erro ("Arquivo maior que 10 MB"), e **Remover** (só ícone, Fantasma, com Tooltip).

**Acessibilidade:** o campo tem rótulo (na prancha, `aria-label` "Pergunte à IA"); os botões só ícone têm nome acessível e Tooltip (ficha do Button).

**Responsivo:** altura de 40px, ou 32px com `size="sm"` para uso denso no computador (decisão 18); botões de 24 ou 32px dentro do campo, com a área de toque de 44px abaixo de 768px (Button). O texto do campo sobe para 16px no celular, para o navegador não dar zoom (vem do Textarea).

| Faça | Não faça |
|---|---|
| Campo fixo embaixo da conversa, fora da rolagem | Campo que rola junto com a conversa |
| Parar no lugar do Enviar enquanto responde | Enviar desabilitado sem jeito de parar |

## Suggestion

Perguntas prontas para a pessoa clicar.

**Anatomia:** uma fila de **Button Secundário pequeno** (`size="sm"`), um por sugestão, que não quebra linha (`shrink-0`) e rola de lado quando não cabe, com a barra escondida e as bordas esmaecidas (`no-scrollbar scroll-fade-x`).

**Comportamento:** o clique envia a sugestão como a pergunta da pessoa.

**Textos padrão:** a pergunta inteira, como a pessoa escreveria ("Quais chamados estão fora do prazo?", "Resuma a semana da fila de Acesso").

**Acessibilidade:** cada sugestão é um Button com o próprio texto como nome; o Tab passa por todas, na ordem da fila.

**Responsivo:** a fila rola de lado também no celular; cada sugestão tem a área de toque de 44px abaixo de 768px (Button).

| Faça | Não faça |
|---|---|
| Secundário pequeno | Primário, competindo com o Enviar |

## Reasoning

O raciocínio da IA, numa linha do Trace que abre e fecha.

**Anatomia:** `Trace` › `TraceCollapsible` › `TraceCollapsibleTrigger` com a `TraceLine` (ícone, título e descrição) › `TraceCollapsibleContent` com o raciocínio em texto.

**Estados**

| Estado | Título | Ícone | Aberto |
|---|---|---|---|
| Pensando | "Pensando", com brilho passando (`status="running"`) | Girando | Sim, sozinho |
| Pensou | "Pensou por 4 s" (título "Pensou", descrição "por 4 s") | Cérebro | Não, fecha sozinho |

- Abre sozinho enquanto pensa e fecha ao terminar, **a não ser que a pessoa tenha aberto ou fechado**.

**Acessibilidade:** a linha que abre é um botão com `aria-expanded`. Com "reduzir movimento", o brilho e o giro param; o ícone girando leva `motion-reduce:animate-none`.

**Responsivo:** o título corta com reticências quando não cabe.

| Faça | Não faça |
|---|---|
| Fechar ao terminar, para a resposta ficar à vista | Deixar o raciocínio aberto empurrando a resposta |
| Respeitar quem abriu ou fechou | Abrir ou fechar por cima da escolha da pessoa |

## Sources

As fontes que a IA usou na resposta.

**Anatomia:** uma linha do Trace com ícone (globo) e o título "Usou N fontes"; ao abrir, um link por fonte, com o título da fonte.

**Estados:** começa fechado, a não ser que haja erro.

**Textos padrão:** "Usou 3 fontes"; cada link com o título da fonte ("Base de conhecimento: troca de disco", "INC-2041 no ITSM").

**Acessibilidade:** a linha é um botão com `aria-expanded`; os links abrem em outra aba.

**Responsivo:** o título corta com reticências quando não cabe.

| Faça | Não faça |
|---|---|
| Fechado por padrão | As fontes abertas embaixo de toda resposta |

## Task

O que o agente está fazendo, etapa por etapa.

**Anatomia:** uma linha do Trace com o ícone da tarefa e o título; ao abrir, uma `TraceLine` por etapa, cada uma com o próprio ícone, título e status.

**Título:** no presente enquanto roda ("Isolando o servidor CITDFSRV124"), com brilho passando; no passado ao terminar.

**Estados de cada etapa**

| Estado | `status` | Como fica |
|---|---|---|
| Concluída | sem status | Ícone de check em `success` |
| Rodando | `running` | Título com brilho passando |
| Pendente | `pending` | Mais claro: a etapa ainda não começou |
| Erro | `error` | Texto em `destructive-ink`, ícone de erro, e o motivo |

- Começa fechada, **a não ser que haja erro numa etapa**: aí abre, para o erro ficar à vista.

**Textos padrão:** cada etapa diz o que o agente fez, no passado quando concluída ("Identificou o servidor afetado"), e o que vai fazer quando pendente ("Tirar o servidor da rede"); no erro, o que não deu certo ("Não conseguiu avisar a equipe de Rede").

**Acessibilidade:** a linha da tarefa é um botão com `aria-expanded`; o status de cada etapa tem ícone e texto, nunca só cor. Com "reduzir movimento", o brilho para.

**Responsivo:** títulos cortam com reticências; o recuo das etapas usa classes lógicas, para telas da direita para a esquerda.

| Faça | Não faça |
|---|---|
| Uma linha por etapa, com o status de cada uma | Etapas sem status, ou o status só pela cor |
| Abrir quando uma etapa falha | Esconder o erro numa tarefa fechada |

## Confirmation

A pessoa aprova ou recusa uma ação do agente.

**Anatomia** (`Item variant="outline"`, `size="sm"`)

| Parte | Nome no código | O que leva |
|---|---|---|
| Ícone | `ItemMedia variant="icon"` | O ícone do que o agente vai fazer |
| Título | `ItemTitle` | A ação como pergunta: "Isolar o servidor CITDFSRV124?" |
| Descrição | `ItemDescription` | O impacto: o que acontece e quem é afetado |
| Ações | `ItemActions` | **Recusar** (Secundário) e a **aprovação nomeada pela ação** (Primário, por exemplo "Isolar servidor"), nesta ordem, à direita |

**Estados**

| Estado | Ícone | Título | Descrição |
|---|---|---|---|
| Pedindo | O da ação | "Isolar o servidor CITDFSRV124?" | "O agente vai tirar o servidor da rede. 6 serviços ficam fora do ar até ele voltar." |
| Aprovada | Check em `success` | "Você aprovou: isolar o servidor CITDFSRV124" | "O agente está executando a ação." |
| Recusada | X em `muted-foreground` | "Você recusou: isolar o servidor CITDFSRV124" | "O agente não vai executar a ação." |

- Depois da resposta, a linha vira o **registro** do que a pessoa decidiu, sem botões.
- Ação irreversível e grave: a aprovação usa **Perigo** em vez de Primário.

**Acessibilidade:** os botões dizem a ação, então o nome acessível já diz o que vai acontecer ("Isolar servidor", nunca "OK"). O resultado do registro tem ícone e texto, nunca só cor.

**Responsivo:** na prancha, as ações ficam numa fila própria, na largura do item, alinhadas à direita (`ItemActions className="w-full justify-end"`); os botões têm a área de toque de 44px abaixo de 768px (Button).

| Faça | Não faça |
|---|---|
| "Recusar" antes, "Isolar servidor" à direita | "Aprovar" à esquerda, ou os dois iguais |
| Impacto na descrição | Pedir aprovação sem dizer o que muda |
| "Você aprovou: isolar o servidor" depois da decisão | Fazer o pedido sumir sem registro |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a prancha 05 da vitrine.

Das fichas das peças, hoje: balão com raio de 12px, largura máxima de 80% (o `ghost` na largura toda) e espaço interno de 8px em cima e embaixo e 16px dos lados; campo de pergunta com 40px (32 com `sm`), raio de 8px, textarea de 64px a 192px e botões de 24 ou 32px; botão de voltar ao fim de 32px; Attachment de 40px (`default`), 32px (`sm`, o do campo) e 28px (`xs`).

## O que muda no código

- **Status `beta`:** validar os blocos com um produto real (o X AI e o Hyper Agents) antes de tornar `stable`.
- **Sem componente próprio:** os blocos são montagens das peças. Se a UX decidir que algum vira componente (por exemplo, a Confirmation com o registro pronto), ele entra no catálogo com item de registry e esta ficha passa a citá-lo.
- **Prancha 05:** os botões só ícone do campo (Anexar, Enviar, Parar) têm `aria-label` sem Tooltip; a ficha do Button pede Tooltip em todo botão só ícone. O anexo de exemplo não tem o Remover. Os links das fontes não abrem em outra aba.

## A decidir pela UX

O código segue o mínimo neutro descrito acima até a decisão. Os pontos que já estão nas fichas das peças:

- **Resposta interrompida:** ação própria de continuar ou gerar de novo (hoje só a linha), se o rodapé aparece na resposta interrompida e no erro, e o tamanho da linha "Resposta interrompida." (hoje 14px). Ficha do Message.
- **Erro da resposta:** lugar e variante do "Tentar novamente" (hoje dentro do balão, Secundário pequeno), para onde o foco vai depois dele, e se o detalhe do erro (código, motivo) aparece (hoje não). Ficha do Message.
- **As quatro variantes que saíram do balão** (`default`, `muted`, `tinted`, `outline`): ficam no código até a 2.0.0. Ficha do Bubble.
- **Reações no balão** (`BubbleReactions`): fora do DS até um produto pedir. Ficha do Bubble.

Os pontos que só aparecem nesta ficha (a prancha não responde e nenhuma ficha diz):

- **Suggestion:** quantas sugestões, onde ficam (acima do campo ou na conversa vazia), se somem depois do primeiro envio e se o clique envia direto ou só preenche o campo (hoje envia).
- **Prompt Input:** mostrar ou não a dica "Enter envia. Shift + Enter quebra a linha." embaixo do campo (a prancha mostra); o que fazer com o texto digitado durante a resposta; limite de anexos e de tamanho.
- **Reasoning:** se a pessoa pode ver o raciocínio de uma resposta antiga, e a unidade do tempo acima de 60 s.
- **Sources:** o aviso de "abre em outra aba" para o leitor de tela, e o que mostrar quando a IA não usou fonte.
- **Task:** o título quando a tarefa termina com erro numa etapa, e o anúncio ao leitor de tela da tarefa concluída ou com erro.
- **Confirmation:** para onde o foco vai quando os botões dão lugar ao registro, o anúncio do registro ao leitor de tela, desfazer a decisão, prazo para responder, aprovar várias ações de uma vez e quem pode aprovar.
- **Celular:** a ordem e a largura dos botões da Confirmation abaixo de 768px (a ficha do Button empilha os botões de rodapé com o primário em cima; a Confirmation hoje mantém a fila à direita).
