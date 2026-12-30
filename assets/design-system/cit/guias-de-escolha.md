# Guias de escolha

Quando dois ou mais componentes parecem servir para a mesma coisa, o guia do grupo decide. As fichas citam os guias pelo número ("Guia 2"). Validados pela UX em 2026-11-26.

Fichas de cada componente: [`fichas/`](fichas/README.md). Decisões numeradas: [`decisoes-ux.md`](decisoes-ux.md).

**Validados pela UX em 2026-11-26:**

## Guia 1, escolher valores

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | Radio |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |
| Vários valores que a pessoa digita (e-mails, etiquetas) | Tag input |
| Um valor livre, sem lista | Input |
| Uma duração em horas e minutos (2:30, 128:00) | Masked input, predefinição `duracao` |
| Uma duração com uma unidade só (3 dias, 30 minutos) | Number input com unidade |
| Atalho de comandos e navegação, fora de formulário | Command |

Regra da UX: **toda lista que abre ganha campo de busca a partir de 8 opções**, e sempre que as opções vêm do servidor, em qualquer quantidade. Até 7 opções fixas, abre sem busca. Vale também para o Multi-select. O limite segue o 7 que o DS já usa para rádio e abas, e é onde a lista aberta começa a rolar. Não use Select para 2 ou 3 opções que cabem na tela (use Radio), nem Command como campo de formulário.

## Guia 2, ligar e escolher

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | Checkbox |
| Ligar ou desligar algo com efeito imediato, sem salvar | Switch |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas (negrito, "só os meus") | Toggle |
| Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) | Toggle Group |
| Trocar de conteúdo na mesma página (Dados, Histórico, Anexos) | Tabs |
| Escolher o valor de um campo de formulário | Radio |

Não use Tabs para filtrar uma lista (use Toggle Group), nem Switch dentro de formulário com botão Salvar (use Checkbox).

## Guia 3, sobreposições

| Situação | Use |
|---|---|
| Tarefa secundária sem sair da tela: editar, filtrar, ver detalhe | Sheet (lateral direita) |
| Tarefa curta que pede foco total | Dialog (tamanho sm, padrão ou lg) |
| Visualizar um documento, imagem ou anexo grande, sem formulário | Dialog `fullscreen` |
| Dialog que precisa funcionar no celular | Responsive Dialog (vira painel de baixo) |
| Confirmar ação destrutiva ou irreversível | Alert Dialog (não fecha clicando fora) |
| Conteúdo ou ação rápida ancorada num elemento | Popover |
| Explicar um elemento, sem interação | Tooltip |
| Fluxo longo, várias etapas | Página própria |

Um overlay por vez. A única exceção é o Sheet, que pode abrir um Dialog ou um Alert Dialog por cima. **Muda a regra atual:** a confirmação destrutiva dentro de um modal passa a ser sempre um Alert Dialog, que substitui o modal (troca), e não uma confirmação no próprio modal. Em desenvolvimento, o componente avisa no console quando um overlay abre sobre outro fora dessa exceção.

## Guia 4, ações agrupadas

| Situação | Use |
|---|---|
| 2 a 5 ações relacionadas, todas visíveis | Button Group |
| Uma ação principal frequente com variações dela (Salvar / Salvar e novo) | Split Button |
| Lista de ações sobre um item (botão "⋮" na linha ou "Ações" no cabeçalho) | Dropdown Menu |
| Atalho pelo botão direito | Context Menu, sempre repetindo ações que já estão visíveis em outro lugar |

Não use Split Button com ações que não são variações da principal (use Dropdown Menu), nem Context Menu como único caminho para uma ação.

**Ações de um item (linha da tabela, cartão):** a ordem é **CTA, secundária, "⋮"**, ao contrário dos rodapés, onde o CTA fica por último, à direita. No rodapé, a fila de botões com texto encerra uma tarefa; no item, os ícones começam uma tarefa, e a ação mais usada vem primeiro. Uma ação extra sozinha fica à vista; o "⋮" só aparece com pelo menos duas ações dentro (ficha da Table, "Ações por linha").

