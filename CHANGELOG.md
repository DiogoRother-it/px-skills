# Changelog

Todas as versões instaláveis via `npx github:DiogoRother-it/px-skills` / `npx @centralit/px-skills`.
O instalador imprime só a versão mais recente no terminal — o histórico completo vive aqui.

## 1.40.0 — 2026-12-29

**A regra "O Design System é obrigatório em toda UI" passa a vir com as skills.**

- **`CLAUDE.md` do produto:** o instalador cria um bloco entre marcadores com a regra (rodar a skill da etapa, abrir a ficha de cada componente, conferir contra as fichas no QA, exceção só com o ok do PX responsável). Reinstalar atualiza só o bloco; o resto do arquivo não muda.
- **Lembrete ao abrir a sessão:** o hook passa a regra ao Claude em projeto com as fichas instaladas, inclusive em worktree. A pessoa não vê aviso novo.
- **Protocolo:** as fichas, os guias de escolha e o ARK entram na hierarquia de documentos, e a regra de um overlay por vez fica igual à do Guia 3.
- **Protocolo atualizado sozinho:** cópia sem edição em `docs/px-protocol.md` é trocada pela atual. Cópia editada pelo time é mantida, com aviso.
- **Fichas do @cit 65abd4c:** ficha nova do **Code Editor** (campo de código com números de linha e cores; script nunca vai em editor rico, Guia 6), e o verificador passa a apontar token do tema que falta no produto.

## 1.39.0 — 2026-12-29

**Fichas do @cit f052ee3 e uma pergunta nova, feita uma vez por produto.**

- **Botão de expandir do Sheet:** a `px-kickoff` pergunta se os Sheets do produto têm o botão, e a resposta vale para o produto inteiro. Produto que já passou do kickoff responde na `px-proto` ou na `px-migrar-ds`. Fica nas *Decisões de produto travadas* do `PX-PROGRESS.md` e não é perguntada de novo. Gavetas secundárias, como "Mais filtros", nunca têm o botão.
- **Cabeçalho global:** Tour guiado sai da Ajuda e vira o primeiro item do menu do avatar; entram o e-mail, a Política de privacidade e os Termos de uso. O "Mais" tem dois formatos, aberto e em colunas, e o produto declara qual usa.
- **Máscara de duração** no Masked Input: 830 vira 8:30.
- **Switch em árabe:** a bolinha não sai mais da trilha.

## 1.38.8 — 2026-12-29

**Textos em dia, sem mudança nos docs do @cit.**

- **PM no lugar de PO** nas skills e no protocolo: o papel de PO não existe mais. O arquivo da `px-preview` passa a se chamar `<Projeto>-Preview-PM-<AAAA-MM-DD>.html`.
- **`px-tour` fora da cadeia no protocolo.** Ela está suspensa desde a 1.24.0, mas o protocolo ainda a listava como etapa. Volta quando o Onboarding Guiado existir no `@cit`.
- **README e terminal do instalador** passam a citar as 22 skills `pm-*` e a `px-draw`; o README também ganha a `px-change`, e o terminal deixa de listar a `px-tour`.
- O instalador não sobrescreve `docs/px-protocol.md`: quem já tem o arquivo precisa trocá-lo à mão para receber a correção.

## 1.38.7 — 2026-12-22

**@cit b756617.** A porcentagem da pílula de agentes passa a ser a média das tarefas em aberto (com uma só aguardando você, mostrava 100%). A célula de ações da Table tem o mesmo fundo das outras células: não vira bloco no escuro nem corta as divisórias.

## 1.38.6 — 2026-12-22

**@cit 377c4a3.** A bandeira do idioma no menu da conta passa a 18 por 12px (proporção 3:2) e preenche a caixa, sem a faixa branca em cima nem o corte embaixo.

## 1.38.5 — 2026-12-22

**@cit 050c371.** No menu da conta do Cabeçalho global, a bandeira do idioma escolhido fica à esquerda, no lugar do ícone, como os outros itens: sem o ícone de idiomas e nunca solta entre o texto e a seta.

## 1.38.4 — 2026-12-22

**@cit 03a2536.** Cabeçalho global no modelo do ITSM: abas diretas ou domínios, o "Mais" como navegador (Acesso rápido e Módulos, migalha, busca, "você está aqui" e o botão que lembra a última tela), e quando falta espaço a pílula de agentes compacta antes de as abas virarem ícone. A pílula volta às cores do styleguide. O menu da conta ganha ícones e a bandeira de cada idioma (SVG), com o árabe obrigatório; a troca de idioma fica só aí. Ações de um item na ordem CTA, secundária e ⋮. Alert Dialog pequeno até 448px.

## 1.38.3 — 2026-12-22

**@cit 72e3606.** Na Table, o cabeçalho "Ações" tem o mesmo fundo dos outros cabeçalhos, e a ficha passa a dizer 32px nos botões da coluna de ações.

## 1.38.2 — 2026-12-22

**@cit 406cbbb.** A Table ganha a coluna de ações do ITSM: rótulo "Ações", um CTA Primário só com ícone sempre à vista e o "⋮" Secundário com as outras ações, 32px, 8px entre eles, presa à direita. Todo "Mais ações" do DS passa a usar ⋮ (três pontos na vertical).

## 1.38.1 — 2026-12-22

**@cit bb93fa1 (depois da 1.8.0).** As fichas trazem o Toggle Group em pílulas para filtros rápidos (soltas, ponta redonda, quebram linha, de 2 a 7, a ligada em verde claro com borda verde, nunca o verde cheio do botão principal), o Batch Toast com Ocultar e Cancelar numa linha abaixo da barra e o tamanho do Switch corrigido (20 × 32).

## 1.38.0 — 2026-12-21

**@cit 1.8.0.** As fichas vêm da versão 1.8.0: a Casca de página (bloco com a estrutura de toda tela: Pular para o conteúdo, Cabeçalho global, breadcrumb, cabeçalho da página, conteúdo no grid, exceção e avisos) e o Skip Link viram stable; no celular, o Tab do rodapé empilhado passa primeiro pelo botão principal, que fica em cima; campo ou botão sobre imagem usa a sombra de cartão.

## 1.37.1 — 2026-12-21

**@cit 1.7.1.** As fichas vêm da versão 1.7.1: o check da caixa marcada aparece dentro do Multi-select e do Command, e a ficha do Combobox corrige o hover do gatilho (igual ao Select).

## 1.37.0 — 2026-12-21

**O @cit 1.7.0 chega às skills.** As fichas, os guias e os contratos dos blocos vêm da versão 1.7.0 do @cit: 95 componentes `stable`, conferidos no teclado, na árvore de acessibilidade, nos dois temas e nas duas marcas.

- Docs novos no projeto: `escrita-e-formatos.md` (tom, maiúsculas, gênero, datas, números e moeda) e `verificador.md` (o script que confere o código contra as regras do DS).
- `px-proto`: duas fontes novas na tabela de onde vem cada resposta, o guia de escrita e o verificador antes do handoff.
- Regras novas que mudam o protótipo: somente leitura sem borda e sem fundo, link no texto sempre sublinhado, formato Cartões da Table, Accordion com linhas da tabela, Cabeçalho global com "+", Acessibilidade e Ajuda no menu da conta, e o token `--primary-ink` para texto na cor da marca.

## 1.36.10 — 2026-12-18

**Correção: o instalador passa a copiar os contratos dos blocos.** Na 1.36.9 a pasta `docs/design-system/contratos/` chegava vazia, porque o instalador só copiava `.md` das subpastas. Agora copia também os `.schema.json`.

## 1.36.9 — 2026-12-18

**Casca de página e contrato dos espaços (@cit b2ab483).** Bloco novo Casca de página: a estrutura de toda tela de produto, com o fundo `--page` (cinza claro), o conteúdo a 24px do cabeçalho e os avisos abaixo do cabeçalho. Os blocos passam a ter o contrato dos espaços em tabela e em JSON Schema (`docs/design-system/contratos/`), por enquanto na Casca de página e no Cabeçalho global. O px-proto manda seguir o contrato e usar a Casca em toda tela de produto.

## 1.36.8 — 2026-12-18

**Correção na ficha do Cabeçalho global (f01d5fd).** O item Conta tinha um resto de script no texto da Ajuda, e o índice das fichas ainda listava a Ajuda como botão da barra.

## 1.36.7 — 2026-12-18

**Categoria Blocos do @cit (680f0f7).** Bloco é uma montagem pronta, igual em todo produto, em que o produto só preenche os espaços: Cabeçalho global, Telas de acesso, Telas de exceção e Telas de IA. Entra o `blocos.md`, e o px-proto passa a mandar usar o bloco pronto. O Cabeçalho global ganha o "+" de criar depois da Busca e a Ajuda dentro do menu da conta.

## 1.36.6 — 2026-12-17

**Regras de sombra nos fundamentos do @cit (c577635).** Entra o mapa de elevação: cada tipo de elemento tem um nível fixo de sombra, do conteúdo sem sombra ao Dialog. Só o Card clicável inteiro sobe um nível no hover, a borda junto com a sombra é opcional, e o Toast e o painel do Navigation Menu passam a usar `shadow-priority`.

## 1.36.5 — 2026-12-17

**Fichas em dia com a main do @cit (d00d9d8, depois da 1.6.0), com o que o teste 3 do prompt de consultor encontrou.** Entram a ficha nova do Toast (texto de 14px, barra de tempo e, no celular, o Toast com ação fica até a pessoa fechar), o padrão de Endereço (CEP primeiro, com o preenchimento pelo CEP), o formulário em página (sem Card, até 8 colunas, ações no fim), a falha ao salvar decidida pela causa (Toast quando é servidor ou rede, campo e Alert quando é dado inválido), o hover do Primário pelo token, o Page Header sem ajuste nas letras e o Unsaved Guard também ao sair da página.

## 1.36.4 — 2026-12-17

**Fichas sem nenhum ponto "A decidir pela UX".** Todas as decisões da UX de 17/12 entraram nas fichas e nos fundamentos do @cit: listagens e filtros (Multi-select para filtro de várias escolhas, "Limpar filtros" secundário, anúncio do "Nenhum resultado", busca com Input Group), campos (máscaras, Tag Input, Calendar, Signature Pad, Input "só letras"), navegação (Command com Ctrl/Cmd + K), Toggle com borda no pressionado, IA, carregamentos, tipografia, movimento e a regra geral da ordem do Tab. Onde a decisão ainda pede código, a ficha diz em "O que muda no código".

## 1.36.3 — 2026-12-17

**Fichas em dia com o @cit 1.5.3.** Altura padrão de 40px em toda a família de campos (Combobox, Multi-select e datas com a borda dos campos), Badge de 24px, cabeçalho global de 56px, margem recomendada de 24px em telas largas (o PX pode mudar no produto), Card com conteúdo encostado na borda, Item dentro de lista e a cor de cada produto definida pela diretoria.

## 1.36.2 — 2026-12-17

**Fichas em dia com o @cit 1.5.2.** Navegação dos produtos no cabeçalho global (sem menu lateral), alinhamento de números na Table, Guia 8 e fichas do Field e do Cabeçalho global corrigidas.

- `px-proto` e `px-change` deixam de citar a contagem antiga do catálogo (53): hoje o `@cit` tem 118 itens, e as regras de todos os componentes estão nas fichas.

## 1.36.1 — 2026-12-16

**Fundamentos e fichas em dia com o @cit 1.5.1** (tag `v1.5.1`, commit `70a954c`): margem lateral do corpo e do cabeçalho global de 16px no celular e 24px de 768px em diante (o grid dava 40px no desktop, e o cabeçalho, 32px).

## 1.36.0 — 2026-12-16

**O DS vira contrato sem stack e as skills seguem o combinado com a engenharia em 16/12.** Fichas em dia com o @cit 1.5.0 (tag `v1.5.0`, commit `5d2243d`).

- **Fichas como contrato (decisão 22):** as 83 fichas descrevem como o componente é e se comporta, com a seção **Especificação** (anatomia, medidas, cores por estado, tipografia) e o código React só no fim, em "Implementação React (@cit)". Os tokens do @cit também saem em JSON (DTCG).
- **`px-proto`:** tela com caminhos em aberto é explorada primeiro num **canvas de design**, com 2 a 4 direções lado a lado, antes de construir no sandbox (Passo 4c). HTML solto nunca é a primeira opção, e o canvas nunca vai ao dev. O sandbox também deixa claro que a falta de stack não trava o protótipo.
- **`px-intake`:** pergunta se a stack já foi definida, mas **stack indefinida nunca trava a descoberta**. Produto do zero segue descoberta, rodada técnica com a engenharia e só então histórias para entrega.
- **`px-handoff`:**
  - produto novo só vai para desenvolvimento depois da rodada técnica (o resto não espera);
  - os dados de exemplo viram **proposta de contrato**, que o dev valida;
  - o `interacoes.md` aponta para a ficha no ARK em vez de copiar medidas, e os tokens vêm do `tokens.json` do @cit;
  - o POC de handoff na stack do produto fica fora desta skill, com roteiro próprio.

## 1.35.0 — 2026-12-16

**Fichas e fundamentos do DS em dia com o @cit 1.4.0** (tag `v1.4.0`, commit `1b25242`).

- Decisão 21, fundamentos completos: escala tipográfica em tokens (`text-display` a `text-code`), cores de gráfico próprias no tema escuro e a regra de movimento.
- Ficha nova **Telas de IA**: os 8 blocos de IA (Chat, Message, Prompt Input, Suggestion, Reasoning, Sources, Task e Confirmation) e as 9 regras de toda tela de IA.

## 1.34.0 — 2026-12-16

**Fichas do DS em dia com o @cit 1.3.0** (tag `v1.3.0`, commit `9a94058`).

- Decisão 20: o @cit é o design system oficial de toda a empresa. O DS de outra área (`@citsmart/ui`) não é usado nos protótipos.
- 31 fichas novas, 82 no total: máscaras e validações brasileiras (CPF, CNPJ alfanumérico, CEP, telefone, datas, moeda; campo com máscara, numérico e de horário), componentes de dados (métrica, tendência, minigráfico, linha do tempo, feed, trilha de auditoria, tabela em árvore, seletor de colunas, lista virtual, cartões de registro, avatar), telas de acesso (entrar, senha, código de verificação, duas etapas, sessão expirando) e navegação, listas e acessibilidade (árvore, cabeçalho de página, sumário, filtros, ações em massa, pular para o conteúdo, painel de acessibilidade).

## 1.33.2 — 2026-12-16

**Fichas do DS em dia com o @cit 1.2.0** (tag `v1.2.0`, commit `99c772d`). Fecha a decisão 19, das telas de IA.

- Balão (Bubble) com três variantes: Secundário para a pessoa (o padrão), Fantasma para a IA e Perigo para o erro. Primário, Suave, Tingido e Contorno saem do DS.
- Erro e resposta interrompida vêm prontos no Message (`MessageError` e `MessageStopped`), com o anúncio da resposta ao leitor de tela só no fim (`status`).

## 1.33.1 — 2026-12-16

**Fichas do DS em dia com o @cit 1.1.0** (tag `v1.1.0`, commit `22f0297`).

- Decisão 18: desabilitado em cores, sem opacidade; foco de 2px afastado 2px; tamanho `sm` em toda a família de campos e área de toque de 44px no celular; botão com carregamento em fases (Guia 8).
- Seis fichas novas, 51 no total: `exception-state` (telas de exceção, com o hook `use-retry` e o fluxo de tentativas), `empty` (estado vazio com o visual do @cit), `page-progress`, `load-more`, `refresh-status` e `batch-toast`.
- Fichas do Skeleton, Sheet, Dialog, Select e Combobox com os esqueletos prontos e o carregamento dentro de Sheet, Dialog e Select.
- Guia 8 com a tabela "Qual carregamento usar quando".

