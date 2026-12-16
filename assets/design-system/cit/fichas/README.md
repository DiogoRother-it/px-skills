# Fichas de uso

A regra de cada componente do DS. Quando uma ficha e outro documento discordam, vale a ficha.

Toda ficha tem as mesmas seções: para que serve e status; use quando e não use quando (cada "não use" aponta a alternativa); qual usar, quando há guia; anatomia; variantes e tamanhos; conteúdo; estados; comportamento e teclado; responsivo; acessibilidade; faça e não faça; medidas; e **o que muda no código**, que lista o que o código ainda não segue.

- Qual usar entre componentes parecidos: [`guias-de-escolha.md`](../guias-de-escolha.md) (as fichas citam "Guia 2").
- Decisões numeradas: [`decisoes-ux.md`](../decisoes-ux.md) (as fichas citam "decisão 4").
- Pontos marcados **"A decidir pela UX"** ainda não são regra: quem decide é o PX. Até lá, siga o código e não invente.
- Componente novo só entra no catálogo com ficha.

Cobertura: todo componente do catálogo tem regra, numa ficha ou em [`ds-components_v4.md`](../ds-components_v4.md).
- **Regra em `ds-components_v4.md`** (sem ficha ainda): `breadcrumb`, `button-group`, `date-picker`, `date-range-picker` e `date-time-picker` (família Date Picker), `floating-action-button`, `link`, `loading`, `navbar`, `pagination`, `progress`, `sidebar`, `slider`, `split-button`, `stepper`, `tour`, `upload` e `sonner` (seção Toast).
- **Seguem a ficha de outro:** `label` segue a do `field`; `password-input`, a do `input`.
- **Sem regra:** os componentes que o @cit puxa direto do shadcn oficial (decisão 10: os úteis ganham ficha quando entrarem no visual do @cit; o `empty` já entrou).

## Ações

| Componente | Para que serve | Status |
|---|---|---|
| [Button](button.md) | executar uma ação na tela, como salvar, enviar, filtrar ou abrir um painel. | `stable` |
| [Dropdown Menu](dropdown-menu.md) | reunir, num menu que abre por um botão, a lista de ações sobre um item ou uma área. | `stable` |
| [Context Menu](context-menu.md) | atalho pelo botão direito (ou pressão longa no toque) para as ações de um item, repetindo ações que já estão visíveis em outro lugar. | `beta` |
| [Toggle](toggle.md) | ligar ou desligar um formato ou um filtro numa barra de ferramentas, com um botão que fica pressionado enquanto está ligado. | `stable` |
| [Toggle Group](toggle-group.md) | alternar como o mesmo conteúdo aparece, ou filtrar uma lista entre opções que se excluem, com botões lado a lado em que um fica pressionado. | `stable` |

## Campos e formulários

| Componente | Para que serve | Status |
|---|---|---|
| [Field e Label](field.md) | montar um campo de formulário completo (rótulo, campo, ajuda e erro) e ligar a acessibilidade entre as partes. É a casa das regras gerais de campo, que valem para Input, Textarea, Select, Combobox, Multi-select, Date Picker e os demais. | `stable` |
| [Input](input.md) | receber um valor curto e livre que a pessoa digita, numa linha só: nome, e-mail, código, valor em reais. | `stable` |
| [Textarea](textarea.md) | receber um texto livre de várias linhas, sem formatação: observação, justificativa, comentário, descrição curta. | `stable` |
| [Select](select.md) | escolher uma opção de uma lista curta e fixa, que abre ao clicar e fecha depois da escolha. | `stable` |
| [Combobox](combobox.md) | escolher uma opção de uma lista longa ou vinda do servidor, buscando pelo nome. É o Select com busca: o valor sempre sai da lista. | `beta` |
| [Multi-select](multi-select.md) | escolher várias opções de uma lista, que abre ao clicar e continua aberta enquanto a pessoa marca. | `beta` |
| [Tag input](tag-input.md) | receber vários valores que a pessoa digita, cada um num chip removível dentro do campo: e-mails, etiquetas, códigos. | `beta` |
| [Checkbox](checkbox.md) | marcar uma ou várias opções independentes, que só valem quando a pessoa salva ou envia. | `stable` |
| [Radio Group](radio-group.md) | escolher uma única opção entre poucas, todas à vista ao mesmo tempo. | `stable` |
| [Switch](switch.md) | ligar ou desligar uma configuração com efeito imediato, sem botão Salvar. | `stable` |
| [Calendar](calendar.md) | mostrar um mês e deixar a pessoa escolher um dia, vários dias ou um período, clicando na grade. | `stable` |
| [Rich text editor](rich-text-editor.md) | receber um texto de várias linhas com formatação mínima (negrito, itálico, listas e link), para um texto que será lido depois. | `beta` |
| [Signature pad](signature-pad.md) | capturar uma assinatura feita à mão, com o mouse, a caneta ou o dedo, e guardar como imagem. | `beta` |
| [Unsaved Guard](unsaved-guard.md) | avisar a pessoa antes de fechar um Sheet ou um Dialog em que ela mexeu e não salvou, para ela não perder o que digitou sem querer. | `beta` |
| [Input Group](input-group.md) | um campo com peças coladas: o campo de pergunta da IA com anexar e enviar, ou um campo com ícone, texto ou botão dentro. | `beta` |

## Sobreposições

