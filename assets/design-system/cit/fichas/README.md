# Fichas de uso

A regra de cada componente do DS. Quando uma ficha e outro documento discordam, vale a ficha.

**A ficha é o contrato do componente e vale para qualquer stack** (decisão 22). Ela diz como o componente é e se comporta, não como se programa. A IA do produto lê a ficha (pelo MCP do ARK ou por este repositório) e monta o componente no framework daquele produto. O código React do @cit é uma implementação de referência, descrita só no fim da ficha.

**Blocos** (montagens prontas com espaços que o produto preenche, [`blocos.md`](../blocos.md)) têm ficha como os componentes, com uma seção a mais: "O que é fixo e o que o produto preenche", antes de "Faça / Não faça".

Toda ficha tem as mesmas seções, nesta ordem:

1. **Para que serve** e **status**.
2. **Use quando / Não use quando**: cada "não use" aponta a alternativa.
3. **Qual usar**, quando há guia.
4. **Variantes e tamanhos**: cada um com um identificador curto (`secondary`, `sm`), que é o nome do contrato em qualquer stack.
5. **Especificação**: anatomia (as partes, numeradas), medidas por tamanho (altura, espaçamento, raio, ícone, em px e com o token), cores por variante e estado (o token de fundo, texto e borda) e tipografia (o estilo `text-*`). Só valores do tema e do código, nunca inventados.
6. **Conteúdo**, **estados**, **comportamento e teclado**, **responsivo** e **acessibilidade** (em termos de HTML e WAI-ARIA, como `aria-live` e `role="dialog"`).
7. **Faça e não faça**.
8. **Implementação React (@cit)**: o arquivo, as props, os exemplos em código e o que o React já faz sozinho. É a única seção com código.
9. **O que muda no código**: o que a implementação React ainda não segue.

Acima da seção 8 não entra código React: nem tag de componente, nem prop, nem bloco `tsx`. O teste `scripts/fichas-contrato.test.mjs` confere.

- Qual usar entre componentes parecidos: [`guias-de-escolha.md`](../guias-de-escolha.md) (as fichas citam "Guia 2").
- Decisões numeradas: [`decisoes-ux.md`](../decisoes-ux.md) (as fichas citam "decisão 4").
- Não há pontos em aberto nas fichas. Se surgir um ponto novo, ele entra marcado **"A decidir pela UX"**: ainda não é regra, quem decide é o PX, e até lá siga o código e não invente.
- Componente novo só entra no catálogo com ficha.

Cobertura: todo componente do catálogo tem regra, numa ficha ou em [`ds-components_v4.md`](../ds-components_v4.md).
- **Todo componente do catálogo tem ficha** desde 18/12/2026. O `ds-components_v4.md` fica como histórico e para o mapeamento shadcn/ui.
- **Seguem a ficha de outro:** `label` segue a do `field`; `password-input`, a do `input`.
- **Sem regra:** os componentes que o @cit puxa direto do shadcn oficial (decisão 10: os úteis ganham ficha quando entrarem no visual do @cit; o `empty` já entrou).


## Blocos

| Bloco | Para que serve | Status |
|---|---|---|
| [Casca de página](casca-de-pagina.md) | a estrutura de toda tela de produto: cabeçalho global, barra de carregamento, o conteúdo com as margens do grid sobre o fundo `--page` e o lugar dos avisos, abaixo do cabeçalho. | `stable` |
| [Cabeçalho global](cabecalho-global.md) | a barra do topo, igual em todos os produtos do CITSmart X AI. Leva à marca e ao menu do produto, e às ações comuns: agentes, IA, busca, criar, notificações e conta, com a ajuda dentro da conta. | `novo` |
| [Telas de acesso](telas-de-acesso.md) | montar as telas por onde a pessoa entra e se mantém no produto: layout (`auth-layout`), entrar (`sign-in-form`), força da senha (`password-strength`), esqueci a senha (`forgot-password`), nova senha (`new-password`), segundo fator (`two-factor`) e sessão expirando (`session-timeout`). | `beta` |
| [Exception State](exception-state.md) | ocupar o lugar do conteúdo quando ele não pode aparecer: não encontrado, sem permissão, erro do sistema, sem conexão, manutenção e sessão expirada, com as tentativas e o suporte. | `stable` |
| [Telas de IA](telas-de-ia.md) | montar as telas de conversa com a IA com as peças da seção IA: Chat, Message, Prompt Input, Suggestion, Reasoning, Sources, Task e Confirmation, com os estados da resposta e as regras que valem para toda tela de IA. | `beta` |