## 1.33.0 — 2026-12-16

**Menos perguntas, mesma régua.** Uma PX relatou que, numa tela nova pelo caminho épico, request, proto, story e handoff, as perguntas pareciam uma prova. As skills perguntavam bloco a bloco, pediam "confirma?" ao fim de cada bloco e perguntavam o que a skill anterior, as fichas ou o `PX-PROGRESS` já respondiam.

- **Propor é o padrão** (protocolo e skills do caminho): a skill preenche o artefato com o que já está escrito (semente do épico, `publico-alvo.md`, decisões travadas, fichas, guias, código) e mostra a proposta com as fontes.
- **Só a lacuna que muda a decisão vira pergunta**, todas numa rodada (até 4 por chamada), nunca uma rodada por bloco.
- **Um eco só, no fim** de cada skill, no lugar do "confirma?" por bloco (`px-request`, `px-epic`, `px-story`).
- **`px-request`:** Passo 0b herda a semente do épico; novo modo enxuto para tela simples; a skill escreve os N/A; componente trivial herda propósito e estados da tela; o campo `Tipo` registra se a tela é nova.
- **`px-epic`:** a lista de telas é validada de uma vez, não tela por tela.
- **`px-story`:** a rubrica de usabilidade vem proposta inteira a partir do request e do proto.
- **`px-proto`:** a ambiguidade entre componentes é resolvida pela ficha e pelo guia, com a fonte escrita; só o que eles não decidem vira pergunta, junto com os pontos "A decidir pela UX" numa rodada.
- **`px-handoff`:** repositório do dev, repositório central e código para consulta são lidos da entrega anterior; "esta tela já existe?" vem do campo `Tipo` do request.

O gate ⚠️ de componente fora do catálogo e o aceite antes de push continuam sendo sempre perguntados.

## 1.32.1 — 2026-12-15

**Fichas do DS em dia com o `@cit`** (commit 3e98be8). Os lotes 4 a 6 aplicaram as fichas de formulários, sobreposições e exibição; cada item aplicado saiu da seção "O que muda no código" da ficha, e os que esperam decisão estão marcados. A `px-proto` passa a ler o comportamento atual (por exemplo, o Multi-select com busca no servidor e "Selecionar os N encontrados", e o Switch com estado salvando).

## 1.32.0 — 2026-12-15

**Regras de uso de todo componente.** O `@cit` passou a ter uma ficha de uso por componente (45 fichas), os guias de escolha e as decisões da UX, em `docs/design-system/`. As skills passam a usar essas regras.

- **Instalador:** copia para o projeto a pasta `docs/design-system/fichas/`, o `guias-de-escolha.md` e o `decisoes-ux.md`, junto dos documentos que já vinham. A pasta `fichas/` é espelhada: ficha que sai da fonte sai do projeto.
- **`px-proto`:** o inventário troca "o que a doc acrescenta" por "o que a ficha acrescenta". A regra de uso sai da ficha e do guia do grupo; o `ds-components_v4.md` vale só onde não há ficha. Ponto "A decidir pela UX" de que a tela depende vira pergunta ao PX. O que a ficha lista em "O que muda no código" é débito do `@cit`, não do projeto. Descumprir a ficha conta como divergência do DS (Passo 4b).
- **`px-request`, Bloco 6:** a variação sai do guia do grupo e da ficha de cada candidato.
- **`px-handoff`, Bloco 3:** cada spec ganha a seção "Componentes e fichas": a ficha que vale para cada componente da tela, as decisões do PX e as divergências declaradas. É como o dev, que não usa as skills, fica sabendo da regra.
- Sai o aviso de que "17 dos 53 componentes não têm entrada": todo componente do catálogo tem regra.

## 1.31.5 — 2026-12-15

**Telas de IA e nomes que mudaram no DS.** O `@cit` ganhou as peças de IA (base AI Elements do shadcn, ajustada ao DS) e trocou quatro nomes do shadcn pelos do DS.

- **`px-proto`, inventário:** tabela "Nomes que mudaram no DS" (Drawer é `sheet`, Toast é `sonner`, Spinner é `loading`, Native Select é `select`) e tabela "Telas de IA" com os 8 blocos (Chat, Message, Prompt Input, Suggestion, Reasoning, Sources, Task e Confirmation) e as peças de cada um. Parte da prancha 05 da vitrine do `@cit`.
- **Par novo na varredura:** "o que a IA fez" devolve `trace` e `accordion`.

## 1.31.4 — 2026-12-02

**Tela que já existe não ganha história nova só por receber o DS.** Na primeira aplicação em telas existentes, a `px-handoff` pediu BDD para telas que só recebiam o DS ou um ajuste visual e criou uma segunda história de negócio para o que o produto já fazia (relato da Mariana, 2026-12-01).

- **`px-handoff`, pergunta 5: "Esta tela já existe no produto?"**, tela por tela, antes de varrer as histórias. Nova: história com BDD completo. Existente com mudança de comportamento ou regra: a história existente é atualizada (`vN`), nunca duplicada. Existente só com DS ou ajuste visual: sem história nova; a tela entra com spec, referências e medidas, marcada no `mapa-de-telas.md` e declarada no `handoff.md`.
- **Modelos:** o `handoff.md` lista as telas existentes que só recebem o DS, e o campo História da `tela.md` aceita "existente, sem mudança de comportamento".

## 1.31.3 — 2026-12-01

- **`ark-produto`: o PDF da proposta abre no ARK.** As páginas HTML do portal ganharam `allow-modals`, e o "Baixar PDF" passa a abrir o diálogo de impressão. A skill deixa de tratar isso como limite e manda conferir no portal, logado, depois de subir.

## 1.31.2 — 2026-12-01

**O dev não decide regra de negócio sozinho.** Até aqui, o `lacunas.md` mandava o dev decidir, anotar e seguir. No teste da Vitrine, das 30 lacunas apontadas pelo dev, 14 eram de regra, dado, comportamento ou texto, e uma delas virou uma tela que a regra proibia.

- **`px-handoff`: lacuna tem tipo, e o tipo diz se o dev trava ou segue.** Regra de negócio ou dado, e comportamento ou texto: **trava**, o dev chama o PX. Visual coberto pelo @cit ou pela referência, e montagem ou defeito do pacote: **segue** e anota. Na dúvida, trava.
- **O PX responde e decide,** inclusive sobre regra de negócio: o PX é o dono do produto. Sai o "confirme com o PO" da história desatualizada.
- **`lacunas.md`:** nova coluna Tipo (Negócio, Comportamento, Visual, Montagem) e "Resposta do PX". Lacuna Visual que precisou ser refeita tem o Tipo corrigido, para a contagem ajustar o critério.
- **`COMECE-AQUI.md`:** a seção "Achou lacuna ou contradição?" traz a tabela dos quatro tipos e o que fazer em cada um.

## 1.31.0 — 2026-12-01

**O comercial procurou no ARK a matriz de oferta, os argumentos de venda e o guia, e não achou.** Na vitrine eles existiam; na primeira versão da `ark-produto`, não.

- **Matriz de ofertas, uma por produto:** "Planos e preços" vira "Planos e matriz de ofertas". Com `dados.compare`, o gerador monta a seção "Compare recursos" (uma tabela por categoria, planos nas colunas) e a `dados.nota` no fim.
- **Guia de posicionamento vira duas páginas restritas,** no formato do Hyper Agents: **Posicionamento e pitch** (A0 + A1 do Kit GTM) e **Argumentos de venda** (Cartão de bolso + A2c + A1). A matriz usa o A2a junto com `produtos.json`.
- **Obrigatórias, com opção de incluir depois:** sem Guia, as páginas entram com "Em preparação" e o responsável; Guia incompleto vira o que existe mais a lista do que faltou; nada é inventado.
- **PDF não é anexado:** o arquivo enviado ao ARK abre sem login mesmo em página restrita. O conteúdo vira markdown, extraído com o novo `scripts/extrair-texto-pdf.swift`.
- **PM, PX, status e versão:** a skill confirma com o PX quem são o PM e o PX responsáveis (nome e e-mail), o status e a versão, e tudo entra na ficha da Visão geral. Campo vazio ou "A definir" vira pergunta; divergência de versão ou categoria entre `dados` e `detalhe` faz o gerador parar e pedir o valor confirmado; status fora de venda e contato exposto em página pública geram aviso.
- **PDF da proposta no ARK:** o time do ARK está liberando a impressão nas páginas HTML. A skill manda manter a detecção e testar o "Baixar PDF" no portal depois de subir, em vez de dar o PDF como impossível.
- **Onde estão os dados:** a skill aponta para a vitrine no `px-projects` (`vitrine/vitrine-web/andaime/dados/produtos.json`) e avisa que o `dados-matriz-mock.ts` está desatualizado.

## 1.30.0 — 2026-12-01

**O ARK substitui a vitrine, e cada PM e PX precisa levar o próprio produto para lá.** O formato foi fechado no Hyper Agents (espaço `hyperagents`, página "Conheça o produto"); esta versão empacota o caminho para os outros produtos.

- **Nova skill `ark-produto`.** Pré-requisito do MCP do ARK, as perguntas antes de criar (produto, espaço, cases com cliente nomeado, banner, calculadora, check-in), a estrutura das 8 páginas com ordem e acesso, a regra da IA de cada produto (o Hyper Agents reduzido ao contexto do produto), demo e calculadora em HTML, revisão do que fica público antes de publicar e os limites do ARK.
- **Gerador de páginas** em `scripts/gerar-paginas-md.py`: lê os dados do produto de um JSON (o `produtos.json` do protótipo ou um montado com a pessoa, formato em `references/formato-dos-dados.md`) e avisa travessão vindo dos dados.
- **Banners prontos** em `assets/banners/` para Hyper Agents, ITSM, Agility, Aura, Autonomous, GRCS e Hive. Produto fora da lista não ganha banner inventado: segue sem ou passa pela `styleguide-de-produto`.
- Sem dados do tenant no pacote: endereço do ARK e ids de perfil são descobertos pelo MCP na hora.

## 1.29.0 — 2026-12-01

**O handoff mandava código e, com ele, decisões que são da engenharia.** Quando o dev usava React com shadcn, o pacote levava o fonte do protótipo para copiar, e junto iam roteador, bibliotecas, estrutura e critérios de entrega. No CIT Contracts isso virou ruído, e a engenharia pediu um handoff que funcione em qualquer stack (reunião de 2026-11-25 e o parecer "Fronteiras do Design System").

- **`px-handoff`: um formato só, independente de stack.** O pacote leva tokens como delta sobre o `@cit` (CSS e JSON), uma spec por tela e por componente (estrutura, medidas, comportamento, estados, pop-ups, textos), medidas e imagens de referência geradas do preview, dados de exemplo, histórias, regras, personas e flows. Sai a inspeção de stack do repo do dev, o caminho do fonte (`<produto>/`, `proto/`, `index.css`, `ui-kit.md`, `pre-requisitos.md`), o lint e o `tsc` no repo do dev e a tabela de dependências.
- **Gerado, não escrito:** novos `scripts/gerar-tokens.mjs` (delta sobre o `@cit`), `scripts/referencias.mjs` (`capturar` cada estado, `medir` cada peça com o token de cada valor, `conferir` a implementação contra as referências) e `scripts/cit-css-puro.mjs` (o CSS do `@cit` só com variáveis, para stacks sem Tailwind). Novo BLOCO 3 da skill.
- **Lacunas voltam como correção:** `lacunas.md` no pacote, onde o dev anota o que a spec não respondeu; a UX corrige na origem e a linha fecha na entrega seguinte.
- **Código só como consulta, e só combinado com a engenharia:** em `consulta/`, fora do pacote, com o aviso de que não é entrega.
- **Sem `CHANGELOG.md` nem `entregas/` na branch de UX `ux/ui`:** o histórico é o do Git, e o resumo vai na descrição do MR (`templates/mr-descricao.md`).
- **Portão de especificação** no lugar do portão de forma: reprova código, seletor ou rota na spec, token faltando, referência citada e ausente, medida sem token e hex solto. Testado contra erros plantados.
- **"Tronco" passa a se chamar "branch de UX" (`ux/ui`)**, a palavra que o dev já usa. O modelo não muda: uma branch separada do produto, uma branch por entrega, MR e tag, como no ITSM e no myHub.
- **Accordion: um por vez ou vários abertos é escolha do designer** (decisão da UX de 2026-11-26). O `px-request` pergunta o modo no Bloco 6 e registra no artefato; o `px-proto` deixa de fixar `type="single"` e usa `multiple` quando o modo for vários abertos.
- **Sobreposições seguem o Guia 3 do DS** (validado pela UX em 2026-11-26): `px-request`, `px-proto` e `px-migrar-ds` passam a dizer que só o Sheet abre Dialog ou Alert Dialog por cima, que a confirmação destrutiva dentro de um Dialog é um Alert Dialog que o substitui (e não mais resolvida no próprio modal), que Popover pode abrir dentro de Dialog ou Sheet, e que o Drawer saiu do DS (vira Sheet).
- **`px-request` pergunta sobre processamento demorado** (Bloco 7): quando uma ação manda algo para ser processado e o resultado não volta na hora (análise com IA, importação, relatório), a entrevista registra o que a pessoa vê enquanto espera, se pode sair da tela, como fica sabendo do resultado, se pode cancelar e o que vê se falhar. Só a intenção: a técnica fica com o dev, como no `px-handoff`.
- **Novos modelos:** `tela.md`, `componente.md`, `lacunas.md`, `comece-aqui.md`, `mr-descricao.md`, `estados.exemplo.json`.
- **Corrigido depois de duas simulações de entrega na Vitrine** (UX e dev independentes):
  - **Seletores pelo que o usuário vê** (`papel:nome`, `texto:`, `rotulo:`; classe, id e `data-*` são recusados), para a mesma lista de estados conferir a implementação em outra stack. Recorte de card com `"subir": "cartao"`.
  - **`confirmar`** prova que o estado está na tela antes do ✔; captura com ação usa a janela; `--so` recaptura um estado; recorte abaixo da dobra.
  - **`substituir`** troca dado real nas imagens e nos dados; **comando `dados`** exporta as fixtures que o preview usa, para dado e imagem baterem.
  - **`medir`:** tokens do @cit (`"cit"`), opacidade (`--success a 15%`), `"aceitos"` com dono, coluna "Elemento medido", erro quando a peça não existe, `"antes"` para hover e foco.
  - **Comando `icones`:** lista os ícones de cada estado e grava os SVGs do Lucide.
  - **`gerar-tokens.mjs`** lista os tokens novos.
  - **Skill:** casca do portal obrigatória, ícones na spec, história desatualizada (o preview vence, com o PO quando muda regra), estado sem como capturar, dado pessoal no preview; portão compatível com zsh, que aceita `⚠ aceito`, procura em `assets/` e confere a ordem só pelas definições de CA.
- **Terceira rodada, depois da segunda simulação:**
  - **Comando `textos`:** a árvore de acessibilidade de cada estado (`textos/<estado>.yml`), com todo texto visível e o nome de cada controle, tooltip e toast.
  - **`medir` por largura** (`"larguras"`, `"colunas"`): o tamanho das peças e as colunas das grades nos pontos de quebra.
  - **`dados` avisa campo com valores diferentes no mesmo item** ("um campo, um valor").
  - **Spec:** toda peça descrita tem medida, o que está fora da leva diz o que a tela mostra, e o campo que identifica cada item.
  - **Pacote mais enxuto:** sem pastas vazias de personas, flows e tours; o processo interno da UX vai para `planning/<iniciativa>/handoff/fechamento.md`, fora do pacote.
  - **Roteiro rápido** com os comandos em ordem no topo da skill.
