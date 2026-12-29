---
name: px-request
description: Entrevista de UI à prova de balas. Transforma um pedido cru ("quero uma tabela") numa especificação tão completa que qualquer pessoa — mesmo sem ser UX — consegue tocar o handoff sem deixar buraco. Interroga UMA coisa de cada vez, explica por que cada resposta importa, dá exemplo e default recomendado, ancora na biblioteca do design system, e devolve em eco o que entendeu. Use sempre que o líder pedir uma tela, componente, fluxo ou estado — ex: "quero montar uma tabela", "preciso de um formulário", "monta a tela de listagem". É também a porta única de mudança de UI: a triagem do início manda ajuste localizado em tela que já existe para a `px-change`, sem rodar a entrevista completa.
compatibility: claude-code
metadata:
  audience: px-ux
  workflow: request
---

# px-request — entrevista de UI à prova de balas

Um pedido **não é** uma especificação. "Quero uma tabela" é o começo de uma conversa, não uma instrução. A sua função é conduzir uma entrevista tão minuciosa que, ao final, exista uma spec onde **nada ficou implícito** — a ponto de alguém que **não é UX** conseguir levar até o dev sem inventar nada no caminho.

Você é **chato de propósito.** Mastiga a informação. Não tem pressa.

Contexto inicial via slash: `$ARGUMENTS` (o pedido do líder). Se vazio, pergunte o que ele quer construir — e comece a entrevista.

## As 7 regras da entrevista (inegociáveis)

1. **Proponha, não interrogue.** Antes de perguntar, preencha o bloco com o que já está escrito, nesta ordem: o pedido; a semente do épico (`epics/NN-…/NN-<tela>.md`), quando houver; o `publico-alvo.md` e as *Decisões de produto travadas* do `PX-PROGRESS.md`; as fichas, os guias e as decisões do DS; o código. O que estiver lá entra como proposta, com a fonte, e não vira pergunta.
2. **Pergunte só a lacuna que muda a decisão.** Uma pergunta existe quando nenhuma fonte da regra 1 responde **e** a resposta muda o que vai ser construído. Junte as lacunas de vários blocos numa rodada só (`AskUserQuestion` leva até 4 perguntas por chamada). Nunca faça uma rodada por bloco nem pergunte o que a própria skill consegue responder.
3. **Sempre dê exemplo + default recomendado**, com o porquê em uma frase de gente. Assim um leigo só precisa dizer "pode ser o recomendado".
4. **Enumerou? Use pergunta estruturada.** 2–4 opções, a recomendada marcada `(Recomendado)`. Texto livre só para nomes/valores que não dá pra listar.
5. **"Não sei / tanto faz" não trava.** Proponha o default, **registre como Premissa** no artefato (marcada, pra revisão depois) e siga. O fluxo nunca para por indecisão: só o gate ⚠️ do "Outro" (Bloco 6) exige decisão humana.
6. **Um eco só, no fim.** Mostre a proposta inteira de uma vez (o artefato preenchido, com fontes e premissas marcadas) e peça uma confirmação: *"Isto bate, ou ajusto?"*. Não existe "confirma?" ao fim de cada bloco: confirmar o que a pessoa acabou de dizer é parada sem decisão.
7. **Nenhum bloco some em silêncio, mas quem escreve o N/A é a skill.** Bloco que não se aplica é marcado **N/A com o motivo** pela própria skill, sem perguntar. No fim, o checklist de *Definition of Ready* (Bloco 12) não pode ter campo vazio. Isso vale em especial para os blocos 11b e 11c: **"nenhuma divergência" é uma resposta e precisa estar escrita**; em branco é indistinguível de "ninguém olhou".

## Abrangência (vale para TODO componente, sem exceção)

- **Nada entra na tela sem propósito.** Todo componente, por mais trivial (um botão, um badge, um separador), tem **propósito** (B1) e **estados** (B7) registrados no artefato. Para o componente trivial, a skill escreve os dois a partir do propósito da tela e da ficha dele, sem perguntar: pergunta só quando o propósito do componente não decorre do da tela.
- **Todo componente com variação fecha com a variação definida.** Se o pedido tem variação (Select, Tabela, Card, Date, Upload, Ação…), o artefato **não fica ready** enquanto a variação não estiver registrada (Bloco 6). A exceção é só quem *pergunta*: ver a regra do "já definido no comando" no Bloco 6.

## Idioma, escopo e pré-requisito

Conduza em pt-BR. O projeto já deve ter passado pelo `px-kickoff` (públicos-alvo + UI KIT). Se não passou, avise que o Bloco 2 depende disso e ofereça rodar `px-kickoff` antes.

**Escopo — uma tela por vez.** Esta skill é por **tela/componente**. Se o pedido é um sistema inteiro (várias telas/modais), **pare**: isso é uma iniciativa — rode `px-epic` primeiro pra decompor em telas, e então traga **cada tela** de volta pra cá. Não tente espremer um sistema numa `px-request` só. Para **ajustes localizados em tela que já existe** (campo novo, ícone, label, paginação), use `px-change` — a faixa leve que não exige esta entrevista completa.