## Ações

| Componente | Para que serve | Status |
|---|---|---|
| [Button](button.md) | executar uma ação na tela, como salvar, enviar, filtrar ou abrir um painel. | `stable` |
| [Dropdown Menu](dropdown-menu.md) | reunir, num menu que abre por um botão, a lista de ações sobre um item ou uma área. | `stable` |
| [Context Menu](context-menu.md) | atalho pelo botão direito (ou pressão longa no toque) para as ações de um item, repetindo ações que já estão visíveis em outro lugar. | `stable` |
| [Toggle](toggle.md) | ligar ou desligar um formato ou um filtro numa barra de ferramentas, com um botão que fica pressionado enquanto está ligado. | `stable` |
| [Toggle Group](toggle-group.md) | alternar como o mesmo conteúdo aparece, ou filtrar uma lista entre opções que se excluem, com botões lado a lado em que um fica pressionado. | `stable` |
| [Bulk Actions Bar](bulk-actions-bar.md) | oferecer ações para vários itens selecionados ("3 selecionados", as ações e o X que limpa), anunciada ao leitor de tela quando aparece. | `stable` |
| [Button Group](button-group.md) | juntar de 2 a 5 ações relacionadas numa unidade só, com os botões colados lado a lado (ou um embaixo do outro), todos à vista. | `stable` |
| [Split Button](split-button.md) | oferecer a ação principal num botão e, colado nele, uma seta que abre as variações dessa mesma ação (Salvar, Salvar e novo, Salvar como rascunho). | `stable` |
| [Floating Action Button](floating-action-button.md) | dar acesso à ação principal e recorrente da tela num botão redondo só com ícone, fixo no canto de baixo, com a opção de abrir algumas ações rápidas acima dele. | `stable` |

## Campos e formulários