- **Checagem de coerência (`scripts/coerencia.mjs`), depois da terceira simulação:** cruza a spec escrita à mão com o que foi gerado. Texto citado contra `textos/` (com "..." × "…"), "não aparece" e "desabilitado" contra os estados citados, "Quem vê o quê" por papel, nome acessível citado e texto visível com nome diferente, ícone contra `assets/icones/` (só nomes que existem no Lucide), números do `handoff.md`, tokens contra o @cit e travessão vindo do protótipo. No pacote da terceira rodada, pegou 5 das 6 contradições que o dev encontrou e mais 7 que ele não registrou. Também: `textos` inclui os tooltips nativos (`title`) e `gerar-tokens.mjs` diz "N valores em M tokens".
- **`px-migrar-ds`:** trabalha no protótipo, nunca no código de produção; o componente do `@cit` é regra do protótipo, não do produto; as Engineering Directives orientam o protótipo e não viram exigência para a engenharia.
- **`px-proto`, `px-preview`, `px-tour`:** deixam de dizer que o fonte é copiado pelo dev; a anatomia passa a valer para todo protótipo.

## 1.28.0 — 2026-11-24

**Produto que chegava de outra área não tinha caminho para o `@cit`.** A adequação ao DS e a identidade do produto (logo, cores, fonte, ícones) eram feitas à mão, sem régua de regressão e sem método para a marca.

- **Nova skill `px-migrar-ds`:** migra o produto para o `@cit` sem redesenhar e sem mudar comportamento. Etapas com ok do UX entre cada uma: diagnóstico (com baseline visual de todas as telas e estados, desktop e celular, por `scripts/baseline.mjs`), identidade (chama a `styleguide-de-produto`), plano em passos pequenos e implementação passo a passo comparada com a baseline. Conflito entre "preservar" e regra inegociável do DS vira decisão do UX, não correção automática. Profundidade à escolha: só tokens, tokens + componentes, ou reescrita pela `px-audit`. Não roda git (fica com a `px-setup`). A captura da baseline usa o `playwright` do projeto do produto.
- **Nova skill `styleguide-de-produto`:** identidade do produto em qualquer estilo (geométrico, contorno, arredondado, gradiente, monograma, desenho livre ou SVG feito no Figma). Briefing próprio para o logo (manter, refinar ou criar), 4 a 6 regras de linguagem tiradas da referência, 2 ou 3 opções do logo e de cada módulo num canvas, cores conferidas por contraste, tipografia e ícones de marca, banners e animações dentro das faixas do DS. Entrega SVGs (logo em três arranjos, marcas em 4 versões), `tokens.css`, `produtos.json` e a página do styleguide. Roda sozinha ou chamada pela `px-migrar-ds`; os scripts precisam de `python3`.
- **Instalador mostra sempre as novidades das 2 últimas versões**, no mínimo, além do que o repo ainda não tinha. Antes, quem já estava em dia ou instalava pela primeira vez via uma versão só, ou nenhuma.

## 1.27.0 — 2026-11-17

**Dois design systems em uso, e o token do registry tratado como pessoal.** A cadeia perguntava o DS a cada projeto e mantinha dois caminhos (`@cit` e `boilerplate-cit`) em todas as skills. E, em 2026-11-17, um token revogado no ambiente devolveu `403 Forbidden - Your account has been blocked`; o caminho sugerido foi "desbloquear a conta" ou "usar o token de outro usuário".

- **Um DS só: `@cit`.** O `boilerplate-cit` (registry `@centralit`, GitHub `centralit-boilerplate`) foi descontinuado. A `px-setup` não pergunta mais o DS; clona sempre o `centralit/shadcn`. Todas as skills, templates e o `px-protocol.md` passam a falar só do `@cit`.
- **Pasta no DS antigo é barrada, não adaptada:** `px-start`, `px-proto`, o hook de sessão e o instalador reconhecem o registry `@centralit` e mandam montar um sandbox novo.
- **Instalador:** `--ds` removido; instala sempre os docs do `@cit`. `assets/design-system/boilerplate/` e a fonte `boilerplate` do `scripts/sync-ds.mjs` saem do pacote.
- **Token compartilhado:** o `CIT_REGISTRY_TOKEN` passa a ser o Project Access Token `ds-registry-readonly` do `centralit/shadcn` (Reporter, só `read_api`), pedido ao Diogo Rother e colado pelo próprio PX no perfil do shell, nunca no chat nem no projeto. A `px-setup` explica o 403 de conta bloqueada (token revogado ou expirado), que o token não serve para o clone (que usa o login do GitLab da pessoa) e a validade.
- **Remote de procedência renomeado para `ds-upstream`.** Sandboxes antigos com `boilerplate-upstream` apontando para o `centralit/shadcn` continuam aceitos pelo `px-proto`, pela `px-handoff` e pelo hook.
- **Hook de sessão:** checa `CIT_REGISTRY_TOKEN` no lugar do `CENTRALIT_TOKEN`, reconhece sandbox pelo registry `@cit` e avisa quando a pasta está no DS antigo.

## 1.26.0 — 2026-11-11

**A `px-draw` só sabia fazer um rascunho HTML estático e neutro.** Para comparar caminhos e levar para reunião, o time montava o quadro à mão.

- **Dois formatos à escolha do UX (Passo 0):** **HTML único**, para testar uma ideia a fundo (vista do problema, vista da proposta funcionando e painel de testes com "Comparar com hoje"), e **canvas de propostas** no Artifacts (tipo Design), com uma linha por pergunta de design, telas numeradas em fluxo ou variações, "Hoje" em cima da proposta, post-its e páginas. Todas as telas do canvas têm PLAY, e a skill avisa o UX que o quadro é interativo. Sem a ferramenta de Artifacts, cai para o HTML único.
- **Visual pelo estado do projeto:** design system do projeto (`@cit` ou `boilerplate-cit`) quando já está definido; neutro só no discovery inicial.
- **Fechamento por linha:** o UX diz qual variação venceu em cada linha, e o link vai para o `PX-PROGRESS`. Proibido dado inventado com cara de real.
- `px-start` passa a oferecer "Exploração visual (HTML único ou canvas)" no lugar de "Rascunho HTML descartável".

## 1.25.0 — 2026-11-11

**Projeto novo nascia no design system antigo sem ninguém escolher.** A `px-setup` sempre clonava o `centralit-boilerplate`, cujo registry é `@centralit`; o instalador via isso e instalava os docs do `boilerplate-cit`, mesmo em sistema novo, que deveria estar no `@cit`.

- **`px-setup` pergunta o DS** (Passo 1b), com `@cit` como padrão para sistema novo. A escolha define o clone (`gitlab.cithyper.click/centralit/shadcn` ou `centralit-boilerplate`), o registry e o token (`CIT_REGISTRY_TOKEN` com `PRIVATE-TOKEN`, ou `CENTRALIT_TOKEN`), o `--ds` do instalador e de onde o teste de alcance deve responder. Depois de instalar, confere o `ORIGEM.md`; DS diferente do escolhido para o setup.
- **`px-start` confere o DS de um sandbox que já existe** (`ORIGEM.md` e registry), avisa quando um sistema novo está no `boilerplate-cit` e para se os dois discordam. O DS entra no eco e no `PX-PROGRESS` (`ds: cit | boilerplate`).

## 1.24.0 — 2026-11-09

**O mesmo documento de design system tinha uma versão em cada projeto.** O instalador copiava os docs de `docs/design-system/` só quando o arquivo não existia, e nunca atualizava. Medido no `px-projects` em 2026-11-09: o `ds-components_v4.md` e o `ds-foundations_v4.md` do pacote, do `@cit`, do boilerplate e de cada projeto eram todos diferentes entre si. Além disso, os docs eram de um DS só, e hoje há dois em uso.

- **Dois design systems, cada um com a sua fonte:** `@cit` (GitLab, `centralit/shadcn`) e `boilerplate-cit` (GitHub, `centralit-boilerplate`). O pacote traz os dois em `assets/design-system/<ds>/`, com um `ORIGEM.json` (repositório, commit, versão).
- **O instalador escolhe pelo projeto:** pelo registry do `components.json` (raiz ou até dois níveis abaixo); `--ds=cit|boilerplate` manda sobre a detecção. Sem registry conhecido, vale o `boilerplate-cit`. Num repo com os dois (um monorepo de projetos), não instala e pede o `--ds` dentro da pasta do projeto.
- **`docs/design-system/` passa a ser gerada:** é sobrescrita a cada instalação e ganha um `ORIGEM.md` que diz de onde veio e que não se edita ali. Cópia antiga feita à mão e diferente vai para `.anterior-<data>/` antes da troca. Trocar de DS é trocar o registry e reinstalar.
- **`scripts/sync-ds.mjs`** traz os docs das fontes antes de cada versão, e `--verificar` diz se algum está atrás. Ele recusa o boilerplate abaixo da 0.4.0, para não apagar o Onboarding Guiado que a `px-tour` usa.
- **O `boilerplate/` passa a ser o do GitHub (0.3.1).** O pacote distribuía, desde a 1.18.0, a entrada do **Onboarding Guiado**, que viria da 0.4.0 do boilerplate. A 0.4.0 foi feita numa máquina que não está mais acessível, nunca foi publicada, e o código do componente se perdeu. Os docs voltam ao que existe de fato: o **Tour Guiado** (`tour`). O `ds-foundations` do boilerplate sobe para o da fonte (sombras com valores, paleta dos gráficos e a exceção de contraste do `muted-foreground`). A spec do Onboarding Guiado foi guardada no boilerplate, em `docs/propostas/onboarding-guiado.md`.
- ⛔ **`px-tour` suspensa.** Ela foi escrita sobre o Onboarding Guiado, que não existe em nenhum dos dois DS. Ao ser chamada, avisa e para, sem gerar código para um componente inexistente, e oferece reconstruir o componente pela spec ou montar um guia com o `tour` pela `px-request`. Volta quando o componente existir.

## 1.23.0 — 2026-10-07

**A 1.22.0 trocou a branch órfã pelo tronco de uma vez, mas os produtos estão em adequação.** Há repos com entregas órfãs em andamento, em que migrar agora custaria mais do que ajuda.

- **`px-handoff` — dois modelos:** **Handoff Tradicional** (branch órfã `ux/<label>`, pasta `handoff-ux/<label>/`, `preview/<label>-proto.html`) e **Handoff Novo** (tronco `ux/ui`, como na 1.22.0).
- **Análise antes de recomendar** (pergunta 4 e a seção "Modelo de entrega"): branches `ux/*` do repo do dev (órfãs ou do tronco), padrão da pasta e dependência do caminho antigo em scripts, CI ou docs do dev. Tronco existente ou primeira entrega: Novo. Entregas órfãs sem sinal de custo: Novo, migrando a partir da última órfã. Com qualquer sinal de custo (entrega em consumo, dev sem MR ou PX sem permissão, script dependendo do caminho, prazo): Tradicional, com a migração registrada como pendência.
- **Handoff Novo com acompanhamento obrigatório do líder de UX (Diogo Queiroz)** na criação ou migração do tronco e na primeira entrega por ele, registrado no `handoff.md` antes do push.
- **Migração:** o tronco nasce da última órfã (a pasta perde a versão no nome no primeiro commit), em vez de nascer vazio.
- O GATE, o eco, o "onde salvar" e as regras passam a valer por modelo. Depois que o tronco existe num repo, toda entrega vai por ele.

## 1.22.1 — 2026-10-07

**"Copiar sem editar" travava a integração.** A UI ia ao dev com a instrução de copiar sem editar. No ITSM, o dev aplicou a semana-40 e o Novo ticket não abria, porque a rota não passava o evento para a tela: ligar a tela é trabalho dele, e a regra o impedia.

- **`px-handoff` e `px-proto`:** a UI vai com a instrução de **copiar e editar só a integração**. O dev pode mudar a integração (eventos, tipos, mapeamento de dados, imports, carregamento e erro vindos do back) e corrigir estado ou comportamento que **já existe** e não funciona como a spec, avisando o PX. Criar o que não existe ou mudar o que o usuário vê (layout, componentes, comportamento, campos, textos, tokens) passa pelo PX.
- A regra fica escrita no `COMECE-AQUI.md` do pacote.
- Como o dev edita, a entrega seguinte se aplica pelo diff entre as tags com `git apply --3way`, nunca sobrescrevendo a pasta. O "Como atualizar" do CHANGELOG passa a dizer isso.
- Cabeçalho de arquivo da UI que ainda diz "copie sem editar" está velho: reescrever ao tocar.

## 1.22.0 — 2026-10-07

**Cada entrega era uma ilha.** A `px-handoff` mandava cada entrega numa branch órfã nova, com a versão no nome da pasta (`handoff-ux/semana-39/`). Sem histórico em comum nem caminho estável, o diff entre duas entregas mostrava o pacote inteiro como novo: na semana-39 do ITSM, 239 arquivos para 18 mudanças reais. O dev relia tudo para descobrir o que aplicar. O modelo abaixo foi pedido pelo dev do ITSM e está em uso lá desde 2026-09-29.

- **Tronco `ux/ui`**, separado do produto, com só `handoff-ux/`, `preview/` e `CHANGELOG.md`. Nasce uma única vez, na primeira entrega.
- **Uma branch por entrega, `ux/entrega-<label>`**, tirada do merge mais recente do tronco, nunca de outra branch de entrega. Volta por MR, com o `git diff --stat origin/ux/ui...HEAD` na descrição. Depois do merge, tag anotada com o rótulo.
- **Pasta estável `handoff-ux/`**, sem a versão no nome, atualizada no lugar. Ganha `COMECE-AQUI.md` (fixo) e `entregas/<label>.md` (a nota de cada entrega). O preview passa a ter nome fixo: `preview/proto.html`.
- **Commits por assunto**, com as remoções num commit próprio, com o motivo.
- **`CHANGELOG.md` acumulativo** na raiz: Novo, Alterado (antes e depois), Removido, Quebra de contrato, Componentes do DS e Como atualizar.
- **Histórias e specs versionadas no lugar:** `Versão: vN · <label> · Status` no topo e "Histórico de versões" no fim.
- **Antes do push**, a entrega é aplicada num clone limpo da branch do produto, e o `tsc -b` não pode ganhar erro. O GATE ganha quatro itens do tronco.
- O BLOCO 2 passa a nomear a branch, a nota, a seção do CHANGELOG e a tag, nunca a pasta. Templates, a tabela da `px-sync` e o `px-protocol.md` deixam de falar em branch órfã.

## 1.21.0 — 2026-10-06

**Ajuste pequeno entrava pela entrevista inteira.** A `px-request` apontava a `px-change` para ajuste localizado, mas não fazia a triagem: quem abria a `px-request` para trocar um label passava pelos 12 blocos. E quando um ajuste da `px-change` crescia, a `px-request` recomeçava do zero.

- **`px-request` — Passo 0, triagem.** Antes do Bloco 1, o pedido é classificado em ajuste em tela que já existe (vai para a `px-change`, sem conduzir os blocos), tela ou componente novo (segue a entrevista), várias telas ou fluxo (`px-epic`) ou tela refeita inteira (`px-audit`). Critério de dúvida: se a tela, a rota e o propósito continuam os mesmos, é ajuste. A description passa a dizer que ela é a porta única de mudança de UI.
- **`px-request` herda da `px-change`.** Quando o ajuste cresce, os blocos da `px-change` viram B1 (propósito e escopo), B7 (estados, parcial), B6 (ancoragem no DS) e B8 (copy), e a entrevista segue do B2.
- **`px-change`** passa a levar o que já foi respondido ao encaminhar para a `px-request`.

**O protótipo era aprovado sem ninguém usar a tela.** O Passo 7 da `px-proto` só conferia console, switcher e tokens. O `agile-proto` do time de dev já cobria a interação; trazido para cá.