## Guia 5, ir ou fazer

| Situação | Use |
|---|---|
| Ir para outra página ou endereço (muda a URL) | Link |
| Ir para outra página como ação principal da tela ("Novo chamado" que abre o cadastro) | Link com aparência de botão: continua sendo link |
| Executar uma ação (salvar, filtrar, abrir um painel) | Button |
| Ação de baixo destaque, dentro de um texto ou ao lado de um campo ("Limpar filtros", "Ver mais") | Button, variante Link |

Se muda o endereço, é Link; se faz algo na tela, é Button. A aparência não decide. Não use Button para navegar entre páginas, nem Link para executar ação.

**Abre em outra aba → ícone `arrow-up-right` à direita, sempre**, em link ou botão. O Link e o Button fazem isso com `external` (ícone de 16px, nova aba e `rel` seguro), e nos dois ele acrescenta um texto só para leitor de tela (`externalLabel`, padrão "abre em nova aba"), porque o ícone é `aria-hidden` e a pessoa que não vê não sabe que vai trocar de aba.

## Guia 6, texto longo

| Situação | Use |
|---|---|
| Texto de várias linhas sem formatação (observação, justificativa, comentário) | Textarea |
| Texto que será lido depois e fica mais claro com negrito, listas e links (descrição de chamado, comunicado) | Rich Text Editor, barra curta |
| Documento completo, com títulos, tabelas e imagens (artigo de conhecimento) | Rich Text Editor, barra completa |
| Código, script ou configuração em texto | Code Editor |

Não use editor rico para comentário curto, nem a barra completa onde a curta basta. Script nunca vai em editor rico: a formatação entra no meio do código.

## Guia 7, abrir e fechar conteúdo

| Situação | Use |
|---|---|
| Vários blocos do mesmo tipo, cada um com cabeçalho (perguntas frequentes, seções do detalhe, grupos de filtro) | Accordion |
| Um único trecho opcional com gatilho próprio ("Mostrar mais", "Ver detalhes técnicos") | Collapsible |

Não use Accordion nem Collapsible para esconder campo obrigatório ou informação que a maioria precisa, nem Accordion com um bloco só.

## Guia 8, feedback

A parte de carregamento em botão será detalhada com o documento de referência da UX.

| Situação | Use |
|---|---|
| Resultado de uma ação que a pessoa acabou de fazer (salvo, enviado, falhou) | Toast (componente `sonner`), some sozinho |
| Condição que continua valendo na página ou seção (aviso, erro ao carregar, sem permissão) | Alert, fica até a condição mudar |
| Conteúdo carregando, com forma conhecida (lista, card, tabela) | Skeleton |
| Requisição disparada por um botão (salvar, enviar, aprovar) | Button com `loading`: o próprio botão mostra o carregamento e não aceita outro clique até a resposta. Vale para toda ação que grava (salvar, enviar, excluir) (decidido em 17/12/2026) |
| Espera curta numa área pequena | Loading |
| Operação com andamento conhecido (envio de arquivo, importação) | Progress |

Não use Toast para erro que a pessoa precisa corrigir (use Alert ou a mensagem do campo), nem Loading em tela inteira quando dá para usar Skeleton.

**Falha ao salvar, pela causa** (decidido em 17/12/2026):

- **Servidor ou rede** (a pessoa não tem o que corrigir, só tentar de novo): Toast de erro com "Tentar novamente". O formulário ou a superfície continua aberto, com o que foi digitado.
- **Dado inválido** (a pessoa precisa corrigir): mensagem no campo. Se forem vários campos, também um Alert `destructive` no topo do formulário, que fica até a pessoa salvar de novo.

**Qual carregamento usar quando.** Até 300ms nada aparece (padrão Loading State), salvo a barra de troca de página, que tem limiar próprio. O que já está na tela nunca some enquanto o novo carrega.