| Componente | Para que serve | Status |
|---|---|---|
| [Field e Label](field.md) | montar um campo de formulário completo (rótulo, campo, ajuda e erro) e ligar a acessibilidade entre as partes. É a casa das regras gerais de campo, que valem para Input, Textarea, Select, Combobox, Multi-select, Date Picker e os demais. | `stable` |
| [Input](input.md) | receber um valor curto e livre que a pessoa digita, numa linha só: nome, e-mail, código, valor em reais. | `stable` |
| [Textarea](textarea.md) | receber um texto livre de várias linhas, sem formatação: observação, justificativa, comentário, descrição curta. | `stable` |
| [Select](select.md) | escolher uma opção de uma lista curta e fixa, que abre ao clicar e fecha depois da escolha. | `stable` |
| [Combobox](combobox.md) | escolher uma opção de uma lista longa ou vinda do servidor, buscando pelo nome. É o Select com busca: o valor sempre sai da lista. | `stable` |
| [Multi-select](multi-select.md) | escolher várias opções de uma lista, que abre ao clicar e continua aberta enquanto a pessoa marca. | `stable` |
| [Tag input](tag-input.md) | receber vários valores que a pessoa digita, cada um num chip removível dentro do campo: e-mails, etiquetas, códigos. | `stable` |
| [Checkbox](checkbox.md) | marcar uma ou várias opções independentes, que só valem quando a pessoa salva ou envia. | `stable` |
| [Radio Group](radio-group.md) | escolher uma única opção entre poucas, todas à vista ao mesmo tempo. | `stable` |
| [Switch](switch.md) | ligar ou desligar uma configuração com efeito imediato, sem botão Salvar. | `stable` |
| [Calendar](calendar.md) | mostrar um mês e deixar a pessoa escolher um dia, vários dias ou um período, clicando na grade. | `stable` |
| [Rich text editor](rich-text-editor.md) | receber um texto de várias linhas com formatação mínima (negrito, itálico, listas e link), para um texto que será lido depois. | `stable` |
| [Code editor](code-editor.md) | escrever ou ler um trecho de código, com números de linha e cores da sintaxe: o script que roda no servidor, uma expressão, uma configuração em texto. | `beta` |
| [Signature pad](signature-pad.md) | capturar uma assinatura feita à mão, com o mouse, a caneta ou o dedo, e guardar como imagem. | `stable` |
| [Unsaved Guard](unsaved-guard.md) | avisar a pessoa antes de fechar um Sheet ou um Dialog em que ela mexeu e não salvou, para ela não perder o que digitou sem querer. | `stable` |
| [Input Group](input-group.md) | um campo com peças coladas: o campo de pergunta da IA com anexar e enviar, ou um campo com ícone, texto ou botão dentro. | `stable` |
| [Masked input](masked-input.md) | receber um valor brasileiro de formato fixo (CPF, CNPJ, CEP, telefone, data, hora, duração), com a máscara enquanto a pessoa digita e o valor limpo saindo do campo. | `stable` |
| [Number input](number-input.md) | receber um número, um valor em dinheiro ou um percentual, com o separador e o símbolo do idioma (pt-BR por padrão). | `stable` |
| [Time picker](time-picker.md) | receber um horário de 24 horas (hh:mm) digitado do jeito que a pessoa escreve: 930, 9:30 e 9h30 viram 09:30. | `stable` |
| [Validações BR](validacoes-br.md) | validar e formatar os dados brasileiros (CPF, CNPJ, CEP, telefone, datas, números, moeda, senha e arquivo) com as mesmas regras e mensagens em qualquer tela e em qualquer stack, e buscar endereço e empresa pelo fornecedor do produto. | `stable` |
| [Formatos regionais](formatos-regionais.md) | mostrar datas, horas, números e dinheiro como cada idioma escreve (pt-BR e en), sem montar o formato à mão na tela. | `beta` |
| [OTP Input](otp-input.md) | receber um código de uso único (segundo fator, confirmação de telefone ou e-mail), com uma casa por caractere, colar o código inteiro e o preenchimento do celular. | `stable` |
| [Filter Chip](filter-chip.md) | mostrar um filtro que está valendo numa lista ("Status: Aberto") e removê-lo pelo X, sem abrir o painel de filtros. | `stable` |
| [Filter Panel](filter-panel.md) | reunir a busca e os filtros de uma lista, com o painel de filtros avançados, "Limpar" e "Aplicar" e a contagem de filtros ativos. | `stable` |
| [Date Picker](date-picker.md) | escolher num campo de formulário uma data, um período (início e fim) ou uma data com hora, olhando o mês num calendário que abre embaixo do campo. Cobre `date-picker`, `date-range-picker` e `date-time-picker`. | `stable` |
| [Upload](upload.md) | enviar um ou vários arquivos num formulário, pelo botão ou arrastando para a área, com as restrições à vista, o andamento do envio e o erro de cada arquivo. | `stable` |
| [Slider](slider.md) | escolher um valor, ou uma faixa entre dois valores, arrastando um marcador por uma trilha, quando ver a posição dentro da faixa ajuda mais que digitar o número. | `stable` |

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
| [Toast](sonner.md) | dar o resultado de uma ação que a pessoa acabou de fazer (salvo, enviado, falhou por servidor ou rede) num aviso curto no canto da tela, que some sozinho e não interrompe o trabalho. | `stable` |
| [Alert](alert.md) | mostrar na página ou na seção uma condição que continua valendo, como um aviso, um erro ao carregar ou a falta de permissão, sem bloquear o fluxo. | `stable` |
| [Badge](badge.md) | marcar um item com uma informação curta que não se clica: o status, uma contagem ou uma etiqueta. | `stable` |
| [Card](card.md) | agrupar numa superfície informações do mesmo assunto, ou representar um item numa lista ou grade, como uma métrica, um produto ou um chamado no quadro. | `stable` |
| [Empty](empty.md) | dizer por que uma área não tem o que mostrar e oferecer o próximo passo: lista sem nada ainda, busca ou filtro sem resultado, ou sem permissão para ver os itens. | `stable` |
| [Skeleton](skeleton.md) | ocupar o lugar de um conteúdo que ainda está carregando, com a forma dele, para a página não pular quando o dado chega. | `stable` |
| [Page Progress](page-progress.md) | mostrar, numa barra fina logo abaixo do cabeçalho global, que a página nova está carregando depois de um clique no menu ou num link. | `stable` |
| [Load More](load-more.md) | fechar uma lista que carrega aos poucos, com a contagem do que está na tela e o botão "Carregar mais", o erro com "Tentar novamente" e o fim da lista. | `stable` |
| [Refresh Status](refresh-status.md) | avisar, de forma discreta, que a tela está recarregando dados em segundo plano sem apagar o que já está nela: "Atualizando…" e depois "Atualizado às 16:42". | `stable` |
| [Batch Toast](batch-toast.md) | mostrar o andamento de uma ação demorada sobre vários itens num aviso que segue em segundo plano, com Cancelar quando a ação permite, e o resultado com sucesso, falha e o link para ver as falhas. | `stable` |
| [Table](table.md) | mostrar registros da mesma entidade em linhas e colunas, para comparar, ordenar, selecionar e agir sobre eles. | `stable` |
| [Separator](separator.md) | uma linha fina que separa dois blocos de conteúdo, quando o espaço sozinho não basta. | `stable` |
| [Item](item.md) | uma linha com ícone, texto e ações: a aprovação de uma ação do agente, um resultado ou um item de lista. | `stable` |
| [Loading](loading.md) | mostrar, com um anel que gira, que uma área pequena está esperando o sistema, quando não há forma de conteúdo para imitar nem andamento para medir. É o nome novo do antigo spinner. | `stable` |
| [Progress](progress.md) | mostrar quanto de uma operação demorada já foi feito (envio de arquivo, importação, processamento em lote), numa barra ou num círculo que enche conforme o andamento real. | `stable` |