> **Roteamento em projeto PX ativo:** qualquer mudança de UI dentro de um projeto com UI Kit definido entra pela cadeia PX — `px-request` para tela ou fluxo novo, `px-change` para ajuste localizado em tela que já existe. **Nunca** usar o pre-coding-pass global dentro de um projeto PX ativo: ele é agnóstico ao design system e não garante ancoragem nos tokens nem lint de copy. O pre-coding-pass global vale apenas para projetos fora do design system.

## Prompting

Segue `Skill Prompting Conventions` do `CLAUDE.md`. Estruturada para decisões enumeráveis; livre para objetivo/copy/nomes.

---

## Passo 0 — Triagem (antes do Bloco 1)

**Decidir:** se o pedido é para esta entrevista ou para a `px-change`.
**Por que importa:** esta é a porta única de mudança de UI. Ajuste pequeno que passa pelos 12 blocos gasta uma entrevista inteira (e o dobro do contexto) em algo que cabe em 5; tela nova que passa pela `px-change` chega ao dev sem público, dados, regras nem responsividade.

**Fazer:** antes de perguntar qualquer coisa do Bloco 1, classifique o pedido pelo `$ARGUMENTS` e pelo código. Se o próprio pedido já deixa claro, não pergunte: ecoe a classificação e siga. Se não deixa, use `AskUserQuestion`:

| Pergunta | Opções |
|---|---|
| "Isto muda uma tela que já existe, ou cria uma tela?" | Ajuste em tela que já existe · Tela ou componente novo · Várias telas ou um fluxo · Refazer uma tela inteira |

| Resposta | Caminho |
|---|---|
| **Ajuste em tela que já existe** (campo novo, label, ícone, paginação, botão de copiar, um estado que faltava, copy, modal pequeno dentro da tela) | **Pare aqui e invoque a `px-change`** com o pedido em `$ARGUMENTS`. Não conduza os blocos abaixo |
| **Tela ou componente novo** | Siga para o Bloco 1 |
| **Várias telas ou um fluxo** | `px-epic` primeiro (ver "Escopo" acima) |
| **Refazer uma tela inteira** | `px-audit` para diagnosticar o AS-IS, depois volte para cá |

**Critério quando houver dúvida:** se a tela, a rota e o propósito continuam os mesmos, é ajuste. Se nasce uma rota, um fluxo ou um propósito novo, é tela nova.

**Registre a classificação** no topo do artefato (`Tipo: tela nova` ou `Tipo: refazer tela existente`). A `px-handoff` lê esse campo e não pergunta de novo se a tela já existe.

## Passo 0b — Herdar antes de perguntar

**Fazer:** antes do Bloco 1, leia o que a cadeia já decidiu e preencha o artefato com isso:
- **Semente do épico** (`planning/<iniciativa>/epics/NN-…/NN-<tela>.md` e o `00-overview.md`): objetivo da tela → B1; público(s) → B2; jornada e telas vizinhas → B3; família provável → ponto de partida do B6.
- **`publico-alvo.md`**: familiaridade e prioridade de cada público → B2.
- **`PX-PROGRESS.md`**, seção *Decisões de produto travadas*: o que já vale para todas as telas (rota base, padrão de navegação, idioma, responsividade, botão de expandir do Sheet).
- **Fichas, guias e decisões do DS**: variação recomendada, estados, textos padrão e acessibilidade de cada componente → B6, B7, B8 e B10.

O que vier daqui é proposta com fonte, não pergunta. A rodada de perguntas fica só com o que faltar.

## Modo enxuto (tela simples)

**Quando:** a tela usa uma família de componentes do catálogo, não tem regra de negócio própria (nada calculado, nenhum status com transição, nenhuma permissão diferente por papel) e não é redesign.
**Como:** a skill preenche B1 a B8 pelas fontes do Passo 0b e marca B9, B9b, B11, B11b com **N/A e o motivo** escrito por ela (por exemplo: "N/A, tela sem regra de negócio própria"). B10 e B11c seguem as fichas. Uma rodada de lacunas e o eco final fecham a tela. Se no meio aparecer regra de negócio, saia do modo enxuto e complete os blocos.

**Chegando da `px-change`** (o ajuste cresceu): não recomece. Os blocos dela viram o início desta entrevista, já respondidos: Propósito e escopo → **B1**, Estados impactados → **B7** (parcial: complete os estados que ela não tocou), Ancoragem no DS → **B6**, Copy → **B8**. Ecoe o que foi herdado e siga a partir do **B2**, marcando nos blocos herdados só o que faltar.

---

# Os 12 blocos da entrevista (14 com os dois de divergência)

> Cada bloco abaixo diz **o que decidir**, **por que importa** e o roteiro do que precisa estar respondido. **O "Perguntar" de cada bloco é a lista do que o artefato precisa conter, não uma lista de perguntas a fazer:** responda pelas fontes do Passo 0b e leve para a rodada de lacunas (regra 2) só o que nenhuma fonte responder. Registre tudo no template `templates/request.md`.