- **`px-proto` — Passo 7a, validação de interação**, estado por estado e com o pane do navegador visível: cada ação clicada, inputs, teclado (Tab, foco, Enter, Espaço, Escape), clique fora, overlays sem recorte, viewport estreito e largo com um dono de scroll, conteúdo longo, alturas padrão dos controles, console e copy contra comportamento. O Passo 9 só aprova com o 7a marcado.

## 1.20.0 — 2026-09-21

**A entrega chegava ao dev como HTML vanilla, e a cadeia autorizava isso.** Em call com o time de dev do SmartCity (Robson Bezerra, Dener Almeida), o arquiteto mostrou o que recebia: `secretarias_cidadao.html` com 3.407 linhas, zero classe Tailwind, zero componente; CIT Contracts, 34.126 linhas. O `handoff.md` da semana-37 declarava "stack diferente → referência visual". Verificado na `main` do `smart-gov-next` no mesmo dia: React 19, Tailwind v4, `radix-ui`, 57 componentes shadcn em `packages/shared`, `button.tsx` idêntico ao nosso fora o alias. **A stack era a mesma.** A LLM do dev reinterpretava o HTML inteiro e cada dev saía com um resultado.

Três portas laterais, todas fechadas nesta versão:

- **`docs/px-protocol.md`** dizia que a `px-proto` "gera um HTML standalone, React via CDN + Babel, não toca no boilerplate", o contrário da própria skill. Reescrito: proto nasce no boilerplate em duas pastas; HTML é preview. Regra não negociável nova; `Alvo de build` do `PX-PROGRESS` deixa de oferecer "Protótipo HTML" e ganha `Stack do dev (verificada)`.
- **`px-handoff`** perguntava "é a mesma stack?" e aceitava a resposta. Agora **inspeciona o repo do dev** (`package.json`, `components/ui`, alias, CSS de tokens), cola a evidência no `handoff.md` (seção 2a nova no template) e só admite referência visual com a frase literal `Stack do dev verificada: sem shadcn`. Ganha o passo de **reescrever o alias de import pro do dev** (ex.: `@/` → `@smart-gov/shared/`) e um **portão de forma** executável que reprova pacote sem `.tsx` e sem prova de ausência de shadcn.
- **`px-proto`** ganha o item 0 do Passo 9: tela que existe só como `.html`, ou só dentro de `src/proto/`, não é aprovável. O eco de aprovação passa a apontar `src/<produto>/tela-<slug>.tsx` como o fonte que atravessa.

- **"Andaime" virou "demo"** em toda a cadeia (px-proto, px-handoff, template, protocolo, mensagens do `check-camadas.mjs`). A pasta continua `proto/`. Motivo: o dev descarta o que soa como obra provisória e precisa rodar a demo no primeiro minuto; "demo" diz o que é e que não vai pra produção. Histórico deste CHANGELOG mantido com o termo antigo.

- **Preview viaja junto, em pasta irmã, com instrução oposta.** A regra "build não entra no pacote, vai publicado" virou: `preview/<label>-proto.html` + `preview/README.md` na raiz da branch, fora de `handoff-ux/`, gerado por `build:standalone` (zero token, um arquivo para N telas via hash). O README diz que é referência visual e navegável e que não é código para copiar. Sem isso o dev não tem com o que comparar; dentro do pacote, ele trata o HTML como entrega. Template e manifesto atualizados.

### O canal também entregava errado, e a `px-preview` autorizava

Três dias depois, com o teste de paridade ainda em campo, o mesmo defeito apareceu em outro projeto e por outro caminho. Uma UX sem acesso ao GitLab mandou o protótipo do Agility e dez histórias **por chat**, e pediu ao dev que subisse por ela. O que viajou foi `agility 11.html`: **4,7 MB**, o build compilado do protótipo React, com 9.859 chamadas `jsx` e o Tailwind já virado regra de CSS. O fonte completo, um monorepo React 19 com 21 componentes próprios e 100 telas, estava pronto e parado no repo do PX.

É pior que o HTML vanilla do SmartCity: aquele tinha 180 KB e era legível; este é da ordem de um milhão de tokens e não cabe na janela de contexto de nenhum modelo. A IA do dev lê pedaços e infere o resto.

**E a UX não errou.** A cadeia não previa o caso dela, e a `px-preview` dizia, com todas as letras, que o HTML standalone serve para "envio por e-mail/Drive/Teams". Dizia como empacotar e nunca dizia para quem **não** podia ir.

- **`px-preview` ganha portão de destinatário (Passo 0.1), antes de gerar arquivo.** Se a resposta for dev ou engenharia, a skill **para** e encaminha para a `px-handoff`. É o único gate que pega este caso, porque quem manda por chat não está rodando a `px-handoff`: gate em skill que não roda não pega nada. A `description` da skill passa a declarar a proibição, para o roteamento não trazer o pedido errado para cá.
- **O arquivo passa a declarar o público no nome:** `<Projeto>-Preview-PO-<AAAA-MM-DD>.html`. Arquivo solto viaja mais longe que a conversa em que nasceu; o nome é a única coisa que vai junto. `agility 11.html` não diz nada e ainda esconde que existiram dez antes.
- **`px-handoff` ganha o terceiro caso: "repo existe, mas o PX não tem acesso".** A skill só conhecia "tem repo" e "não tem repo". Falta de acesso passa a ser **impedimento com dono e data**, nunca canal alternativo: o pacote é montado igual, e se não puder esperar, vai inteiro e compactado com o `procedencia.md`, jamais um arquivo solto.
- **`px-setup` ganha o Passo 2c: verificar o acesso ao repo do dev no começo do projeto**, com `git ls-remote`, junto do clone do boilerplate e do token do registry. Descobrir isso no dia da entrega transforma um ticket em improviso.
- **O protocolo passa a dizer que cada artefato declara o público**, e que engenharia só recebe da `px-handoff`.

### Correção de origem

A regra do protocolo tinha sido escrita em `docs/px-protocol.md`, que é a **cópia instalada**. O `npx` distribui `assets/px-protocol.md`, e lá a contradição continuava de pé: a correção não teria chegado a ninguém. Movida para a fonte.

Validação: o teste controlado de paridade com o time do SmartCity segue em campo (uma tela no `apps/public`, branch `ux/teste-paridade`, sem ajuste manual, screenshot lado a lado). Esta versão sai antes do resultado porque o defeito está acontecendo em produção em outros projetos, e o custo de esperar passou a ser maior que o de publicar. A simulação do lado do dev, feita no repo real, passou em `tsc`, `eslint` e `build` sem editar um arquivo da UI, com estilos computados idênticos.

## 1.19.0 — 2026-09-16

**A conferência de paridade verificava se o legado EXIBE, e nunca se ele PRODUZ.** Num redesign de ITSM, a tela de aprovação mostra um placar com quatro resultados: aprovaram, reprovaram, **abstiveram-se** e ainda não votaram. O líder pediu garantia de que o bloco estava contemplado no legado. A conferência foi feita **na fonte**, item a item, contra a diretiva que desenha o bloco, e deu tudo certo. E estava errada: `ABSTAINED` existe no enum do domínio (id 4) e é contado no placar, mas **nenhum caminho do cliente o produz** — o controller do ticket declara só `APPROVAL_ACTION` e `REJECT_ACTION`, existem `approveRequest()` e `rejectRequest()` e **nenhum `abstainRequest`**. A abstenção era proposta nossa, sem estar declarada como tal. Passou pela auditoria, pela `px-request` e por uma revisão explícita; só foi pega pelo líder na terceira leitura.

O diagnóstico é de método. A conferência leu a diretiva de **exibição**, verificou que tudo o que o protótipo mostra o legado também mostra, passou no teste de *"o legado exibe isso?"* e **nunca fez a segunda pergunta**.

> Um dado **exibido** prova que ele pode chegar do servidor. **Não prova** que a interface sabe **gerá-lo**.

**Segunda falha, independente:** a resposta **já estava escrita** na nossa própria pendência `PR-31` ("`ABSTAINED` existe no enum e nos contadores, e não há caminho no cliente que a produza"). A conferência foi à fonte e não leu as perguntas em aberto sobre aquela região antes de concluir.

**O mecanismo de declaração já existia e funciona.** O Bloco 11b do `px-request` já mandava marcar "divergência que acrescenta capacidade" como tal. O problema nunca foi o lugar de declarar: é que o 11b é uma lista preenchida a partir do que quem escreve **já acredita**, e quem acredita que a abstenção é nativa nunca a escreve ali. Nada no processo **descobria** que ela não é. Por isso **nenhum bloco novo foi criado** — o que entrou foi a verificação que **produz a entrada** do 11b.

### A segunda pergunta, e o veredito de capacidade

- **`px-audit`** ganha a doutrina e os hooks nos blocos. Por item inventariado que seja **ação** ou **estado** (B2 e B5), além de *"o legado exibe?"* vem *"o legado **PRODUZ**? por qual caminho?"*, com **três vereditos e só três**: **`PARIDADE`** (produz, com a evidência citada), **`PROPOSTA`** (exibe, ou o domínio conhece, mas nenhum caminho do cliente produz) e **`NÃO VERIFICADO`** (fonte indisponível). Exibição pura recebe `N/A — leitura`.
- **Evidência nomeada, não impressão.** Para uma ação, o caminho é a função/handler que a dispara, com **arquivo e linha**; para um estado, é a superfície que o **grava**. "Vi na tela" não é evidência de capacidade.
- **Fonte de exibição nunca responde à segunda pergunta.** Template, diretiva, partial, JSP, componente e árvore de DOM dizem o que é desenhado; quem responde é o controller, o handler ou a constante de ação. E **enum não é capacidade**: valor no enum contado num placar prova que o domínio o conhece, não que a interface o cria.
- **`NÃO VERIFICADO` é resposta legítima**, e é o ponto inteiro da correção: vira Pergunta em aberto com dono, e **o item não pode ser citado como paridade** em nenhum artefato seguinte.
- **Não é varredura do legado inteiro.** A segunda pergunta se faz por item, no momento em que ele é inventariado, e só para ações e estados.

### Pendência aberta é insumo obrigatório do veredito

- `px-audit` e `px-request` (B11.1) passam a ter o passo explícito: **"existe `PR-*` aberta sobre este item? se sim, ela entra no veredito"** — no `decisoes-pendentes.md` da iniciativa ou nas *Perguntas em aberto* do `PX-PROGRESS.md`. Concluir sem ler é refazer trabalho já pago, com o risco extra de contradizê-lo.

### A trava de origem do Bloco 11b

- **`px-request` B11b** continua como estava, e ganha duas regras de preenchimento. Toda linha de "acrescenta capacidade" **cita a evidência da ausência no legado** (arquivo e linha da função que não existe, ou da lista de constantes que não a contém). E o inverso, que é o que falhou: **todo item que a spec trata como paridade de ação ou de estado cita o caminho que o produz no legado**. Não citou, não é paridade: é `PROPOSTA` ou `NÃO VERIFICADO`.
- **`px-change`** herda a mesma trava, como gate de B1 em redesign: ajuste que acrescenta ação ou estado responde às duas perguntas antes de ser tratado como paridade.

### Templates, porque senão a skill pede e o artefato não tem onde receber

- `px-audit/templates/audit.md`: nova sub-tabela **2.1 Capacidade — o legado PRODUZ?** (exibe · produz com evidência · veredito · `PR-*` consultada) e duas colunas novas no mapa de lacunas (B5).
- `px-request/templates/request.md`: B11.1 ganha a coluna `PR-*` consultada; B11b ganha as colunas **Acrescenta capacidade?** e **Evidência no legado (`arquivo:linha`)**, mais a tabela de **paridade de ação e de estado** com o caminho que a produz.
- Definition of Ready das três skills e dos dois templates atualizada.

**Rodado contra o caso real**, como manda a regra: "o legado exibe um contador de abstenções e `ABSTAINED` existe no enum; nenhuma função do cliente o produz" leva agora, obrigatoriamente, a **`PROPOSTA`** (ou `NÃO VERIFICADO` se a fonte do desenhador de fluxo não estiver acessível), **nunca a `PARIDADE`** — e exige a linha correspondente no Bloco 11b.

**Regra que fica:** exibir não é produzir. Enum não é capacidade. Paridade de ação ou de estado sem o caminho que a produz citado é proposta nossa esperando para ser descoberta na revisão do líder.

---

## 1.18.0 — 2026-09-10

**O fluxo ficava pronto e ninguém ensinava o usuário a atravessá-lo.** A cadeia fechava com histórias, BDD, flow e persona, e o onboarding do produto era escrito depois, à mão, por quem não tinha passado pela descoberta: passo por tela "porque toda tela merece", copy inventada, tour para "o perfil gestor" num produto de RBAC granular onde o perfil composto não existe até alguém criá-lo. Enquanto isso o design system ganhou o componente **Onboarding Guiado** (boilerplate 0.4.0, substitui o `tour`), com jornada entre telas, passo de ação, espera de alvo e pesquisa de satisfação. Faltava a skill que liga uma coisa à outra.

**Nova skill: `px-tour`.** Roda ao fechar cada **fluxo lógico**, depois da última `px-story` e do `ux-flows`, antes da `px-handoff`. Não é entrevista: **compila** os passos de artefatos que já existem e só pede confirmação.

- **Um flow, um tour acionável** (`ux-flows` é a unidade). Por cima, um **tour global** que encadeia os fluxos na ordem da jornada do público e segue direto, sem pausa. Cada passo é escrito **uma vez**, no arquivo da tela, e serve às duas jornadas; tela repetida entra no global uma vez.
- **Passo por evidência, não por tela.** Cada passo aponta para uma fricção de **Descoberta** registrada pelo `ux-persona` ou para a ação principal da jornada. De 3 a 7 por fluxo; fluxo com menos de 3 passos após o filtro fica sem gatilho próprio e só entra no global.
- **Permissão em runtime, nunca tour por perfil.** Cada passo carrega a chave da ação que ensina (`<recurso>.<ação>`, modelo agnóstico de permissões); os passos da tela são uma função de `can` e o total da jornada é somado depois do filtro. O perfil que combina operador com duas ações de gestor vê exatamente os passos das ações que tem.
- **Alvo só-com-dado, alvo condicional, interior de gaveta e tela de escrita** têm regra explícita, herdada da spec do componente: o tour de primeiro acesso roda sem dado; o que é condicional entra no passo do campo que decide; gaveta é passo de ação seguido de `aguardarAlvo`; formulário não pede clique que deixe alteração pendente.
- **Decisões do UX responsável** por projeto, estruturadas: âncoras no layout mobile ou passos vazios abaixo do breakpoint; disparo automático do tour de fluxo; pesquisa de satisfação. O gatilho do **global** fica no menu de ajuda do shell, divergência declarada do DS (a spec põe a bússola ao lado do título da seção; o global não tem seção).
- **Portão executável:** toda âncora `data-onb` referenciada nos passos existe no fonte, typecheck e lints de copy verdes, tour rodado no navegador, e `ux-persona` novato percorrendo o flow **com o tour ativo**. Fricção que persiste com o guia ligado é passo errado.
- **Fonte ausente degrada declarada**, nunca em silêncio: sem flow chama `ux-flows`; sem relatório de persona os passos vêm da ação principal marcados como Premissa; sem chave de permissão o passo vira pendência para o dev em `pre-requisitos.md`.
- Saída no alvo App React: `src/onboarding/` (passos por tela, registro de guias, hook que resolve a jornada em curso, bastão de continuação, gatilho global) e `e2e/tours/`. Sempre: `planning/<iniciativa>/tours/tours.md`, a spec legível. Modelo de código em `templates/onboarding-tela.md`.

**O que mudou a montante para alimentar a skill sem inventar:**