## Dados

| Componente | Para que serve | Status |
|---|---|---|
| [Avatar](avatar.md) | mostrar quem é a pessoa, com a foto ou as iniciais, e várias pessoas juntas, com o excedente "+N" (`AvatarStack`). | `stable` |
| [Trend](trend.md) | mostrar, ao lado de um número, a direção e o tamanho de uma variação (alta, queda ou estável), com seta, sinal e texto, e se subir é bom ou ruim. | `stable` |
| [Metric Card](metric-card.md) | destacar um indicador num card: o que mede, o valor, a variação e o contexto, com carregando, sem valor e erro prontos. | `stable` |
| [Stat Group](stat-group.md) | mostrar de 2 a 4 números do mesmo assunto lado a lado, numa superfície só, cada um com rótulo, valor e tendência. | `stable` |
| [Sparkline](sparkline.md) | mostrar a tendência de uma série curta numa linha pequena, sem eixo, ao lado de um número, com o resumo em texto alternativo. | `stable` |
| [Chart Table](chart-table.md) | dar a um gráfico a alternativa em texto: a tabela com os mesmos dados (para o leitor de tela, ou na tela) e a legenda em texto de cada série. | `stable` |
| [Description List](description-list.md) | mostrar os pares de rótulo e valor de um registro (dados do solicitante, resumo do chamado), em uma ou duas colunas, que empilham no celular. | `stable` |
| [Timeline](timeline.md) | mostrar o histórico de eventos de um registro, em ordem, numa linha do tempo vertical, com data e hora por Intl. | `stable` |
| [Activity Feed](activity-feed.md) | mostrar quem fez o quê e quando, agrupado por dia (Hoje, Ontem e a data), com o avatar de quem fez. | `stable` |
| [Audit Trail](audit-trail.md) | mostrar as alterações de um registro: quem alterou, quando e, campo a campo, o valor de antes e o de depois. | `stable` |
| [Tree Table](tree-table.md) | mostrar registros com hierarquia numa tabela, com grupos que abrem e fecham pelo mouse ou pelas setas do teclado. | `stable` |
| [Column Picker](column-picker.md) | deixar a pessoa escolher quais colunas aparecem numa tabela e em que ordem, por Checkbox e botões de subir e descer. | `stable` |
| [Virtual List](virtual-list.md) | mostrar uma lista muito longa (milhares de itens de mesma altura) sem pesar a página: só os itens à vista existem na tela. | `stable` |
| [Record Cards](record-cards.md) | listar registros em cartões que se adaptam ao celular, cada um com título, status, campos e ações: a alternativa à tabela em tela estreita. | `stable` |

## Navegação e conteúdo