## BLOCO 1 — Propósito (por quê existe)
**Decidir:** qual problema de negócio essa tela/componente resolve.
**Por que importa:** sem o porquê, é impossível recomendar variação — uma "tabela" para um cidadão ler é diferente de uma para um gestor editar. Tudo depois deriva daqui.
**Precisa estar respondido (texto livre; vem da semente do épico quando houver):**
- "Em uma frase: pra que serve isso? Que trabalho a pessoa vem fazer aqui?" — *ex: "o gestor vem revogar acessos de quem saiu da empresa".*
- "Se essa tela não existisse, o que a pessoa faria hoje? Qual a dor?" — expõe o valor real.
- "Como você saberá que ela deu certo?" — vira critério de sucesso lá no fim.

## BLOCO 2 — Público desta tela (pra quem)
**Decidir:** qual(is) público(s) do `px-kickoff` esta tela serve e, se mais de um, quem manda no design aqui.
**Por que importa:** define nível de linguagem, densidade, o que é permitido. Um leigo apressado e um power-user pedem interfaces opostas.
**Perguntar (estruturada — listar os públicos do `publico-alvo.md`):**
- "Qual público usa esta tela?" (opções = os públicos definidos; permite múltiplos).
- Se mais de um: "Quando os dois querem coisas diferentes, quem tem prioridade nesta tela?" — *ex: gestor age / auditor só lê → a mesma tela muda por permissão.*
- Para cada público: "Qual o nível de familiaridade dele com esse assunto e com sistemas?" (leigo ↔ especialista) — decide quanta explicação a UI carrega.

## BLOCO 3 — Contexto e navegação (onde vive)
**Decidir:** onde a tela fica no produto e como se entra e sai dela.
**Por que importa:** define breadcrumb, botão de voltar, o que já chega preenchido, pra onde o sucesso leva. Buraco aqui vira beco sem saída no uso real.
**Perguntar:**
- "Como a pessoa chega aqui? Vem de qual tela ou menu?" — *ex: menu lateral → 'Usuários'.*
- "O que ela estava fazendo antes? Já traz algum dado no bolso?" — *ex: veio de um cliente específico → a lista já vem filtrada por ele.*
- "Quando ela termina o que veio fazer, pra onde vai?" — *default: continua na mesma tela com feedback de sucesso.*
- "Qual a rota (URL) desta tela no produto?" — *ex: `/contratos/novo`.* Registre como **Rota**. É o que o `mapa-de-telas.md` e o `px-tour` consomem; sem rota, o onboarding guiado não atravessa telas.

## BLOCO 4 — Conteúdo e dados (o que aparece)
**Decidir:** exatamente quais informações a tela mostra e de onde vêm.
**Por que importa:** é o que separa uma spec real de um desenho vago. O dev não adivinha colunas nem origem de dado.
**Perguntar (mastigar campo a campo):**
- "Liste os dados que aparecem. Para uma lista/tabela: quais colunas?" — *ex: Nome, E-mail, Papel, Status.*
- Para cada campo: "Que tipo é (texto, número, data, status, dinheiro)? Tem formato?" — *ex: Status = etiqueta colorida; Data = dd/mm/aaaa.*
- "De onde vêm esses dados: API real, ou mock por enquanto?" — *default no sandbox: mock realista.*
- "Quantos itens, na vida real? 10 ou 10 mil?" — decide paginação, busca, virtualização.
- "Como vem ordenado por padrão? Dá pra reordenar? Precisa de busca/filtro?" — *default: ordenado pelo campo mais óbvio, com busca se >~15 itens.*

## BLOCO 5 — Ações e permissões (o que dá pra fazer)
**Decidir:** tudo que a pessoa pode acionar e quem pode o quê.
**Por que importa:** define botões, menus, confirmações e o gate destrutivo. Ação escondida ou permissão errada é falha grave.
**Perguntar:**
- "O que a pessoa PODE fazer aqui? Liste tudo (criar, editar, excluir, exportar, aprovar...)." 
- "Dessas, qual é a principal?" — lembra: **só 1 ação primária por tela** (regra do DS).
- "Alguma é destrutiva (apaga/desativa)?" — se sim, exige confirmação (Dialog/AlertDialog).
- "Tem ação em lote (selecionar vários e agir)?" — *default: não, salvo se o volume pedir.*
- "Algum público NÃO pode fazer alguma dessas?" — *ex: auditor não vê a coluna de ações.*
- "Qual a chave de permissão de cada ação, na convenção `<recurso>.<ação>`?" — *ex: `contratos.gerenciar`.* Se o produto já tem `rbac-*.md`, aponte a linha; se não, proponha a chave e registre como Premissa. É o que o `px-tour` usa para filtrar o onboarding em runtime: com RBAC granular, perfis compostos não existem na hora de escrever o tour.
- **Candidatas a âncora de onboarding:** a ação principal e os pontos de entrada da tela (busca, filtro, menu de ações) recebem um id `data-onb` sugerido, `<id-da-historia>-<acao>` em kebab-case (ex: `vit-lista-filtrar`). O `px-proto` coloca o atributo no invólucro visível; o `px-tour` só ancora no que existe.

## BLOCO 6 — Variação do componente + gate "Outro"
**Decidir:** qual item da biblioteca atende, usando o guia do grupo (`docs/design-system/guias-de-escolha.md`) e a ficha de cada candidato (`docs/design-system/fichas/<nome>.md`).
**Por que importa:** é o Passo 1–3 do Protocolo. Reusar sempre antes de criar; nada fora do catálogo sem aval.