- `px-request` B3 passa a registrar a **rota** da tela; B5 pede a **chave de permissão por ação** e marca as **candidatas a âncora** (`data-onb` sugerido, `<id-da-historia>-<acao>`). Template e Definition of Ready acompanham.
- `px-proto` coloca `data-onb` no **invólucro visível** das candidatas, nunca no controle nativo. Sem âncora no proto, não há tour.
- `px-story` S6 ganha **RBAC (triggers)**: a chave de permissão da tela, apontando para o `rbac-*.md` quando existir. O modelo agnóstico de permissões já pedia isso; a skill não implementava.
- `ux-flows` oferece o `px-tour` ao salvar o flow quando as telas já têm história.
- `px-handoff` leva `tours/` no pacote (`tours.md` + `onboarding/` no caminho do fonte), com item na DoD, no GATE, no manifesto e no eco final. Ausência é declaração, como personas e flows.
- `px-protocol.md`: `px-tour` entra na cadeia entre `ux-flows` e `px-handoff`.
- `assets/design-system/ds-components_v4.md`: seção **Onboarding Guiado** propagada do boilerplate; **Tour Guiado** substituído por nota de descontinuação com a tabela de migração.

**Regra que fica:** onboarding é artefato da cadeia, derivado do que a descoberta já provou (fricção de persona, ação principal, permissão mapeada), e é filtrado por permissão em runtime. Tour escrito para um perfil, ou passo escrito porque a tela existe, é o mesmo defeito de sempre: verde sem ter verificado nada.

---

## 1.17.1 — 2026-09-02

**O instalador dizia "38 skills instaladas" e a pasta `.claude/skills/` ficava vazia.** Correção de defeito. Nenhuma regra nova.