| Componente | Para que serve | Status |
|---|---|---|
| [Navigation Menu](navigation-menu.md) | a fila de domínios do menu do produto no cabeçalho global, em que cada domínio abre a lista das suas telas. | `stable` |
| [Tabs](tabs.md) | trocar o conteúdo de uma área da página entre seções do mesmo assunto, sem sair da página (Dados, Histórico, Anexos). | `stable` |
| [Accordion](accordion.md) | mostrar vários blocos do mesmo tipo, cada um com um cabeçalho, que a pessoa abre e fecha para ver o conteúdo sem sair da rolagem. | `stable` |
| [Collapsible](collapsible.md) | abrir e fechar um único trecho opcional, por um gatilho próprio no meio do conteúdo ("Mostrar mais", "Ver detalhes técnicos"). | `stable` |
| [Command](command.md) | buscar e executar comandos ou ir a uma tela pelo teclado, numa lista que filtra enquanto a pessoa digita. Fica fora de formulário. | `stable` |
| [Tree](tree.md) | navegar e escolher um item numa hierarquia (pastas, categorias, organograma), pelo teclado de árvore, com seleção simples ou múltipla. | `stable` |
| [Page Header](page-header.md) | identificar a página e concentrar as ações dela: título, descrição, breadcrumb opcional, status e as ações, com a principal por último à direita. | `stable` |
| [Page Toc](page-toc.md) | o sumário de uma página longa: as seções, com a atual marcada enquanto a pessoa rola. | `stable` |
| [Link](link.md) | levar a pessoa a outra página, outro endereço ou um ponto da mesma página, com um texto clicável, dentro de um parágrafo ou sozinho. | `stable` |
| [Breadcrumb](breadcrumb.md) | mostrar onde a pessoa está na hierarquia do produto, com o caminho até a página atual, e levá-la de volta a qualquer nível acima com um clique. | `stable` |
| [Pagination](pagination.md) | dividir uma lista longa em páginas, com a página atual marcada, a contagem "Mostrando 1 a 10 de 124 resultados" e a escolha de quantos itens por página. | `stable` |
| [Stepper](stepper.md) | mostrar as etapas de um fluxo em ordem (cadastro, configuração, onboarding), qual a pessoa está fazendo agora e quais já terminou. | `stable` |
| [Tour](tour.md) | apresentar o produto passo a passo sobre a tela real, escurecendo tudo menos o elemento de cada passo e explicando-o num balão. | `stable` |
| [Sidebar](sidebar.md) | uma barra lateral com destinos agrupados, que encolhe para só ícones e vira painel no celular. Fica para casos específicos: não é a navegação dos produtos, que fica no Cabeçalho global. | `stable` |
| [Navbar](navbar.md) | a barra genérica do topo, peça antiga que serve de base ao Cabeçalho global. Produto do CITSmart X AI usa o Cabeçalho global. | `deprecated` |

## IA

| Componente | Para que serve | Status |
|---|---|---|
| [Message](message.md) | mostrar uma mensagem da conversa com a IA ou com uma pessoa: o turno, o avatar, o cabeçalho e o rodapé com as ações. | `stable` |
| [Bubble](bubble.md) | o balão de uma mensagem da conversa: a pergunta da pessoa ou a resposta da IA. | `stable` |
| [Message Scroller](message-scroller.md) | a rolagem da conversa: acompanha a resposta enquanto chega e para quando a pessoa sobe para reler. | `stable` |
| [Attachment](attachment.md) | um arquivo anexado a uma mensagem ou a um campo, com o estado do envio. | `stable` |
| [Trace](trace.md) | o que a IA fez para responder, em linhas que abrem e fecham: o raciocínio, as fontes e as tarefas do agente. | `stable` |

## Ferramentas internas

| Componente | Para que serve | Status |
|---|---|---|
| [Internal Control](internal-control.md) | mostrar, dentro do produto, o que já foi entregue em cada versão e o que falta (backlog de PX e de arquitetura), para quem acompanha o produto até a homologação. Some em produção. | `stable` |

## Acessibilidade

| Componente | Para que serve | Status |
|---|---|---|
| [Visually Hidden](visually-hidden.md) | texto que só o leitor de tela lê, fora da tela mas na árvore de acessibilidade: o nome completo de um ícone, um título de seção. | `stable` |
| [Live Region e Announcer](live-region.md) | anunciar ao leitor de tela uma mudança na tela sem mover o foco: a contagem de resultados, um filtro removido, um rascunho salvo. | `stable` |
| [Skip Link](skip-link.md) | o "Pular para o conteúdo", primeiro elemento da página na ordem do Tab, que leva o foco ao conteúdo principal. | `stable` |
| [Accessibility Panel](accessibility-panel.md) | um botão com o símbolo de acessibilidade, para o cabeçalho global, que abre as preferências visuais (tamanho do texto, contraste, movimento, espaçamento, links e foco), guardadas no navegador. | `stable` |