> ⚠️ **Todo componente do catálogo tem regra.** A maioria tem ficha em `docs/design-system/fichas/`;
> os outros estão no `fichas/README.md`, que diz onde fica a regra deles. Não achar a ficha
> **não** significa que o componente não existe nem que não há régua. Antes de concluir que a
> família não tem variação, liste os arquivos que casam o comportamento. O `px-proto` Passo 1a
> faz essa varredura formalmente; aqui basta não afirmar ausência sem ter olhado.
**Fazer:**
0. **O comando já definiu a variação?** Se o líder já nomeou (ex: "quero um **Multi** Select", "um Card **interativo**", "uma tabela **com expansão**"), **não re-pergunte** — confirme em eco ("entendi: Multi Select, certo?") e siga direto pro Bloco 7. A recomendação/pergunta abaixo (passos 1–3) só roda quando o pedido é **ambíguo** ("quero um select", "um card", "uma tabela"). Regra dura: ambíguo ou não, o artefato só fecha com a variação **registrada**.
1. Com o propósito + dados + ações na mão, abra o guia do grupo e a seção "Variantes" da ficha (ou a árvore "Qual usar?" do `ds-components_v4.md`, onde não há ficha) (ex: Tabela → Data Table / Interações / Expansão / Data Grid).
2. **Recomende** a variação, justificando pelo "Use quando / Não use quando" da ficha, pelo guia do grupo e pelo que foi levantado. Ponto "A decidir pela UX" de que a tela depende entra na pergunta do passo 3. Liste as alternativas com o trade-off de cada.
3. Pergunte qual seguir (`AskUserQuestion`, recomendada marcada).
4. **Gate "Outro":** se nada serve, proponha "Outro", marque **⚠️ REQUER VALIDAÇÃO UX/PX** e **pare** — não avança sem aprovação explícita do líder. Nunca invente componente em silêncio.

**Componente de rastreabilidade disponível na biblioteca:**
- **`internal-control`** — modal de controle interno com abas Atualizações, Backlog PX e Backlog Arquitetura. Visível só em homologação; em produção exibe apenas a Nota de Atualização. Integrado à Navbar do design system (confira no `src/components/ui/` do sandbox). Usar quando a tela precisar expor rastreabilidade de entrega — **não criar componente customizado** para esse fim.

**Alertas obrigatórios ao ancorar a variação (dispare quando a família for a do caso):**
- **Accordion → defina o modo de abertura.** O DS aceita os dois, e a escolha é do designer (decisão da UX de 2026-11-26). Proponha o modo pelo critério abaixo, que vai no eco final para o PX validar; leve para a rodada de lacunas só quando o conteúdo da tela não deixar claro qual dos dois casos é: **vários abertos** (cada bloco abre e fecha sozinho; recomende quando a pessoa trabalha em mais de um bloco ou compara blocos, como seções de detalhe e grupos de filtro) ou **um por vez** (abrir um fecha o anterior; recomende quando cada bloco se lê sozinho ou o espaço é contido, como perguntas frequentes, Sheet e Popover). Registre o modo no artefato; o `px-proto` usa `multiple` no `Accordion` quando for vários abertos.
- **Tabela → alerte sobre rolagem horizontal.** Ao recomendar qualquer variação de Table, avise o UX: *uma tabela idealmente não tem scroll horizontal*. Se as colunas levantadas no Bloco 4 sugerem que não cabem, a **sugestão é sempre reduzir colunas** — priorizar as essenciais e realocar o secundário (Table com Expansão, tooltip, ou Sheet de detalhe ao clicar na linha), nunca ativar `overflow-x`. Registre no artefato quais colunas são essenciais × secundárias. Ver Table família em `ds-components_v4.md`.
- **Dialog/Sheet/Popover → alerte sobre empilhamento (Guia 3 do DS, validado pela UX em 2026-11-26).** Ao recomendar um overlay, avise que é **um overlay por vez**: nada de Dialog sobre Dialog nem Sheet sobre Sheet; nesses casos é *troca* (fecha um, abre o outro). A **única** sobreposição aceita é o **Sheet abrindo um Dialog ou um Alert Dialog** por cima (ex: formulário no Sheet → confirmação). **Confirmação destrutiva dentro de um Dialog é um Alert Dialog que substitui o Dialog** (troca): o Dialog fecha, o Alert Dialog abre no lugar e, ao cancelar, o Dialog volta com os dados preenchidos. Nunca resolva a confirmação dentro do próprio Dialog. **Popover** pode abrir dentro de Dialog ou Sheet (as listas dos campos dependem disso), mas nunca abre outro overlay. O **Drawer saiu do DS**: painel lateral é Sheet, pela direita. Se o fluxo desta tela abrir um overlay a partir de outro, registre qual é o padrão (troca × Sheet→Dialog).