| Componente | Para que serve | Status |
|---|---|---|
| [Dialog](dialog.md) | abrir uma tarefa curta que pede foco total, como preencher poucos campos, escolher uma opção ou ler um detalhe, interrompendo a tela até a pessoa terminar ou sair. | `stable` |
| [Alert Dialog](alert-dialog.md) | pedir a confirmação da pessoa antes de uma ação destrutiva ou irreversível, como excluir, cancelar ou encerrar, interrompendo a tela até ela decidir. | `stable` |
| [Responsive Dialog](responsive-dialog.md) | abrir a mesma tarefa curta do Dialog em qualquer tela: no computador é o Dialog centralizado; no celular vira um painel que sobe da base da tela. | `beta` |
| [Sheet](sheet.md) | abrir uma tarefa secundária num painel lateral, sem sair da tela: editar, filtrar, ver o detalhe de um item. | `stable` |
| [Popover](popover.md) | mostrar conteúdo ou uma ação rápida ancorada num elemento, que abre no clique e pode ter coisas para clicar, sem tirar a pessoa da tela. | `stable` |
| [Tooltip](tooltip.md) | explicar um elemento com um texto curto, que aparece ao passar o mouse, ao chegar pelo teclado ou ao tocar, sem nenhuma interação dentro dele. | `stable` |

## Feedback e exibição

| Componente | Para que serve | Status |
|---|---|---|
| [Alert](alert.md) | mostrar na página ou na seção uma condição que continua valendo, como um aviso, um erro ao carregar ou a falta de permissão, sem bloquear o fluxo. | `stable` |
| [Badge](badge.md) | marcar um item com uma informação curta que não se clica: o status, uma contagem ou uma etiqueta. | `stable` |
| [Card](card.md) | agrupar numa superfície informações do mesmo assunto, ou representar um item numa lista ou grade, como uma métrica, um produto ou um chamado no quadro. | `stable` |
| [Empty](empty.md) | dizer por que uma área não tem o que mostrar e oferecer o próximo passo: lista sem nada ainda, busca ou filtro sem resultado, ou sem permissão para ver os itens. | `beta` |
| [Skeleton](skeleton.md) | ocupar o lugar de um conteúdo que ainda está carregando, com a forma dele, para a página não pular quando o dado chega. | `stable` |
| [Page Progress](page-progress.md) | mostrar, numa barra fina logo abaixo do cabeçalho global, que a página nova está carregando depois de um clique no menu ou num link. | `beta` |
| [Load More](load-more.md) | fechar uma lista que carrega aos poucos, com a contagem do que está na tela e o botão "Carregar mais", o erro com "Tentar novamente" e o fim da lista. | `beta` |
| [Refresh Status](refresh-status.md) | avisar, de forma discreta, que a tela está recarregando dados em segundo plano sem apagar o que já está nela: "Atualizando…" e depois "Atualizado às 16:42". | `beta` |
| [Batch Toast](batch-toast.md) | mostrar o andamento de uma ação demorada sobre vários itens num aviso que segue em segundo plano, com Cancelar quando a ação permite, e o resultado com sucesso, falha e o link para ver as falhas. | `beta` |
| [Table](table.md) | mostrar registros da mesma entidade em linhas e colunas, para comparar, ordenar, selecionar e agir sobre eles. | `beta` |
| [Separator](separator.md) | uma linha fina que separa dois blocos de conteúdo, quando o espaço sozinho não basta. | `stable` |
| [Item](item.md) | uma linha com ícone, texto e ações: a aprovação de uma ação do agente, um resultado ou um item de lista. | `beta` |
| [Exception State](exception-state.md) | ocupar o lugar do conteúdo quando ele não pode aparecer: não encontrado, sem permissão, erro do sistema, sem conexão, manutenção e sessão expirada, com as tentativas e o suporte. | `beta` |

## Navegação e conteúdo

| Componente | Para que serve | Status |
|---|---|---|
| [Cabeçalho global](cabecalho-global.md) | a barra do topo, igual em todos os produtos do CITSmart X AI. Leva à marca e ao menu do produto, e às ações comuns: agentes, IA, busca, ajuda, notificações e conta. | `novo` |
| [Navigation Menu](navigation-menu.md) | a fila de domínios do menu do produto no cabeçalho global, em que cada domínio abre a lista das suas telas. | `stable` |
| [Tabs](tabs.md) | trocar o conteúdo de uma área da página entre seções do mesmo assunto, sem sair da página (Dados, Histórico, Anexos). | `stable` |
| [Accordion](accordion.md) | mostrar vários blocos do mesmo tipo, cada um com um cabeçalho, que a pessoa abre e fecha para ver o conteúdo sem sair da rolagem. | `stable` |
| [Collapsible](collapsible.md) | abrir e fechar um único trecho opcional, por um gatilho próprio no meio do conteúdo ("Mostrar mais", "Ver detalhes técnicos"). | `stable` |
| [Command](command.md) | buscar e executar comandos ou ir a uma tela pelo teclado, numa lista que filtra enquanto a pessoa digita. Fica fora de formulário. | `stable` |

## IA

| Componente | Para que serve | Status |
|---|---|---|
| [Message](message.md) | mostrar uma mensagem da conversa com a IA ou com uma pessoa: o turno, o avatar, o cabeçalho e o rodapé com as ações. | `beta` |
| [Bubble](bubble.md) | o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA. | `beta` |
| [Message Scroller](message-scroller.md) | a rolagem da conversa: acompanha a resposta enquanto chega e para quando a pessoa sobe para reler. | `beta` |
| [Attachment](attachment.md) | um arquivo anexado a uma mensagem ou a um campo, com o estado do envio. | `beta` |
| [Trace](trace.md) | o que a IA fez para responder, em linhas que abrem e fecham: o raciocínio, as fontes e as tarefas do agente. | `beta` |

## Ferramentas internas

| Componente | Para que serve | Status |
|---|---|---|
| [Internal Control](internal-control.md) | mostrar, dentro do produto, o que já foi entregue em cada versão e o que falta (backlog de PX e de arquitetura), para quem acompanha o produto até a homologação. Some em produção. | `beta` |