| Situação | Use | Regra |
|---|---|---|
| A pessoa clicou num botão que chama o servidor (salvar, enviar, aprovar) | **Button** com `loading`, carregamento em fases | Ficha do [Button](fichas/button.md) e "Carregamento no botão", abaixo |
| Primeira carga de uma área com forma conhecida (lista, card, tabela, detalhe) | **Skeleton** (`SkeletonRegion`) | Ficha do [Skeleton](fichas/skeleton.md) |
| A pessoa trocou de página (menu, link) | **Page Progress**: barra de 2px abaixo do cabeçalho global; a página antiga fica até a nova estar pronta, e a nova mostra o esqueleto dela depois de 300ms sem dados | Ficha do [Page Progress](fichas/page-progress.md) |
| A pessoa pediu a próxima leva de uma lista longa | **Load More**: "Mostrando 20 de 134", Carregar mais, Tentar novamente e "Isso é tudo"; foco no primeiro item novo | Ficha do [Load More](fichas/load-more.md) |
| A tela recarrega dados que já estão nela (sozinha ou a pedido) | **Refresh Status**: "Atualizando…" pequeno e "Atualizado às 16:42"; nada some e nada bloqueia | Ficha do [Refresh Status](fichas/refresh-status.md) |
| Ação demorada sobre vários itens, que segue enquanto a pessoa trabalha | **Batch Toast**: "Fechando 48 chamados… 12 de 48", Cancelar se a ação permitir, e o resultado com sucesso, falha e "Ver falhas" | Ficha do [Batch Toast](fichas/batch-toast.md) |
| Conteúdo de um Sheet ou Dialog que vem do servidor | **Skeleton** no corpo do Sheet ou do Dialog (decidido em 17/12/2026) | Fichas do [Sheet](fichas/sheet.md) e do [Dialog](fichas/dialog.md) |
| Opções de um Select que vêm do servidor | **Loading** dentro da lista do Select (decidido em 17/12/2026) | Ficha do [Select](fichas/select.md) |
| Espera curta numa área pequena, sem forma para imitar | **Loading** | `ds-components_v4.md`, seção Loading |
| Envio ou importação de um arquivo, com andamento conhecido | **Progress** | `ds-components_v4.md`, seção Progress |

**Carregamento no botão** (validado pela UX em 2026-11-26; referência: proposta "Botão com estado de envio, 3 concepts").

Já vale hoje no Button do @cit: `loading` desabilita o botão sozinho, o anel substitui o ícone (só com ícone) ou nasce na posição do ícone final (com rótulo), e não aceita outro clique.

| Ponto | Proposta |
|---|---|
| Quando usar | Todo botão que dispara requisição ao servidor (salvar, enviar, aprovar, excluir, gerar). Ação local (abrir painel, filtrar o que já está na tela) não tem carregamento |
| Fluxo | Clique → anel + texto da fase → sucesso com check → a superfície fecha. Erro → o botão volta ao rótulo original e a superfície fica aberta, com a mensagem de erro |
| Fases | Salvando…, Tentativa 2 de 4…, Tentando novamente em 3s…, Conferindo… |
| Check de sucesso | 700 ms (400 ms com movimento reduzido), botão desabilitado nesse intervalo. **O toast de sucesso continua sempre**, junto com o check |
| Forma, em dois níveis | **Padrão:** anel com o rótulo mantido, como o Button já faz, sem mexer no layout. **Com reenvio ou etapas automáticas:** o concept B, largura fixa reservada para o maior texto e o texto da fase rolando. O concept C (faixa de status) fica como padrão de rodapé de gaveta, não de botão |
| Outros botões da superfície | Os que gravam ou excluem ficam desabilitados até a resposta. Cancelar e Fechar continuam ativos: a superfície fecha e o envio segue, ou é cancelado se o servidor permitir |
| Leitor de tela | O nome do botão continua o rótulo ("Salvar"), com `aria-busy` durante o envio. Uma região `aria-live="polite"` anuncia só o início ("Salvando") e o fim ("Salvo" ou o erro); as fases do meio só quando mudam o que a pessoa deve fazer ("Tentando novamente em 3s") |
| No código | Prop de texto da fase e largura mínima no Button (nível 2), e a região `aria-live` |