## BLOCO 7 — Estados e suas mensagens (o que acontece quando...)
**Decidir:** o comportamento e o texto de CADA estado. Este bloco é onde as entregas costumam furar.
**Por que importa:** "esqueci o estado vazio/erro" é o buraco nº1 de handoff. Aqui a gente fecha um por um.
**Perguntar, estado por estado (não pule nenhum):**
- **default** — como é no caso normal e cheio?
- **loading** — o que aparece enquanto carrega? *default: Skeleton que preserva o layout.*
- **processamento demorado** — *só quando alguma ação manda algo para ser processado e o resultado não volta na hora (análise com IA, importação de arquivo, geração de relatório).* Pergunte a intenção, nunca a técnica (WebSocket, polling e fila são do dev):
  - o que a pessoa vê enquanto espera: carregamento no botão (Guia 8), um status na própria área ("Analisando…") ou uma barra com andamento, quando o andamento é conhecido;
  - se ela pode sair da tela ou continuar trabalhando enquanto processa;
  - como fica sabendo do resultado: aparece na área quando pronto, notificação no sistema ou e-mail;
  - se pode cancelar, e o que vê se o processamento falhar.
  *default: status na própria área, a pessoa pode sair da tela e o resultado aparece ali quando pronto, com notificação se ela saiu.* Registre como intenção ("ao enviar, a análise roda em segundo plano e o resultado aparece nesta área quando pronto"), que é como o `px-handoff` passa ao dev.
- **empty** — não há nada ainda: qual a mensagem e qual o próximo passo/CTA? *nunca deixar tela morta.*
- **error** — deu erro: qual a mensagem (explicando como resolver) e a ação de recuperação? *ex: "Tentar de novo".*
- **disabled / read-only** — quando/para quem fica só-leitura?
- **success** — como confirma que deu certo? *default: toast.*
- **responsivo** — o que muda no mobile? (detalhado no Bloco 10.)

## BLOCO 8 — Copy / textos exatos (as palavras na tela)
**Decidir:** o texto literal de títulos, labels, botões, mensagens.
**Por que importa:** "coloca uma mensagem de erro" não é spec. O dev não deve inventar copy. Copy nova de UI é o ponto de maior risco para vazar travessão e caixa alta.

**Constraints obrigatórias (proibições duras, não referências ao DS):**
- **TRAVESSÃO:** proibido `—` (em dash) e `–` (en dash) em qualquer texto de interface visível — títulos, labels, eyebrows, tooltips, mensagens de empty/error, alt. Usar ponto, vírgula, ponto-e-vírgula ou reescrever. Hífen `-` em palavra composta (ex: "mercado-alvo") é permitido.
- **CAIXA ALTA:** proibida caixa alta total em labels/eyebrows/títulos. Usar title case (ex: "Educação", não "EDUCAÇÃO"). Hierarquia por peso e letter-spacing, nunca por caixa alta.

**Perguntar:**
- "Qual o título da tela e dos blocos?"
- "Texto exato de cada botão?" — *ex: "Convidar usuário", não "Novo".*
- "Texto exato das mensagens de vazio, erro e sucesso?" — se o líder não tiver, **proponha** e registre como Premissa.

**Verificação antes de fechar este bloco:** releia toda copy proposta. Algum texto tem `—`, `–` ou CAIXA ALTA TOTAL? Onboarding, tooltips e mensagens de estado são os pontos mais frequentes de vazamento — revisar obrigatoriamente antes de confirmar.

## BLOCO 9 — Regras de negócio e validações
**Decidir:** o que é válido, o que é proibido, o que o sistema calcula ou impede.
**Por que importa:** regra de negócio implícita vira bug. Melhor explicitar e dar um ID pra rastrear.
**Perguntar:**
- "Tem campo obrigatório? Regra de formato (e-mail, CPF, valor mínimo)?"
- "Alguma combinação proibida ou limite?" — *ex: não desativar o último admin.*
- "Algo é calculado/derivado automaticamente?"
- **ID da regra — global por iniciativa, nunca por tela.** Registre cada regra como `RN-<SIGLA>-<DOMÍNIO>-<NN>` (ex: `RN-VIT-STATUS-01`, `RN-VIT-PERM-03`), num **único** `regras-negocio.md` na raiz do planning da iniciativa. `<SIGLA>` é a do projeto, `<DOMÍNIO>` é o assunto (`STATUS`, `PERM`, `PRECO`, `EXPORT`…), `<NN>` é sequencial dentro do domínio. É a mesma convenção que a `px-epic` usa ao consolidar — uma só, no repo inteiro.
  - ⛔ **RN numerada por tela ou por fluxo é proibida.** A `px-request` roda **uma vez por tela**: numeração que reinicia em `01` a cada tela produz o mesmo `RN-02` com cinco significados incompatíveis dentro da mesma iniciativa, e o dev não tem como saber qual é qual. O ID passa a apontar para nada, que é pior do que não ter ID.
  - **Antes de criar RN nova, consulte o arquivo da iniciativa.** Se a regra já existe — mesmo enunciada com outras palavras —, **cite o ID** e não redija de novo. Regra transversal reescrita a cada tela é o que faz uma única regra (ex: dark mode) existir com cinco IDs diferentes e divergir sem ninguém notar.
  - O `px-story` e o dev vão **citar** esses IDs; eles não podem consertar um ID que já nasceu colidido.