Reproduzido no Windows 11 com Node v24.14.1, rodando `npx github:DiogoRother-it/px-skills` dentro de `C:\...\Verytecnologia\Relatórios`. O caminho tem um "ó", e isso bastou. O passo 1 copiava cada skill com `fs.cpSync(src, dest, { recursive: true })`. No Node 24 a versão recursiva do `cpSync` é nativa e, no Windows, lê o destino em UTF-8 como se fosse Latin-1: as 38 pastas foram gravadas em `...\Verytecnologia\RelatÃ³rios\.claude\skills\`, uma pasta irmã com nome corrompido. Sem exceção, sem aviso. Já o stamp `.px-skills-version`, o `settings.json` e o `CLAUDE.md`, gravados por `writeFileSync`, foram para o caminho certo. O terminal mostrou tudo verde e o repo ficou sem skill nenhuma.

É o mesmo tipo de defeito que a 1.11.1 e o `contexto-paridade-visual.md` (seção 6) já descrevem: **portão que fica verde sem ter verificado nada.** O contador somava iterações do laço, não arquivos no destino.

Um segundo defeito apareceu ao reinstalar: no passo 2b, `cpSync` do hook `check-versao.mjs` por cima do arquivo existente lançava exceção não tratada em `cpSyncOverrideFile` e abortava o instalador antes do protocolo e do `CLAUDE.md`.

**Correção:**
- `cpSync` saiu do instalador. A cópia de diretório é uma função própria (`copyDir`) com `readdirSync` + `mkdirSync` + `copyFileSync`, que percorre o mesmo caminho de `writeFileSync` e nunca apresentou o problema de encoding. Arquivos avulsos (docs, hook, protocolo) também vão por `copyFileSync`.
- **Verificação pós-cópia.** Cada skill só conta como instalada se `SKILL.md` existe no destino. Se alguma faltar, o instalador imprime quais, o caminho esperado, e sai com código 1 antes de gravar o stamp de versão. Não existe mais "N skills instaladas" sem o arquivo lá.
- Reinstalar não aborta: `copyFileSync` sobrescreve o hook por padrão.
- **Rodado contra o caso real**, como manda a regra: `node install.mjs` num diretório temporário com acento no nome, duas vezes seguidas. As 38 skills em `.claude/skills/<nome>/SKILL.md` no caminho correto, nenhuma pasta irmã corrompida, e a segunda execução termina com o resumo "já era a versão deste repo".

**Regra que fica:** contador de instalação conta o que existe no destino, não o que o laço tentou copiar. E `fs.cpSync` recursivo não entra em código que roda no Windows com caminho de usuário até o Node corrigir o encoding.

---

## 1.17.0 — 2026-08-31

**O dev recebia o critério de usabilidade sem saber quem o julgou.** Todo CA de usabilidade nasce de uma persona percorrendo a tela de verdade e travando em algum ponto (`ux-persona`, Fase 1). No pacote de handoff chegava só o resultado: "rótulo sem jargão técnico", "confirmação explícita antes de ação irreversível". A régua ficava do nosso lado. Na primeira refatoração que "simplifica a tela", o critério é o primeiro a cair — quem implementa não sabe o que ele protegia, e o CA vira preferência de quem escreveu a história.

E o `px-protocol.md` **já prometia isso**: a linha que descreve o fechamento diz que a `px-handoff` monta o pacote com "escopo entregue, Definition of Done, **flows/personas**, fronteiras de integração". A skill nunca implementou. O `handoff-manifest.md` não classificava persona nem como dev-facing nem como interna, a árvore do pacote não tinha onde colocar, e o GATE não verificava. Protocolo que promete e skill que não entrega é o mesmo que não prometer.

### `personas/` passa a ser pasta do pacote

Na raiz do handoff, ao lado do `regras-negocio.md` — persona atravessa fluxo, não pertence a nenhum:

```
personas/
├── personas.md          # índice: origem, público, fluxos, customização, fricção → CA
└── <persona-slug>.md    # a persona no estado em que foi usada
```

| Entra | Fica de fora |
|---|---|
| A persona **como foi usada**, com o ajuste de contexto do projeto já aplicado no arquivo | O relatório da rodada (`e2e/reports/*.md`) — diário e diagnóstico são material interno |
| O índice: origem (bundled ou custom), público real que ela representa, jornada percorrida, **o que foi customizado e por quê**, e cada fricção observada com o CA que nasceu dela | Nada além do relatório — o **flow** que a persona percorreu entra no pacote pela porta ao lado, ver a seção seguinte |

**A customização é parte do artefato, não nota de rodapé.** Persona bundled ajustada ao contexto viaja com o ajuste aplicado **e declarado**; usada sem ajuste, escreve-se "usada sem ajuste". Ajuste que não está em arquivo (só no prompt da Fase 1) não chega no handoff — a `ux-persona` agora manda salvar em `e2e/personas/<slug>.md`.

**Ausência é declaração, nunca silêncio.** Nenhum fluxo da leva passou por `ux-persona` → a linha dizendo isso, com motivo. Sem ela, o dev não distingue "não foi validado com persona" de "esqueceram de mandar" — a mesma lógica do "nenhuma", que precisa estar escrita, adotada na 1.16.0 para divergência do DS.

**O que passa a bloquear a saída:** `personas/` presente com índice preenchido (ou a ausência declarada com motivo), e **zero** relatório de walkthrough no pacote. Na sanitização, o `origem:` do frontmatter de persona custom aponta pra `publico-alvo.md`, que não viaja — vira ref morta como qualquer outra, e é reescrito pro público por extenso.

### Persona `skeptical` ganha o eixo de privacidade

O cético cobria **consequência e reversibilidade** ("isso apaga ou desativa?", "salvou mesmo?") e era cego pra **dado pessoal**: campo que pede mais do que a tarefa exige, obrigatoriedade sem justificativa, e quem enxerga o que foi preenchido. É metade do que o mesmo público real questiona, e nenhuma das outras cinco personas cobria a outra metade.

Agora ele repara em pedido de dado desproporcional ao serviço, procura na própria tela quem vê o que ele digitou, e — o comportamento que gera achado — **tenta seguir sem preencher o campo que considera invasivo**, abandonando em vez de entregar o dado quando nada explica o porquê. A rubrica das 7 dimensões não muda: o achado continua caindo em Clareza ou Fricção.

A estrutura do arquivo permanece a mesma (Quem é · Como percebe a tela · Se travar · Vocabulário da narração). **Persona bundled não carrega lente de julgamento**: os critérios só entram na Fase 2, com a rubrica, e escrevê-los dentro da persona contaminaria a Fase 1, que é cega por construção.

### `flows/` entra junto — a régua e a travessia são um par

Persona diz **com que régua** a tela foi julgada; o flow diz **que jornada** foi percorrida. Entregar um sem o outro deixa a revalidação pela metade, e o flow tem um consumidor que a persona não tem: **é ele que o Playwright do dev automatiza**. O BDD das histórias cobre um comportamento por tela; o flow cobre a travessia entre elas, que é exatamente onde o defeito de fluxo aparece e onde o dev, hoje, tinha que reconstituir a jornada a partir de N arquivos de BDD.

Duas regras que valem no momento de copiar:

- **Ponteiros reescritos.** "Telas envolvidas" e o `origem:` do frontmatter do flow apontam pra `planning/<projeto>/stories/<slug>.md`; dentro do pacote viram `../<fluxo>/stories/<historia>.md`. `grep` por `planning/` dentro de `flows/` = zero.
- **Passo de tela não entregue se marca, não se apaga.** Jornada que atravessa tela fora desta leva mantém o passo com a marca. Cortar faz a jornada mentir; deixar sem marca faz o dev procurar tela que não existe.

Na `ux-flows`, isso reclassifica duas regras que já existiam: passo em rota interna e passo sem ponto de verificação observável deixam de ser higiene nossa e viram **contrato de entrega** — o dev não automatiza o que não se clica, nem verifica o que não se observa.

### `px-story` — o critério de usabilidade passa a dizer de onde veio

A tabela da rubrica tinha `Dimensão | Critério | OK?`. Ganhou a coluna **Origem**: a persona que travou naquele ponto num walkthrough, ou `rubrica` quando o critério veio da régua sem rodada. É o elo que faltava — sem ele, montar o `personas/` do pacote vira arqueologia de memória três sprints depois, e a rastreabilidade passa a listar as personas que percorreram a tela, com o arquivo de cada uma. **Persona que só existiu no prompt de uma Fase 1 não chega no dev.**

Origem em branco **não** reprova a Definition of Ready: a coluna é rastreabilidade, não mais uma trava. Ela chega ao handoff como buraco visível, que é exatamente o comportamento desejado.

Arquivos: `skills/px-handoff/SKILL.md`, `skills/px-handoff/templates/personas.md` (novo), `skills/px-handoff/templates/handoff-manifest.md`, `skills/px-handoff/templates/px-handoff.md`, `skills/px-story/SKILL.md`, `skills/px-story/templates/px-story.md`, `skills/ux-flows/SKILL.md`, `skills/ux-persona/SKILL.md`, `skills/ux-persona/templates/persona-skeptical.md`, `install.mjs`, `package.json`.

---

## 1.16.0 — 2026-08-28

**Seis divergências do design system atravessaram a cadeia inteira sem nada apitar.** Num redesign de produto legado, o líder revisou a tela pronta e achou: um accordion reimplementado à mão existindo componente canônico, paginação com default e escala errados e sem elipse, rodapé de tabela com a anatomia do variant errado, chevron duplo num multiselect, tooltip de seção em vez de por campo, e hierarquia de botões invertida num drawer. Todas **dentro** do catálogo. Todas passaram pelo `px-request`, pelo `px-proto` e por duas rodadas de `ux-persona`.

### O diagnóstico, e ele é de mecanismo, não de atenção

**As skills protegiam contra o que NÃO existe no catálogo, e não contra o que existe e é usado de forma divergente.** No mesmo projeto, o gate ⚠️ de "componente fora do catálogo" funcionou duas vezes: Kanban e menu de contexto foram detectados, declarados e aprovados. O que está dentro do catálogo não tinha verificação nenhuma.

Quatro causas, todas verificáveis no código das skills anteriores:

| # | Causa | O que ela produzia |
|---|---|---|
| 1 | O Passo 4 do `px-proto` trazia uma **lista fechada de famílias** (Table, Card, Select, Date Picker, Upload, Overlay) | Accordion e Pagination não estavam nela, então o passo se cumpria **vazio**. A spec da paginação existe desde sempre e nunca tinha sido lida |
| 2 | **Ambiguidade era auto-declarada** no Passo 1 | "Grupo colapsável" virou `collapsible`, que existe, e a regra "componente existente se usa" ficou cumprida no papel. Havia **dois** candidatos e nada obrigava a listar os dois |
| 3 | O `src/showcase/` era tratado como **verdade** | E é onde estavam os defeitos: duas paginações que divergem da spec e uma da outra |
| 4 | A cobertura da auditoria **não era verificada item a item** | O Bloco 11 era lista livre, então item não citado não virava decisão, virava ausência silenciosa. Foi assim que 3 ações de linha, 1 coluna e 2 status do legado sumiram do redesign |

**E a régua existia, no código.** O `accordion.tsx` é comentado decisão por decisão. O `PaginationEllipsis` estava exportado e **sem nenhum consumidor**. O `MultiSelect` já tinha busca embutida que ninguém sabia que existia. Nada disso era alcançável pela documentação: **17 dos 53 componentes não têm entrada própria** no `ds-components_v4.md` (23 pela contagem estrita), e a cegueira cobria exatamente onde se errou.

### `px-proto` Passo 1 — o inventário lê o COMPONENTE, não a doc

A tabela era `Widget da spec | Componente | Instalar?`. Agora cada linha carrega o que o **arquivo** informa: **as props que ele já oferece**, **as decisões que os comentários dele já tomaram**, e **o que a doc acrescenta se houver entrada**. Linha com qualquer dessas colunas vazia reprova o inventário, e "não li o arquivo" não é preenchimento.

Teria pego o accordion, a elipse, o chevron e a busca difusa.

### `px-proto` Passo 1a — ambiguidade deixa de ser auto-declarada

Antes de escolher, uma **varredura por nome e por palavra-chave de comportamento** lista **todos** os candidatos do diretório de componentes. **Dois ou mais → Passo 2 obrigatório**, com a escolha e o motivo registrados.

O gate agora dispara por **contagem**, não por percepção: quem escolhe em silêncio não sabe que escolheu. A skill traz os pares que já produziram defeito (`accordion` × `collapsible`, `multi-select` × `combobox`, `sheet` × `responsive-dialog`, `dialog` × `alert-dialog`, `toggle-group` × `button-group`).

### Bloco de divergência do DS — `px-request` 11c e `px-proto` 4b

**É a mudança de maior rendimento e a mais barata**, porque o mecanismo já existia e funcionava: o Bloco 11b declara divergências do **legado**, e no mesmo projeto cinco foram declaradas e nenhuma virou defeito. Faltava apontá-lo também para o design system.

Agora **toda divergência do DS é declarada com motivo, ou é defeito**: default trocado, escala trocada, parte omitida, anatomia do variant errado, composição à mão onde existe componente pronto, ícone fora da convenção, tooltip de seção em vez de por campo, hierarquia de ação invertida. Os dois blocos (11b legado, 11c design system) viraram estrutura formal da skill e do template, e a Definition of Ready cobra os dois — **inclusive "nenhuma", que precisa estar escrita**, porque em branco é indistinguível de "ninguém olhou".

### `px-proto` Passo 4 — hierarquia de fontes explícita, e critério no lugar da lista

| A pergunta é sobre | A fonte é |
|---|---|
| **Anatomia** | o `.tsx` em `src/components/ui/` |
| **Comportamento e regra** | `ds-components_v4.md` |
| **Valor de cor** | `src/index.css` |
| **Exemplo** | `src/showcase/` — **auditável, nunca verdade** |

Ao copiar do showcase, conferir contra a spec; divergiu, **a spec ganha** e o showcase vira débito externo.

A lista fechada de famílias virou **critério**: um componente tem variação a decidir quando o `.tsx` expõe prop de forma, quando a varredura devolveu mais de um candidato, quando a doc tem árvore "Qual usar?", ou quando ele aceita composição com outro. Nenhuma sendo verdade, escreve-se **"sem variação a decidir"** — o passo se cumpre com uma frase, nunca com silêncio.

A mesma hierarquia entrou no `px-protocol.md`, que listava cinco fontes e **não incluía o `.tsx`**, embora ele seja a mais completa e a mais atual.

### `px-audit` + `px-request` — portão de cobertura da auditoria

A auditoria passa a **numerar todo item** (`A-B2-NN` telas, `A-B4-NN` achados, `A-B5-NN` componentes do mapa de lacunas, `A-B6-NN` backlog), com **contagem literal** no enunciado e **composto decomposto em sub-elementos**. O `px-request` da tela dá **veredito explícito a cada ID** no Bloco 11.1: em escopo, ou fora de escopo com motivo **e destino**. Item sem veredito reprova a Definition of Ready.

Lista livre não serve: as três ações perdidas vieram de o request escrever "as 13 do menu Mais Opções" onde a auditoria documentava **16 em dois níveis**.

### O que teria pego cada um dos seis achados

| Achado | Portão que o pega |
|---|---|
| Accordion reimplementado à mão | Varredura de candidatos (1a) lista `accordion` **e** `collapsible` |
| Paginação sem elipse, default e escala errados | Inventário lê o `.tsx` (1b) + hierarquia de fontes (4) + Bloco 11c |
| Rodapé com a anatomia do variant errado | Hierarquia de fontes (4) + `TablePagination` no boilerplate |
| Chevron duplo no multiselect | Inventário lê o `.tsx` (1b) + Bloco 11c |
| Tooltip de seção em vez de por campo | Bloco 11c (padrão de ajuda trocado) |
| Hierarquia de botões invertida no drawer | Bloco 11c (hierarquia de ação invertida) |

### No boilerplate, na mesma leva

Regra de componente nasce no boilerplate e a skill absorve, nunca o contrário. Subiram para o `centralit-boilerplate`:

- **`TablePagination`** em `pagination.tsx`: contagem, seletor de itens por página, elipse e a anatomia certa por variant da tabela (`spaced` → card compacto `w-fit`, borda interna fora para não virar moldura dupla; `divided` → faixa `border-t`). O `showcase/Dados.tsx` passou a usá-lo nas duas paginações. **Aí não sobra o que divergir.**
- **`ds-components_v4.md`**: a spec da paginação mandava "Mostrando X–Y de Z" com **en dash**, e as regras do mesmo documento proíbem travessão em texto de interface — seguir a spec ao pé da letra violava o DS. Corrigido para "Mostrando 1 a 10 de 124 resultados". E o documento passou a declarar: **sem entrada, o componente é a spec**, com a lista dos 17.
- **`multi-select.tsx`**: prop **`filter`** (o `cmdk` filtra por correspondência difusa — medido, buscar "teste" devolvia `Teste AAA` **e** `Aguardando Documentação Complementar do Solicitante`), **chevron simples** e `aria-label` no tipo. **`combobox.tsx`** herdava o mesmo chevron duplo e foi junto.
- **Três débitos antigos**: `button.tsx` (o anel de foco não era pintado), `badge.tsx` (as quatro variantes semânticas reprovavam em WCAG AA, entre 1.91 e 3.10, corrigidas com quatro tokens de tinta) e `sheet.tsx` (nome acessível "Close" em produto pt-BR, e alvo de fechar de 16×16 contra os 24×24 da WCAG 2.5.8).

Arquivos: `skills/px-proto/SKILL.md`, `skills/px-request/SKILL.md`, `skills/px-request/templates/request.md`, `skills/px-audit/SKILL.md`, `skills/px-audit/templates/audit.md`, `docs/px-protocol.md`, `assets/px-protocol.md`, `assets/design-system/ds-components_v4.md`, `install.mjs`, `package.json`.

---

## 1.15.0 — 2026-08-27

A 1.14.0 fez a cadeia **recusar** base fora do padrão. Mas quem está com skills velhas não tem esse portão — e não tem como saber que ele existe. Esta versão fecha o degrau anterior: o repo passa a **avisar sozinho**, sem ninguém precisar lembrar de rodar o instalador.

### Hook `SessionStart`

O instalador planta `.claude/hooks/check-versao.mjs` e declara o hook em `.claude/settings.json`. Ao abrir o Claude Code no repo, três checagens rodam:

| Checagem | Como | Custo |
|---|---|---|
| Skills atrás da versão atual | `raw.githubusercontent.com` — o `px-skills` é **público**, não precisa de token | rede, cache de 6h |
| Sandbox sem `boilerplate-upstream` | `git remote` | local |
| `CENTRALIT_TOKEN` ausente | variável de ambiente | local |

As duas últimas só rodam se o repo for um sandbox do PX — detectado pelo bloco `registries.@centralit` no `components.json`. Num repo qualquer o hook fica quieto.

A saída alimenta os dois lados: `systemMessage` para a pessoa ver, e `additionalContext` para o assistente saber que precisa oferecer a atualização antes de rodar qualquer skill da cadeia.

### As quatro regras do arquivo

Escritas no topo dele porque cada uma corrige uma forma conhecida de o hook virar problema:

- **Silêncio quando está tudo certo.** Aviso que aparece toda sessão vira ruído, e as pessoas aprendem a ignorar — que é exatamente a falha que ele existe para evitar.
- **Nunca quebra a sessão.** Tudo dentro de `try/catch`; offline, VPN ou GitHub fora do ar terminam em silêncio.
- **Nunca chama `process.exit()`.** Com o `fetch` ainda em voo isso derruba o libuv no Windows (assertion em `async.c`) — aconteceu no teste, e o script passou a terminar sozinho.
- **Nunca faz `git fetch`.** Rede no `SessionStart` trava a abertura e pode pedir credencial de repo privado. A medição de idade da base continua sendo do `px-proto` Passo 3A, que roda quando ela importa.

### O `settings.json` do time não é sobrescrito

O instalador lê, mescla e grava — preservando `permissions` e qualquer `SessionStart` que já exista, e sem duplicar o hook quando roda de novo. Se o arquivo estiver **malformado**, ele **não grava**: avisa e segue. Um `settings.json` quebrado desliga todas as configurações daquele arquivo, e clobberar apagaria trabalho do time.

### Escopo, decidido explicitamente

Notificação **só local**, e audiência **só UX/PX** — quem roda as skills e pode agir. Sem webhook, sem canal, sem secret, sem GitHub Action.

Os devs não entram aqui de propósito: eles não rodam skills, e a informação que lhes serve (sobre qual base o pacote foi construído) já viaja no `procedencia.md` desde a 1.14.0.

### Limite conhecido

O hook só existe onde o instalador rodou. Quem nunca mais rodar `npx github:DiogoRother-it/px-skills` não o recebe — a primeira instalação a partir daqui é que o planta, e dali em diante ele se mantém. Não há como alcançar retroativamente um repo que ninguém toca.

**Achado não resolvido:** o `.claude/skills/` do **boilerplate** tem as 38 skills e **nenhum** `.px-skills-version`. Foram copiadas à mão, então o boilerplate distribui skills velhas sem stamp para todo mundo que clona. O hook não corrige isso: sem stamp, a checagem de versão nem roda. Precisa de uma passada no boilerplate.

Arquivos: `assets/hooks/check-versao.mjs` (novo), `install.mjs`, `package.json`.

---

## 1.14.0 — 2026-08-27

**Um UX ficou dois meses sem acesso ao boilerplate e a cadeia não sinalizou.** Ele seguiu especificando, prototipando e entregando handoff normalmente. As entregas chegaram ao dev com regra de negócio correta, visual divergente e um documento de anatomia que afirmava a procedência errada de cada valor. Nenhum passo falhou, nenhum aviso apareceu, e os problemas no dev pareciam aleatórios porque a causa não estava no pacote — estava na base sobre a qual o pacote foi construído.

Esta versão não acrescenta capacidade. Ela fecha os quatro pontos onde a cadeia **falhava em aberto**.

### A causa: duas linhas de suprimento, uma delas invisível

A biblioteca de componentes não vem do clone. Vem de um **registry shadcn privado** (`@centralit`, 52 itens), declarado no `components.json` e autenticado por `Authorization: Bearer ${CENTRALIT_TOKEN}`. Clone e registry são acessos **distintos** — dá pra ter um e não ter o outro.

O `CENTRALIT_TOKEN` **não era mencionado em nenhuma skill**. E o `px-setup` afirmava o oposto: *"Sem token no fluxo de sandbox. O acesso ao repo privado é o login normal do GitHub."* Verdadeiro para o `git clone`, falso para o registry. As duas coisas estavam conflacionadas.

### O gatilho: uma linha sem prefixo

O `px-proto` mandava `npx shadcn add <componente>`. Sem `@centralit/`, isso resolve no shadcn **público** — e **funciona**. Retorna 200, escreve o arquivo, entrega o default `new-york`. Sem token, todo componente que faltava entrava por esse caminho.

- Agora é `npx shadcn@latest add @centralit/<componente>`, com o prefixo **obrigatório**.
- ⛔ **A forma sem prefixo é proibida.** Falha do `add` do registry (401/404) é **acesso**, não componente faltando: bloqueia e volta pro `px-setup`.
- Componente ausente no registry é decisão de design system, não de proto — vira Pergunta em aberto com dono. Não se inventa primitiva.

### O que apagava o rastro: `rm -rf .git`

O `px-setup` cortava o git do sandbox pra não empurrar rascunho no boilerplate do time. A intenção era certa; o efeito colateral foi deixar o sandbox **inauditável** — sem commit de origem, sem `git fetch`, sem idade. Um sandbox que envelhece meses divergia sem sinal nenhum.

Agora: `git remote rename origin boilerplate-upstream` + `git remote set-url --push boilerplate-upstream no-push`. Protege o boilerplate (a intenção original) **e** mantém a procedência medível. O push do `px-handoff` continua por branch órfã, como já era.

### Os portões que não pegaram

O `px-proto` Passo 3 conferia três coisas: servidor rodando, tokens no `index.css`, componentes em `src/components/ui/`. **Todas as três são verdadeiras** num projeto Vite qualquer com componentes vanilla. Existência não é procedência.

Passo 3 virou **Portão de procedência e ambiente**, e falha fechado:
- **Base auditável?** `boilerplate-upstream` presente e apontando pro repo certo.
- **Idade da base?** `> 30 dias` ou `> 20 commits` atrás → ⚠️ avisa com o número exato. Não bloqueia; base velha só precisa ser **dita** — é o que separa "decidimos assim" de "ninguém sabia".
- **Registry alcançável?** Token + bloco `registries` → ⛔ bloqueia.
- **Catálogo do DS presente?** `ds-components_v4.md` é consultado no Passo 4. Ausente, o proto improvisava de memória.

O `px-handoff` tinha **mais de 40 itens de portão e nenhum verificava origem.** Todos conferem coerência *interna*: refs mortas, IDs de RN, lint de copy, nomes de arquivo. Um pacote construído inteiramente fora do padrão passa em todos.

### O documento que mentia

O achado mais grave. A `anatomia-visual.md` tem a coluna **"Origem: Boilerplate (default já correto — não customizar) × Override do projeto"**. Essa classificação exige comparar com o componente real do registry. Sem ele, preenchida por dedução, a coluna **não fica vazia — fica afirmativamente errada**, instruindo o dev a preservar exatamente o que ele precisa substituir.

- Sem o Passo 3A verde, cada linha vai como `Origem: NÃO APURADA` com pendência e dono. **É pior errar aqui do que deixar em branco.**
- Linha `NÃO APURADA` no fechamento bloqueia a aprovação do proto e a saída do handoff.

### `procedencia.md` — obrigatório em todo pacote

Sete campos, todos com valor real (nunca "atual" ou "última"): commit da base, data, distância do `main`, registry alcançado, componentes fora do registry, versão das skills, origem dos tokens. O `px-proto` apura no Passo 3A; o `px-handoff` transcreve e valida.

Procedência indeterminável **não impede a entrega** — obriga a declarar `Procedência: NÃO AUDITÁVEL` em destaque no `handoff.md`, com dono. Um pacote sem procedência que não se declara é indistinguível de um pacote conforme; era exatamente esse o estado anterior.

### Sem regressão

Decisão explícita do líder: **os handoffs já entregues não serão reauditados.** O ajuste vale a partir daqui. Sandbox montado antes desta versão não tem `boilerplate-upstream` — o Passo 3A detecta, avisa que a base não é auditável e oferece remontar pelo `px-setup`.

Arquivos: `px-setup/SKILL.md`, `px-proto/SKILL.md`, `px-handoff/SKILL.md`, `px-handoff/templates/handoff-manifest.md`, `install.mjs`, `package.json`.

---

## 1.13.0 — 2026-08-26

**Diagnóstico num projeto real (5 histórias entregues) mostrou que a 1.12.0 consertou o eixo errado.** A 1.12.0 proibiu fluxo e público como unidade de recorte. As duas regras **foram cumpridas** naquele projeto — e as histórias estavam grandes de qualquer forma. O que faltava era teto: uma tela de **uma rota só**, com 6 abas e um modal de 3 abas, passa em todos os testes de recorte e chega ao dev com **18 critérios de aceite**.

### O teto contável (`px-story` S2)

Acima de **13 CA** ou **13 cenários BDD** a história não fecha sem proposta explícita de quebra por aba, bloco ou overlay. O líder pode recusar, mas o motivo fica escrito na história (`Escopo mantido acima do teto:`) e a Definition of Ready cobra.

O teste de rota da 1.12.0 pega escopo **largo**; o teto pega escopo **fundo**. São falhas diferentes, e uma não cobre a outra.

**O 13 é calibrado, não estético.** O corte foi rodado contra as 5 histórias reais: precisa reprovar as de 14, 15, 18 e 20 critérios e **passar** a de 13, que tem escopo correto (1 rota, 0 abas) e sofre só de BDD verboso. O 12 proposto no diagnóstico reprovava essa também. O corte tem que ficar entre 13 e 14, e 14 deixa passar uma que precisava quebrar.

### Aba conta como item (`px-epic` B3)

- Tela com **3 ou mais abas independentes** entra no backlog **já quebrada**, uma linha por aba. Aba que só reordena a mesma lista não conta.
- `Modal conta como item` passou a dizer **explicitamente** "inclusive modal com abas próprias" — a regra já existia e não estava sendo lida assim.
- ⛔ **"G" virou estado proibido no fechamento do épico.** O campo Tamanho (P/M/G) existia desde sempre e **nada o consumia**: no projeto auditado, "Detalhe com 5 sub-abas" foi classificado **M**, mesmo bucket de um catálogo simples. Agora item G volta ao recorte antes de virar `px-request`.

### ID de regra de negócio: quatro convenções viraram uma

O achado mais grave do diagnóstico, e o único que já contaminou entrega. O repo tinha **quatro** convenções concorrentes:

| Onde | Convenção | Escopo |
|---|---|---|
| `px-request` Bloco 9 | `RN-01` | **nenhum** — reiniciava a cada tela |
| `px-request` Bloco 9b | `RN-UI-01` | **nenhum** |
| `px-request` template | `RN-01` na tabela pronta | **nenhum** — replantava a colisão |
| `px-epic` consolidação | `RN-[SIGLA]-001` | projeto |

A `px-request` roda **uma vez por tela**, então `RN-01` reiniciava em cada tela. Resultado medido no projeto: **10 IDs com até 5 significados incompatíveis** (`RN-02` era lifecycle de status, entrada de aba, clique em linha, busca em tempo real e ausência de botão, dependendo do fluxo). E o inverso: dark mode existia com **5 IDs diferentes**; o lifecycle de status, com **3**, escrito por extenso em 3 histórias. Uma história fechou com **18 de 18 CA sem âncora**, resolvendo rastreabilidade com a faixa `RN-02 a RN-16`.

**Convenção única agora, em todo o repo:** `RN-<SIGLA>-<DOMÍNIO>-<NN>` (ex: `RN-VIT-STATUS-01`), num **único** `regras-negocio.md` por iniciativa. É a extensão da que a `px-epic` já declarava, não foi inventada aqui. `RN-UI-…` está **aposentado**: regra de variante de UI é regra de negócio como outra qualquer.

- ⛔ **RN numerada por tela ou por fluxo é proibida.**
- **Consultar antes de criar:** se a regra já existe, cita-se o ID; não se redige de novo.
- **`px-handoff` mudou o arquivamento:** era `regras-negocio.md` **por fluxo**, o que fazia a mesma regra ser reescrita em N arquivos que divergem na primeira correção. Agora é **um** arquivo na raiz do pacote, e o arquivo por fluxo fica opcional — se existir, **lista só os IDs** que aquele fluxo usa. Dois itens novos no portão de saída: nenhum ID repetido apontando para regras diferentes, e nenhuma regra repetida apontando para IDs diferentes.

### O que foi deliberadamente NÃO mudado

O diagnóstico testou e **refutou** três hipóteses que pareciam óbvias. Registrar isso evita "consertar" o que funciona:

- **Recorte por público:** ausente no projeto. A regra da 1.12.0 foi cumprida integralmente, nenhuma tela virou duas histórias por persona. Não foi reforçada.
- **Granularidade de CA:** os CA estão em granularidade de comportamento/estado, não de campo. Um deles descreve um modal de 6 campos em **um** CA. O problema é o oposto do suspeitado: CA densos, não numerosos.
- **Recorte por camada técnica:** ausente. As fronteiras de integração estão marcadas **dentro** da história, que é o comportamento correto.

### Sobre a 1.12.0

A regra ⛔ `Não use o fluxo como ID` (`px-handoff`) nasceu **da** entrega auditada, não antes dela. O `mapa-de-telas.md` daquele projeto usa o formato hoje proibido porque foi escrito antes de a regra existir. Não é descumprimento: é a evidência que produziu a regra.

Arquivos: `px-story/SKILL.md`, `px-epic/SKILL.md`, `px-epic/templates/spec.md`, `px-request/SKILL.md`, `px-request/templates/request.md`, `px-handoff/SKILL.md`, `px-handoff/templates/px-handoff.md`, `px-handoff/templates/handoff-manifest.md`.

**Ficou de fora (diagnosticado, não aplicado):** âncora de RN por CA proibindo faixa; destino declarado para item de épico de delta; disciplina de `Contexto:` no BDD; registro de emenda no cabeçalho da história; verificação de saída do `mapa-de-telas.md`.

---

## 1.12.0 — 2026-08-26

**A unidade de recorte da história era ambígua no texto, e o ID da história colidia.** Duas regras que já estavam certas na prática, mas escritas de um jeito que autorizava história do tamanho de um fluxo.

**O que estava escrito:**
- `px-epic`, regra de ouro do recorte: "fatia vertical de valor = **tela/fluxo** observável". Tela e fluxo tratados como sinônimos, na frase que define o recorte do backlog inteiro.
- `px-handoff`, coluna `ID`: "identificador estável **por fluxo** (ex: `VIT-CAT`, `VIT-DET`)". Mas a tabela é **uma linha por tela** e tem coluna `Fluxo` separada. Os exemplos só funcionavam porque ali fluxo e tela coincidiam. No primeiro fluxo com duas telas, as duas histórias recebem o mesmo ID — quebrando exatamente a rastreabilidade história ↔ código que a 1.11.0 introduziu a tabela para dar.

**O que fica:**
- **Uma história = uma tela** (ou um modal com lógica própria). **Fluxo é agrupamento, não unidade de recorte**: fluxo com três telas navegáveis são três itens no backlog. **Público também não é recorte**: tela que serve dois públicos continua uma história, com um passo a passo por público (`px-story` S4b) — duplicar por persona faz a mesma UI ser especificada duas vezes, com divergência garantida.
- **ID por tela**, formato `<PROD>-<FLUXO>-<TELA>` (`VIT-CAT-LISTA`, `VIT-CAT-DET`); com um fluxo só, o segmento do meio cai (`VIT-LISTA`). O ID nasce com a tela e nunca é renumerado nem reaproveitado; tela quebrada em duas depois gera ID novo para a nova e mantém o da antiga.
- **Trava nova em `px-story` S2 (Granularidade):** teste explícito antes de perguntar ao líder — se a história atravessa duas telas navegáveis, é fluxo, não história, e quebra. Fluxo virando história é a causa número um de história grande demais para fechar num ciclo, que foi o feedback que chegou.
- **Template da história ganhou o cabeçalho de ID.** A S7 exigia "cabeçalho com ID estável, ordem de implementação e arquivo da UI" desde a 1.11.0, mas o `templates/px-story.md` não tinha nenhum dos três campos — o item da Definition of Ready não tinha onde ser cumprido.

Arquivos: `px-epic/SKILL.md`, `px-handoff/SKILL.md`, `px-story/SKILL.md`, `px-story/templates/px-story.md`.

---

## 1.11.1 — 2026-08-25

**O comando que a 1.11.0 acrescentou ao portão executável foi publicado quebrado, e o arquivo da skill saiu com 95 linhas duplicadas.** Correção de defeito. Nenhuma regra nova.

A 1.11.0 fechou com "novo item no portão executável: verificação de que os critérios de aceite estão em ordem crescente, com o comando pronto". O comando **não estava pronto**: foi gravado por um heredoc não citado, o shell expandiu o `'^$'` de dentro do `grep -v`, e o bloco terminou cortado no meio da terceira linha. O que estava publicado era isto:

```
  ord=$(echo "$seq" | tr ' ' '\n' | grep -v '^
```

A cerca de código ficou aberta, o resto do arquivo foi remontado fora de ordem, e o trecho de `### O -p não é detalhe` até `## Relação com o fluxo` apareceu **duas vezes**, idêntico. Quem colasse o comando no terminal recebia erro de sintaxe.

É o mesmo defeito que esta seção do arquivo existe para combater, na forma mais direta possível: **o gate que verifica a ordem dos critérios não podia rodar.** Ficou cinco versões contado como cobertura e nunca executou.

**Correção:**
- Bloco restaurado inteiro e cercas de código repareadas.
- 95 linhas duplicadas removidas (arquivo de 495 para 393 linhas). O conteúdo das duas cópias era idêntico; nada de regra se perdeu.
- **O comando agora devolve código de saída.** A versão anterior só imprimia `FORA DE ORDEM:` e terminava com exit 0 — ou seja, mesmo se tivesse sido publicado inteiro, era um gate que não podia falhar. Agora conta as falhas e sai 1. O `exit` está dentro de parênteses de propósito: o bloco é feito para ser colado num terminal e precisa devolver código sem derrubar a sessão de quem colou.
- **Rodado contra erro plantado**, como a própria seção manda. Com `CA-1 CA-3 CA-2` numa história: `FORA DE ORDEM: ./stories/quebrado.md`, `✖ 1 história(s) com CA fora de ordem`, exit 1. Com a ordem certa: `✔ CA em ordem em todas as histórias`, exit 0.

**Regra que fica:** ao gravar bloco de shell dentro de arquivo por heredoc, o delimitador vai **citado** (`<<'EOF'`). Sem as aspas o shell come `$`, crase e `\`, e o estrago aparece calado — não houve erro na gravação, só um arquivo mutilado.

**Do lado do `centralit-boilerplate`** (PR próprio), as duas armadilhas de falso verde do `check-camadas.mjs`: ele deixou de sair com sucesso quando existe `src/proto/` e nenhuma camada de UI declarada, e passou a acusar arquivo de andaime acima de 300 linhas, que é o sinal de UI ainda misturada. Fixtures ficam de fora da regra de tamanho.

---


## 1.11.0 — 2026-08-24

**A cadeia tirou o número do nome do arquivo e não colocou a ordem em lugar nenhum.** O gate da `px-handoff` exigia "nomes de arquivo sem prefixos numéricos", com razão: número em nome de arquivo envelhece na primeira história que entra no meio e passa a mentir. Só que a ordem foi embora com ele. O time de desenvolvimento reclamou de duas coisas, e as duas eram nossas: *"não está sendo gerado com ordenação numérica correta"* e *"está difícil de identificar onde a história se reflete no protótipo"*.

Auditando um pacote real, as duas se confirmaram, uma delas de forma mais concreta do que a reclamação sugeria:

- **Não havia ordem alguma** entre os fluxos. Um arquivo de história por fluxo, sem número e sem indicação de por onde começar.
- **Dentro de uma história, os critérios estavam fora de ordem de verdade.** Na história da matriz, os `CA-13`, `CA-14` e `CA-15` estavam entre o `CA-08` e o `CA-09`. Causa: quando um delta acrescenta critérios a uma história já escrita, eles recebem o próximo número livre mas são inseridos onde o assunto encaixa. Quem lê de cima para baixo vê a numeração pular.
- **O `mapa-de-telas.md`, que a 1.9.0 tornou obrigatório justamente para resolver a rastreabilidade, não existia no pacote.** A reclamação do dev era literalmente o artefato que a gente definiu como obrigatório e não entregou.

**`px-handoff`:**
- **O `mapa-de-telas.md` passa a carregar ordem e identificador estável**, não só localização: `# | ID | Fluxo | Tela | Rota | Arquivo da UI | História | Depende de`. A coluna de ordem exige **o motivo escrito em prosa** logo abaixo da tabela, porque ordem sem motivo o dev ignora na primeira pressão de prazo.
- **Inventário de peças obrigatório no mapa** (arquivo → o que é → em quais fluxos aparece). É o que responde "onde isto vive" quando o critério fala de um card, um modal, uma linha ou um selo em vez de da tela inteira. Só é útil com a UI em arquivos separados: num arquivo único de 600 linhas o ponteiro não ajuda ninguém, e é por isso que este item só faz sentido depois da separação de camadas da 1.10.0.
- **A regra de não usar prefixo numérico ganhou a contrapartida explícita.** As duas andam juntas: tirar o número sem colocar a ordem em outro lugar deixa o dev sem saber por onde começar.
- **Novo item no portão executável:** verificação de que os critérios de aceite estão em ordem crescente em cada história, com o comando pronto.

**`px-story`:**
- **Numeração crescente e contígua**, com a ordem no arquivo batendo com a numeração.
- **Regra para delta:** critério novo recebe o próximo número livre e é **inserido na posição numérica**, não no fim da seção.
- **Nunca renumerar para consertar.** Os identificadores são referenciados pelos cenários BDD e pelas regras de negócio; renumerar quebra a rastreabilidade. Reordenar as linhas, mantendo cada número onde nasceu.
- **ID estável no cabeçalho** da história, mais a ordem de implementação e o arquivo da UI onde ela vive.
- Dois itens novos na DoR.

---

## 1.10.0 — 2026-08-24

**A cadeia entregava o fonte, e o dev continuava obrigado a reescrever.** A 1.8.0 abriu o caminho do fonte e a 1.9.0 tirou o bundle do pacote, mas o `px-proto` continuava mandando escrever a tela num arquivo só, com o seletor de papel, o seletor de estado, a alternância de tema e o mock data costurados dentro da própria interface. Na prática o dev recebia código que não conseguia importar: para arrancar o andaime ele tinha que editar, e quem edita reescreve. Toda reescrita muda um espaçamento, uma variante, uma ordem. Medimos numa peça só, o card de produto de um projeto real: **18 decisões visuais que o design system não dita**, sendo uma delas um tamanho de fonte fora da escala que um dev seguindo o DS corretamente escreveria diferente, estando certo. Multiplicado pelas peças de um pacote, são centenas de decisões reproduzidas de olho. Era essa a causa raiz da divergência visual, e nenhuma revisão humana pega isso de forma confiável.

O outro lado do mesmo problema: o **gate de saída da `px-handoff` conferia presença de arquivo e nunca executava nada**. Um pacote foi montado com uma tela que não compilava e ficou cinco dias registrado como verde. Presença de arquivo não é verificação.

**`px-proto` — a tela nasce em duas pastas, e isso vira a regra central da skill:**
- **Passo 5 reescrito de um arquivo para dois.** `src/<produto>/tela-<slug>.tsx` guarda a **UI, que é destinada à produção** e é entregue com a instrução de copiar sem editar; `src/proto/page-<slug>.tsx` guarda o **andaime**, descartável. A dependência é direcional: o andaime conhece a UI, a UI nunca conhece o andaime. Com templates para os quatro arquivos (UI, contrato, fixture, andaime).
- **A regra que dizia que o protótipo inteiro é descartável foi corrigida.** Era ela que produzia código inaproveitável. Só `src/proto/` é jogado fora.
- **Contrato de dado declarado pela forma do contrato, nunca `typeof MOCK[0]`.** Duas regras que nasceram de divergência real em pacote entregue: *ausente não é vazio* (campo que pode não existir é opcional, nunca string vazia fazendo papel de ausência) e *variante é união discriminada* (não tipo largo com tudo opcional). Sem isso, a decisão de exibição acaba no adaptador que o dev escreve, e cada adaptador decide diferente.
- **Fixture única**, de dados puros, em `proto/fixtures.ts`. Tela não declara mock próprio. Não é organização: é pré-requisito do aceite visual, porque conteúdo divergente faz o diff acusar diferença de dado em vez de diferença de implementação, e o desfecho previsível é alguém subir a tolerância até o teste calar.
- **Sinal de sanidade verificável:** o arquivo do andaime fica em 100 a 150 linhas independente do tamanho da tela. Passou disso, tem UI vazando para dentro dele.
- **`description` e introdução alinhadas ao corpo.** A 1.8.1 já ensinou que trava contradizendo o corpo faz a trava ganhar: a `description` anunciava que o protótipo não é código de produção, o que passou a contradizer a regra nova.

**`px-handoff` — portão que executa, antes do portão que confere:**
- **Seção nova PORTÃO EXECUTÁVEL**, com sete comandos e a saída colada no eco final. Vem antes do gate de conteúdo, que continua existindo.
- **A armadilha do `-p` documentada com número medido.** `npx tsc --noEmit` sem o `-p` compila **zero arquivo** e sai com sucesso, porque o `tsconfig.json` da raiz do boilerplate tem `"files": []` e só `references`. Com erro de tipo plantado: sem `-p`, exit 0 e nenhuma linha de saída; com `-p tsconfig.app.json`, exit 2 e a mensagem. Um portão falso é pior que portão nenhum.
- **Regra: gate novo tem que ser provado contra erro plantado** e a mensagem registrada. Sem essa prova, não conte o gate.
- **Tabela de dependências passa a ser derivada por grep, nunca escrita à mão.** Escrever à mão garante que vai divergir do código, e as entradas que faltarem serão justamente as que quebram o build do dev. Aconteceu: faltavam duas, e eram as duas fatais.
- **Checklist de pacote atualizado** para as duas pastas com instrução oposta, o README da camada de UI, a fixture única, o gate de camadas verde, e a pasta `paridade/` com a ordem de precedência (**o contrato do DS vence o protótipo**, e diff nesse ponto não é falha de paridade) mais a lista versionada de exceções com motivo, dono e data. Sem essa linha, o aceite "harness verde" obriga o dev a reimportar defeito nosso para o teste passar.

**No boilerplate** (repositório separado, já mergeado): `check-camadas.mjs` barra import da camada de UI para `proto/`, ativado por declaração `camada: ui` no README da pasta; `check-tipografia.mjs` barra tamanho fora da escala, peso acima de 700 e altura de controle fora de 32/40/48.

---

## 1.9.0 — 2026-08-21

**O caminho do fonte existia, mas o pacote continuava podendo levar o bundle, e nada garantia que o código entregue fosse reusado em vez de reinterpretado.** A 1.8.0 passou a entregar `src/proto/**` quando a stack é a mesma, e ainda dizia que *"o build compilado pode ir também, como visualizador"*. Ou seja: o arquivo mais pesado e mais irreversível que a gente coloca no repo do dev continuava autorizado, justamente no caminho em que ele não acrescenta nada, porque o `proto/` roda. Faltavam também a visão geral das telas (a única crítica de ferramenta de design que um repo não responde de graça), a rastreabilidade em arquivo separado, e a lista do que precisa existir no app do dev para o fonte renderizar igual.

**`px-handoff` — quatro fechamentos no caminho do fonte:**
- **Bundle não entra mais como arquivo.** Ele continua existindo para visualizar e para o PO revisar, mas **publicado**, com o link no `README.md` do pacote. Sem lugar para publicar ainda, vira pendência no `handoff.md` — nunca arquivo. Também listado no `handoff-manifest.md` como o que não entra neste caminho.
- **Nova seção "O recorte: o que preservar, o que reescrever"**, obrigatória no `README.md` do pacote. Markup, classes e tokens, estrutura dos estados de UI e breakpoints são para reusar; roteamento, integração, organização de arquivos, testes e performance são livres. A tabela de propriedade diz de quem é a responsabilidade; esta diz o que acontece com o código, e é ela que faz o resultado sair igual em vez de parecido. O motivo está escrito: reusar é mecânico, reinterpretar não, e quem reinterpreta pode ser uma IA que não pergunta quando fica em dúvida.
- **`mapa-de-telas.md` obrigatório** (`Tela | Rota | Arquivo em proto/ | Histórias`). Resolve três coisas com um arquivo: dá a visão geral que um repositório não dá de graça, aponta onde cada tela vive, e move a rastreabilidade história ↔ componente para **arquivo separado**, em vez de escondida dentro da marcação — que era exatamente a crítica correta que veio dos devs.
- **`pre-requisitos.md` obrigatório**, com 7 itens conferíveis do lado do dev: major do framework e do Tailwind, arquivo de tokens presente e atual, fonte carregada no HTML, plugin de animação, alias de import resolvendo, mesma estratégia de dark mode, e nenhuma classe montada por concatenação de string. São as sete formas conhecidas de o fonte chegar certo e renderizar diferente, e todas falham **em silêncio**. Conferíveis antes de virar retrabalho.

**DoD** ganhou um item por promessa, para que nenhuma delas possa ser afirmada sem estar no pacote.

---

## 1.8.1 — 2026-08-21

**A 1.8.0 abriu o caminho do fonte e esqueceu de desarmar as travas que o proibiam.** O corpo da `px-handoff` passou a mandar entregar `src/proto/**` quando a stack do dev é a mesma, mas a `description` da skill continuava anunciando *"não envia código-fonte"*, o item da DoD continuava exigindo *"nenhum código-fonte (`.tsx`/`.ts`/`.jsx`/`.js` de componente)"* e o `handoff-manifest.md` mantinha código de componente em **🔒 Interno (nunca entra)**. Na prática as travas ganhavam: a `description` enquadra a skill inteira e a DoD é o portão de saída, então o caminho do fonte existia no texto e não acontecia na execução.

**`px-handoff` — os três pontos alinhados ao caminho do fonte:**
- **`description`** reescrita: descreve os dois caminhos (fonte quando a stack é a mesma, referência visual quando não é) em vez de proibir fonte. O que ela nega agora é **config de build** e artefato interno.
- **DoD, bloco "Pacote"** ganhou um item por caminho: **FONTE** (`proto/` + `index.css` com os tokens, build como visualizador) e **REFERÊNCIA VISUAL** (single-file ou build + `anatomia-visual.md` + `mapa-de-consumo.md`). Antes só existia o segundo, o que reprovava silenciosamente todo pacote de stack compartilhada.
- **DoD, bloco "O que nunca deve sair"** separado em duas ideias que estavam colapsadas numa: **config de build** (`vite.config`, `tsconfig`, `package.json`, `.env`) nunca sai; **código de componente** só não sai fora do caminho do fonte. E em nenhum dos dois casos sai `src/components/ui/**`, que vem do registry `@centralit` versionado, porque cópia no pacote duplica biblioteca.
- **`handoff-manifest.md`**: a linha "Código-fonte e config" virou duas, "Config de build" e "Biblioteca de componentes", cada uma com o motivo real.
- **Item do `grep` de referência morta** deixou explícito que procura *referência de import* a `src/proto`, não os arquivos copiados para `proto/` — que devem estar lá.

**Instalador** — o banner anunciava a v1.6.0 desde que o pacote foi para a 1.8.0. Agora imprime a versão corrente e, para quem vem da 1.6.x, aponta a 1.8.0 como a mudança grande.

---

## 1.8.0 — 2026-08-19

**O pipeline destruía o próprio artefato mais valioso no último passo.** A `px-proto` constrói o protótipo **dentro do boilerplate**, em `src/proto/*.tsx`, com os componentes e tokens reais. A `px-handoff` então entregava um **build compilado** como "referência visual" e o fonte ficava para trás. Um bundle é tão impossível de importar quanto HTML vanilla — ninguém faz `import` de `assets/index-abc123.js` — então o dev reduzia espaçamento, sombra e troca de estado a partir de screenshot, mesmo quando rodava exatamente a mesma biblioteca. Encontrado na v1 da Vitrine, cujo `src/proto/` tem ~6.900 linhas escritas contra `@/components/ui/*`, com os mesmos aliases do repo do dev, enquanto o pacote entregava só o `dist`.

**`px-handoff` — a forma do pacote agora depende de uma pergunta explícita:**
- Nova seção **"Forma do protótipo"**, decidida **antes** de montar o pacote: *o dev implementa na mesma stack em que o protótipo foi construído?*
  - **Sim → entregar o FONTE** (`src/proto/**` + `index.css` com os tokens) como referência de implementação. O build vira **visualizador**, não artefato principal. O README documenta de onde vem cada import e que não há dependência nova. Anatomia visual passa a **N/A — o componente é a especificação**.
  - **Não → referência visual + `anatomia-visual.md`** (o caminho da 1.7.0). É o caso de projeto que começou **antes de existir boilerplate** ou de produto legado: nenhum componente atravessa a fronteira, então o visual precisa virar documento. Com a franqueza registrada de que documentação reduz divergência mas não elimina.
- Trava explícita: ⛔ **nunca entregar apenas o build quando o fonte serviria** — é o erro mais silencioso do passo, porque o pacote *parece* completo.
- Nova seção **"Entregar o fonte NÃO é assumir o trabalho do dev"**, com a tabela de fronteira de propriedade (código de produção, arquitetura, integração, testes e manutenção seguem do dev; definição visual e de interação é do PX). Resolve a objeção política real de quem tem área de desenvolvimento própria: **protótipo é sobre propriedade, não sobre formato de arquivo**. Também nomeia o que de fato cruzaria a linha e nunca é necessário — publicar pacote versionado do qual o dev passe a depender, entregar o app de produção, ou commitar no código deles.
- DoD ganhou os itens correspondentes, incluindo o registro da fronteira de propriedade no pacote.

**`px-proto` — quem constrói agora sabe que o fonte será lido por outro time:**
- Nota no topo: o fonte de `src/proto/` é o artefato que vai no handoff quando a stack é compartilhada. Escrever pensando em ser lido — nomes que se explicam, `// MOCK:` e `// INTEGRATION BOUNDARY:` nas fronteiras, nenhum truque que não se queira ver copiado. Reafirma que segue sendo protótipo, sem manutenção do PX.

> **Nota de atribuição.** O protótipo do SmartCity é HTML vanilla porque **o boilerplate ainda não existia** quando aquele projeto começou — não foi desvio de convenção. É exatamente o cenário "stack diferente", e por isso a anatomia visual da 1.7.0 continua sendo a resposta correta **ali**. A partir de 1.8.0 o pacote deixa de tratar build compilado como padrão quando o fonte está disponível.

## 1.7.0 — 2026-08-19

**Fecha a classe de gap que fez a UI divergir na entrega SmartCity semana-33.** O dev recebeu o protótipo como referência visual e reimplementou no boilerplate; o front saiu inconsistente. A auditoria mostrou que a maior parte não era falha do dev: eram regras corretas que existiam **só no JS/CSS do protótipo**, além de três documentos citados pelas specs que nunca entraram no pacote. Os patches abaixo atacam a causa, não o sintoma.

**`px-request` — a spec passa a exigir o número, não o reconhecimento:**
- `BLOCO 9` ganha trava: *"sim, é calculado"* deixa de ser resposta suficiente. Toda regra derivada exige fórmula literal, formatação exata, escopo dos dados e **todo threshold, um por um, em tabela**. Antes, um `RN` do tipo "a prioridade é calculada a partir dos sinais vitais" passava pelo bloco sem nunca registrar os valores de corte — e quem implementa não tem como adivinhar um número.
- `BLOCO 9b` novo — **estado do dado → variante de UI**, obrigatório. Cobre a classe de regra que mais se perde no handoff, porque não é visível num print: a tela mostra só um dos estados. Exige tabela `estado → rótulo/variante/ícone`, mais visibilidade por papel, faixas numéricas que colorem, e conjuntos de coluna distintos quando duas telas reusam o mesmo componente.

**`px-story` — a história passa a trazer de volta o que o proto decidiu:**
- `S3b` novo — **varredura do JS/CSS do proto aprovado** (não só da tela renderizada). Trata **mock estático como ausência de regra** (`espera:'38min'` esconde que nunca houve fórmula), obriga conferir se o mesmo conceito usa o mesmo corte em todos os pontos da tela, e manda marcar números mágicos de mock como artefato, não requisito. Também obriga registrar divergência proto ↔ request em vez de silenciar, com a regra de precedência: a spec aprovada vence o proto desatualizado.

**`px-proto` — registra a anatomia no momento barato:**
- `Passo 8b` novo, obrigatório antes de aprovar: cada componente do inventário do Passo 1 ganha entrada em `anatomia-visual.md` com valores exatos e a coluna **Origem** (default da lib × override do projeto). Registra também bespoke sem equivalente, gambiarra de protótipo que não deve ser replicada, e equivalência de biblioteca. A informação está na mão de quem constrói; depois vira arqueologia de CSS.

**`px-handoff` — consolida, cobra e confere:**
- DoD exige `anatomia-visual.md` quando a entrega **atravessa fronteira de tecnologia**, e `mapa-de-consumo.md` quando **dev e PX usam a mesma biblioteca** — este classifica cada região em 🟢 consumir direto (não customizar) · 🟡 consumir + override · 🔴 compor, e lista os componentes da lib disponíveis e não usados. Sem ele o dev reconstrói do zero o que a lib entrega (tabela, paginação, drawer, toast, skeleton, date picker) e ao mesmo tempo assume como padrão da lib o que é identidade nossa.
- **Conferência de completude** virou trava: comparar `decisoes/` e `stories/` da origem com o pacote, arquivo por arquivo. Ausência sem justificativa bloqueia a entrega. Regra documentada que não é entregue equivale a regra inexistente.

**Divisão de responsabilidade:** a `px-proto` **escreve** a anatomia, a `px-handoff` **cobra**. Não foi criada skill nova — uma skill que rodasse só no fim teria que fazer engenharia reversa de todo o CSS, exatamente o trabalho caro que esta versão elimina.

## 1.6.0 — 2026-08-18

**Duas skills novas de execução** (`ux-*`, não são entrevista — rodam sobre o produto ao vivo):
- `ux-flows` — registra uma jornada multi-tela como flow executável em `e2e/flows/`, compilando de `px-story` já prontas ou perguntando direto quando não há.
- `ux-persona` — percorre o flow em duas fases isoladas: um subagente cego assume uma das 6 personas bundled (`novice`, `rushed`, `skeptical`, `mobile`, `accessibility`, `power-user`) e navega o produto de verdade narrando em primeira pessoa; depois o UX Designer diagnostica cada fricção pela rubrica de 7 dimensões já usada em `px-audit`/`px-story` (Descoberta, Clareza, Feedback, Fricção, Sem beco sem saída, Fidelidade, Autenticidade de dados). Recusa rodar contra mockup estático.
- As duas já eram citadas por nome em `px-audit`, `px-story`, `px-kickoff` e `px-epic` — preenchem uma lacuna que existia desde antes desta versão.

**`px-sync` trazida pro pacote central:**
- Existia solta, presa num único projeto (gitignorada, fora de qualquer canal de distribuição). Agora é genérica e instalável em qualquer projeto: sincroniza o estado completo de trabalho (produto + `planning/` + `docs/`) com o repositório central do PX, sempre `main` fast-forward e gated por aceite explícito.
- `px-handoff` agora pergunta, na abertura, se o projeto mantém um repositório central do PX — se sim, delega pro `px-sync` ao final (destino independente do pacote reduzido que vai pro dev).
- `docs/px-protocol.md` atualizado pra descrever os dois destinos possíveis do `px-handoff` e corrigido quanto à afirmação "nenhuma skill roda git", que já estava desatualizada (o `px-handoff` sempre fez push via branch órfã).

**Manutenção:**
- Removida do README a promessa de propagar skills pro boilerplate (`docs/skills-draft/`) — confirmado que esse espelho não tem consumidor (nada no boilerplate o lê, e o `px-setup` sempre instala as skills frescas via `npx github:DiogoRother-it/px-skills`, nunca de uma cópia local). A propagação de `docs/design-system/` e `docs/px-protocol.md` continua — essas sim são lidas quando o sandbox do PX é o boilerplate clonado.

## 1.5.0 — 2026-08-06

- `px-story`/`px-handoff`: bloco **S4b — Fluxo principal (passo a passo)**, o mapa de revisão rápida da jornada antes do BDD; template `handoff-manifest.md` pro recorte dev-facing vs. interno.
- `px-change` (nova skill): faixa leve para alteração localizada em tela que já existe (campo, ícone, label, paginação) — 5 blocos enxutos (propósito, estados impactados, ancoragem DS, copy, lint), sem passar pela entrevista completa do `px-request`. Gate de tamanho: se crescer para tela/fluxo novo, encaminha pro `px-request`.
- Roteamento PX embutido em `px-start`/`px-intake`/`px-request`/`px-change`: projeto com UI Kit definido sempre entra pela cadeia PX, nunca pelo pre-coding-pass global.
- Proibições de travessão/caixa alta reforçadas em `px-draw`/`px-kickoff`.

## 1.4.2 — 2026-07-16

- `px-proto`: gate explícito de ambiguidade de variação antes de codar + inventário público de todos os widgets → componente shadcn. Tabela nativa / badge manual / tooltip ausente passam a ser proibidos quando o shadcn já resolve.

## 1.4.1 — 2026-07-16

- `px-proto`: migração para Vite/localhost com componentes reais (antes era mockup estático).

## 1.4.0 — 2026-07-16

- `px-proto` (nova skill): validação visual obrigatória depois de cada `px-request` — protótipo HTML standalone com os tokens reais do UI Kit antes de virar `px-story`.

## 1.3.0 — 2026-07-15

- `px-handoff`: correções baseadas em execução real de sprint.

## 1.2.0 — 2026-07-15

- `px-handoff`: entrega limpa — HTML + UI Kit + histórias de negócio, sem artefato interno.

## 1.1.0 — 2026-07-10

- `px-preview` (nova skill): empacotamento standalone do produto pra revisão interna antes do handoff.

## 1.0.0

- Primeira versão instalável da cadeia PX/UX.