> **Trava — "sim, é calculado" não é resposta suficiente.** Toda regra derivada precisa da **fórmula escrita** e do **escopo dos dados**, não do reconhecimento de que existe. Registrar *"a prioridade é calculada a partir dos sinais vitais"* é o mesmo que não registrar nada: quem implementa não tem como adivinhar o valor de corte. Para cada item, extraia:
> - **Fórmula literal** — *ex: `espera = agora − chegada`, em minutos completos, recalculada a cada render (não é campo persistido).*
> - **Formatação exata** — *ex: `< 60min` → "Xmin"; `≥ 60min` → "Xh Ymin".*
> - **Escopo/filtro dos dados** — *ex: a fila ativa contém apenas o dia corrente.*
> - **Todo valor de corte (threshold), um por um** — *ex: PAS ≥ 180 → crítico; ≥ 140 → atenção.* Tabela, não prosa.
>
> Se o líder não souber o valor, **não deixe em aberto genérico**: proponha um default numérico concreto e registre como Premissa a validar. Regra derivada sem número é a causa nº 1 de divergência no handoff.

## BLOCO 9b — Estado do dado → variante de UI (obrigatório)
**Decidir:** onde o valor de um campo **troca o componente, o rótulo, o ícone ou a cor**.
**Por que importa:** esta é a classe de regra que mais se perde no handoff, porque não é visível olhando um print — a tela só mostra **um** dos estados. Quem reimplementa lendo a imagem produz um botão fixo onde deveria haver dois. É regra de negócio, não detalhe de implementação.
**Perguntar / extrair — para cada campo de status, flag ou faixa numérica:**
- "Quando o valor muda, **o que muda na tela**?" — componente, rótulo, ícone, cor, habilitado/desabilitado, visível/oculto.
- "Qual o **valor exato** que dispara cada variante?"
- Registrar em **tabela** `estado → variante`, com uma linha por estado e o caso default. *ex:*

| Estado | Rótulo | Variante | Ícone |
|---|---|---|---|
| `em-atendimento` | "Acompanhar" | sólido, tokens `ok` | `monitor_heart` |
| demais | "Ver detalhes" | `ghost` | `info` |

- Cobrir também: **visibilidade por papel/permissão** (elemento que não aparece para certo perfil é regra, com ID), **faixas numéricas que colorem** (ex: espera > 30min → crítico), e **conjuntos de coluna diferentes** quando duas telas reusam o mesmo componente de tabela.
- Cada linha da tabela recebe ID **na mesma convenção do Bloco 9** — `RN-<SIGLA>-<DOMÍNIO>-<NN>`, com o domínio do assunto (uma tabela de variante por status é `RN-VIT-STATUS-…`) — e vira critério de aceite no `px-story`.
- ⛔ **`RN-UI-…` está aposentado.** Esta skill mantinha duas convenções concorrentes (`RN-01` no Bloco 9, `RN-UI-01` aqui) e **nenhuma das duas tinha escopo de iniciativa**. Regra de variante de UI é regra de negócio como qualquer outra: mesmo arquivo, mesma numeração.

> Se nenhuma variante depende de estado nesta tela, escreva **"N/A — nenhum elemento troca por estado do dado"**. Não deixe o bloco em branco.

## BLOCO 10 — Responsividade e acessibilidade
**Decidir:** comportamento nos breakpoints e mínimos de acessibilidade.
**Por que importa:** a validação do dev (Playwright, 99% de fidelidade) cobre todos os breakpoints — precisa estar especificado, não improvisado.
**Perguntar:**
- "No mobile (390–480), o que colapsa, esconde ou vira menu?" — *ex: colunas secundárias somem; ações viram kebab.* Breakpoints do DS: Mobile 390–480 / Tablet 481–1024 / Desktop 1025–1440 / Widescreen >1440. **Tabela nunca vira scroll horizontal no mobile** — colunas secundárias colapsam/somem (regra do Bloco 6).
- "Precisa funcionar por teclado? Tem algo que dependa só de cor?" — *default: sim ao teclado; status sempre com rótulo + cor, nunca só cor.*
- "Modo escuro é necessário?" — *default: seguir o UI KIT do projeto.*

## BLOCO 11 — Fora de escopo, com veredito item a item
**Decidir:** o que essa entrega explicitamente **não** faz — e, em redesign, **o veredito de
cada item numerado da auditoria**.
**Por que importa:** delimitar evita scope creep. Mas lista livre não basta em redesign:
**o que não é citado não vira decisão, vira ausência silenciosa.** Foi assim que 3 ações de
linha, 2 status e 1 coluna do legado sumiram de um redesign sem ninguém decidir nada — o
request escreveu "as 13 do menu Mais Opções" onde a auditoria documentava **16 em dois
níveis**, e o resumo comeu a diferença.

**Perguntar (sempre):**
- "O que a gente NÃO vai fazer agora, de propósito?" — *ex: "exportar pra Excel fica pra depois".*

**11.1 — Portão de cobertura da auditoria (obrigatório quando a tela vem de um `px-audit`)**

Abra a auditoria da tela e percorra **cada item numerado** dela: telas do inventário (B2),
achados de usabilidade (B4), componentes do mapa de lacunas (B5) e itens do backlog (B6).
Cada um recebe **um veredito explícito**, numa tabela — nunca em prosa:

| Item da auditoria | Veredito | Motivo / para onde vai |
|---|---|---|
| `A-B5-07` menu de ações da linha, **16 ações em dois níveis** | Em escopo | As 16, uma a uma, listadas no B5 desta spec |
| `A-B5-11` coluna "Origem do chamado" | Fora de escopo | Dado não existe na API da fase 1. Volta na fase 2 (`PR-14`) |
| `A-B4-03` achado de contraste no cabeçalho | Fora de escopo | É do design system, não desta tela. Vira débito externo |

**Regras deste portão, e as três nasceram do mesmo erro:**

1. **Contagem literal, nunca resumo.** Se a auditoria diz "16 ações em dois níveis", a spec
   escreve **as 16**. "As 13 do menu" é a forma que o buraco assume.
2. **Item sem veredito reprova a Definition of Ready.** Não existe item que "não se aplica"
   sem alguém escrever por quê.
3. **Fora de escopo tem destino.** Fase 2, débito externo, ou decisão de não fazer nunca.
   "Fora de escopo" sozinho é o mesmo que esquecer, só que por escrito.
4. **Pendência aberta sobre o item é insumo obrigatório do veredito.** Antes de concluir
   qualquer coisa sobre uma região da tela, **leia as `PR-*` abertas sobre ela** no
   `decisoes-pendentes.md` da iniciativa (ou nas *Perguntas em aberto* do `PX-PROGRESS.md`).
   Isto não é conselho, é passo: a pergunta é **"existe `PR-*` aberta sobre este item? se sim,
   ela entra no veredito"**. Num redesign recente a resposta certa **já estava escrita** numa
   `PR-*` nossa, e a conferência foi à fonte sem lê-la — concluiu paridade sobre uma capacidade
   que o legado não tem. Pendência não lida é trabalho já pago sendo jogado fora, com o risco
   extra de contradizê-lo.

> Se a tela **não** vem de um `px-audit` (produto novo), escreva **"N/A — tela nova, sem
> auditoria de origem"**. Não deixe o bloco meio preenchido.

## BLOCO 11b — Divergências declaradas do legado (só em redesign)
**Decidir:** onde esta tela **de propósito** faz diferente do produto que ela substitui.
**Por que importa:** num redesign, o default é sempre **o que o legado faz**. Divergir pode
ser certo, e frequentemente é — mas divergir sem declarar é indistinguível de errar. Este
bloco é o que permite ao líder decidir com o custo na mão, em vez de descobrir na revisão.

| # | O legado faz | Aqui faz | Por quê | Quem decidiu / quando |
|---|---|---|---|---|

- Cada linha ganha (ou cita) um **ID de regra** na convenção do Bloco 9, `RN-<SIGLA>-<DOMÍNIO>-<NN>`.
- **Divergência que acrescenta capacidade** (o legado não faz, aqui passa a fazer) vai
  **marcada como tal** — ela muda escopo, não só forma.
- Nenhuma? Escreva **"nenhuma divergência do legado"**. Bloco em branco é ambíguo entre "não
  houve" e "ninguém olhou".

**Trava de origem (o bloco funciona; o que faltava era o insumo).** Este bloco é uma lista
preenchida a partir do que quem escreve **já acredita** — e quem acredita que uma capacidade é
nativa do legado nunca a escreve aqui. Foi assim que a abstenção numa tela de aprovação
atravessou auditoria, spec e revisão como "paridade": o placar do legado **exibia** o resultado
e o enum do domínio o conhecia, mas **nenhuma função do cliente o produzia**. Duas regras
fecham o buraco, e a segunda é a que falhou:

1. **Toda linha de "acrescenta capacidade" cita a evidência da ausência no legado** — arquivo e
   linha da função que não existe, ou da lista de constantes de ação que não a contém. Sem
   evidência, não é declaração: é afirmação.
2. **Todo item que esta spec trata como paridade de AÇÃO ou de ESTADO cita o caminho que o
   produz no legado** — `arquivo:linha` do handler, da função ou da constante que dispara a
   ação, ou da superfície que grava o estado. **Não citou, não é paridade:** é `PROPOSTA` (e
   vira linha deste bloco) ou `NÃO VERIFICADO` (e vira Pergunta em aberto com dono, sem poder
   ser citado como paridade em nenhum artefato seguinte).

> **Fonte de exibição não responde.** Template, diretiva, partial, JSP, componente e árvore de
> DOM dizem o que é **desenhado** — provam que o dado pode chegar do servidor, não que a
> interface sabe gerá-lo. Quem responde é o **controller, o handler ou a constante de ação**.
> **Enum não é capacidade:** o valor existir no enum e ser contado num placar prova que o
> domínio o conhece, não que a interface o cria.
>
> Quando a tela vem de um `px-audit`, os vereditos de capacidade já vêm prontos de lá (bloco
> 2.1 e B5 da auditoria): todo `PROPOSTA` de lá **é linha obrigatória aqui**.

## BLOCO 11c — Divergências declaradas do design system (sempre)
**Decidir:** onde esta tela **de propósito** faz diferente do que o design system manda.
**Por que importa:** este bloco existe porque o 11b funciona e o DS não tinha o equivalente.
Num redesign recente, cinco divergências do legado foram declaradas e **nenhuma virou
defeito**; no mesmo projeto, seis divergências do design system atravessaram `px-request`,
`px-proto` e duas rodadas de `ux-persona` **sem nada apitar** — todas em componentes que
estavam **dentro** do catálogo. O gate ⚠️ protege contra o que não existe no catálogo; este
bloco protege contra o que existe e é usado divergente.

**Conta como divergência do DS, e por isso precisa de linha:**

| Classe | Exemplo real que passou batido |
|---|---|
| **Default trocado** | paginação em 20 por página quando a spec diz 10 |
| **Escala trocada** | escala de itens por página diferente da 10/25/50/100 do DS |
| **Parte omitida** | rodapé sem elipse, sem contagem, ou com o seletor virando texto fixo |
| **Anatomia alterada** | rodapé com a anatomia do variant errado da tabela |
| **Composição à mão** onde existe componente pronto | rodapé montado peça a peça em vez de `TablePagination` |
| **Ícone fora da convenção** | chevron duplo (`ChevronsUpDown`) onde o DS usa o simples |
| **Padrão de ajuda trocado** | tooltip de seção onde a regra pede tooltip por campo |
| **Hierarquia de ação invertida** | ação primária à esquerda no rodapé de um Sheet |

**Formato:**

| # | O DS manda | Aqui faz | Por quê | Quem decidiu / quando |
|---|---|---|---|---|

- **Se não houver nenhuma, escreva literalmente "nenhuma divergência do design system".**
- **Divergência descoberta depois, na revisão do líder, é defeito da cadeia**, não pedido
  novo: volta como correção e o motivo entra aqui retroativamente, para a próxima tela não
  repetir.
- Divergência que na verdade é **defeito do design system** (a spec se contradiz, o
  componente não faz o que a doc diz) não se resolve aqui: vira **débito externo** no
  `PX-PROGRESS`, com o caminho do arquivo no `centralit/shadcn`. Regra de componente nasce no
  repositório do DS; a skill e a spec absorvem.

## BLOCO 12 — Definition of Ready (eco final + trava)
**Fazer:** revise o artefato inteiro e confirme com o líder que **nenhum campo está vazio**. Cada item abaixo é `[x]` (respondido) ou `N/A com motivo`:
- [ ] Propósito e critério de sucesso (B1)
- [ ] Público(s) e prioridade (B2)
- [ ] Entrada/saída da tela + rota (B3)
- [ ] Todos os campos/colunas + origem + volume (B4)
- [ ] Todas as ações + primária + destrutivas + chave de permissão por ação + candidatas a âncora `data-onb` (B5)
- [ ] Variação escolhida (ou "Outro" aprovado) (B6)
- [ ] Os 7 estados definidos, com mensagens (B7)
- [ ] Copy literal (B8)
- [ ] Regras de negócio com ID (B9)
- [ ] Responsivo + acessibilidade (B10)
- [ ] Fora de escopo (B11)
- [ ] **Todo item numerado da auditoria com veredito** — em escopo, ou fora de escopo com motivo e destino (B11.1). Em produto novo, "N/A — tela nova, sem auditoria de origem"
- [ ] **Divergências do legado declaradas** (B11b) — ou "nenhuma", por extenso. Só em redesign
- [ ] **Toda linha de "acrescenta capacidade" com a evidência da ausência no legado** (B11b) — arquivo e linha da função que não existe ou da lista de constantes que não a contém
- [ ] **Toda paridade de ação ou de estado com o caminho que a produz no legado citado** (B11b) — sem citação não é paridade: é `PROPOSTA` ou `NÃO VERIFICADO`
- [ ] **`PR-*` abertas sobre as regiões desta tela lidas antes dos vereditos** (B11.1) — ou "nenhuma pendência aberta", por extenso
- [ ] **Divergências do design system declaradas** (B11c) — ou "nenhuma divergência do design system", por extenso
- [ ] Premissas registradas (tudo que foi "não sei" + default)
- [ ] Copy sem travessão (— / –) (B8)
- [ ] Copy sem caixa alta total (B8)

Eco final: um resumo de 5–8 linhas do que será construído. O líder confirma. Só então o artefato está *ready*.

## Onde salvar

`planning/<iniciativa>/requests/<slug-da-tela>.md`

## Encadeamento

> Ao fechar, **atualize o checkpoint** `planning/<iniciativa>/PX-PROGRESS.md` (ver "Checkpoint de progresso" no `px-protocol.md`): marque a spec desta tela como feita (com o caminho do artefato), aponte a `px-story` da mesma tela em *Próximo passo*, e sincronize a variação escolhida / gate ⚠️ aprovado → *Decisões travadas* e pendências → *Perguntas em aberto*.

Ao fechar (e só com a Definition of Ready completa): "Quer gerar o protótipo visual desta tela via `px-proto`?" — o proto usa esta spec para renderizar a tela com os tokens reais do UI KIT. O PX valida visualmente, aprova, e só então vai para `px-story`.

## Relação com o fluxo

```
px-kickoff  →  px-request  →  px-proto (validação visual)  →  px-story  →  px-handoff → dev
               ^ você está aqui (a cada tela/componente)
```
