---
name: px-handoff
description: Skill de FECHAMENTO da cadeia PX. Monta o pacote de handoff pro dev a partir das histórias já ready, num formato único que serve a qualquer stack — a stack, a arquitetura e o processo de entrega são decisão da engenharia. O pacote leva tokens como delta sobre o @cit (CSS e JSON), uma spec por tela e por componente (estrutura, medidas, comportamento, estados, pop-ups, textos), medidas e imagens de referência GERADAS por script do preview da versão aprovada, dados de exemplo da API, histórias de negócio (BDD), regras de negócio, personas e flows, e um registro de lacunas para o dev devolver o que a spec não respondeu. O protótipo navegável viaja ao lado, só para sentir o fluxo; o código do protótipo pode ir como consulta opcional, nunca como entrega. Oferece dois modelos de entrega, Tradicional (branch órfã) e Novo (branch de UX ux/ui, com o histórico na descrição do MR), e recomenda um depois de analisar o repo do dev. Use ao fechar um lote de telas prontas pra levar pro dev — "fechar o handoff", "preparar a entrega pro dev", "empacotar pro desenvolvimento", "qual sprint essa entrega entra", "finalizar o fluxo".
compatibility: claude-code
metadata:
  audience: px-ux
  workflow: handoff
---

# px-handoff — o fechamento da cadeia (entrega pro dev)

## Roteiro rápido

Cada passo é detalhado nos blocos abaixo. `<skill>` é a pasta desta skill; os scripts rodam de dentro do sandbox.

```bash
# 0. preview da versão aprovada
npm run build:standalone && cp dist-standalone/index.html <clone da ux/ui>/preview/proto.html
# 1. tokens (delta sobre o @cit)
node <skill>/scripts/gerar-tokens.mjs <@cit>/registry/cit/theme/brands.css src/index.css handoff-ux/tokens --produto <slug>
git -C <@cit> rev-parse --short HEAD > handoff-ux/tokens/cit.version
# 2. lista de estados (de templates/estados.exemplo.json) em planning/<iniciativa>/handoff/estados.json, e então:
node <skill>/scripts/referencias.mjs dados    planning/<iniciativa>/handoff/estados.json handoff-ux/dados
node <skill>/scripts/referencias.mjs capturar planning/<iniciativa>/handoff/estados.json handoff-ux/referencia
node <skill>/scripts/referencias.mjs textos   planning/<iniciativa>/handoff/estados.json handoff-ux/textos
node <skill>/scripts/referencias.mjs icones   planning/<iniciativa>/handoff/estados.json handoff-ux/assets/icones
# 3. medidas, um medidas-<tela>.json por tela (com "cit" e "larguras")
node <skill>/scripts/referencias.mjs medir planning/<iniciativa>/handoff/medidas-<tela>.json handoff-ux/medidas/<tela>.md
# 4. specs (templates/tela.md, componente.md), COMECE-AQUI, mapa de telas, lacunas, handoff.md
# 5. coerência: o que a spec escrita afirma contra o que foi gerado
node <skill>/scripts/coerencia.mjs handoff-ux --estados planning/<iniciativa>/handoff/estados.json --papel <chave do papel no storage> --cit <@cit>/registry/cit/theme/brands.css
# 6. portão de especificação (com bash) e GATE
```

Esta skill **fecha** o ciclo de uma entrega: pega as histórias que já estão *ready* (saíram do `px-story`) e monta o **pacote de handoff** que o dev vai consumir — a especificação visual e de comportamento de cada tela, as referências, as histórias, as regras de negócio, as personas e os flows, organizados por fluxo.

## A fronteira: a UX diz o quê, a engenharia decide o como

> **Por que esta skill mudou (1.29.0).** Até a 1.28.0, quando o dev usava React com shadcn, o pacote levava o **código** do protótipo para copiar. No CIT Contracts isso virou ruído: o handoff passou a carregar roteador, bibliotecas, estrutura de pastas e critérios de engenharia, decisões que não são da UX. A engenharia (Dener, Robson, 2026-11-25) pediu um DS e um handoff que funcionem em **qualquer** stack, e o parecer "Fronteiras do Design System" fixou o limite. Este formato foi testado na Vitrine: um dev sem contexto implementou a tela de Catálogo em HTML puro a partir do pacote e chegou entre 0,2% e 4% de diferença visual da versão aprovada.

| Da UX (vai no pacote) | Da engenharia (nunca vai no pacote) |
|---|---|
| Identidade visual, tokens, componentes do DS a usar | Stack, framework, bibliotecas, roteamento |
| Layout, medidas, estados, pop-ups, textos, comportamento | Estrutura de arquivos, módulos, integração com o back |
| Regras de negócio e critérios de aceite | Testes, ferramentas, branches do produto, Definition of Done |
| Personas e jornadas a validar | Como automatizar a validação |
| — | Manutenção do código |

O handoff **descreve a intenção** ("ao enviar, a análise roda em segundo plano e o resultado aparece nesta área quando pronto") e **nunca prescreve a técnica** (WebSocket, polling, rota, hook). Quando o comportamento depende de uma decisão técnica, a spec diz o que o usuário vê em cada momento e deixa o como para o dev.

### A perda conhecida, e como ela é reduzida

Sem o código, o dev **reconstrói** a tela em vez de copiar. Isso custa fidelidade (no teste, até 4%) e abre lacunas: o que a spec não diz, o dev decide (no teste, 15 decisões em uma tela). Três práticas, todas obrigatórias, reduzem essa perda:

1. **Gerar, não escrever.** Tokens, medidas e imagens de referência saem por script do **preview da versão aprovada** (`scripts/`), nunca de página avulsa nem de memória. No primeiro teste da Vitrine, a spec foi escrita a partir de uma página desatualizada e o dev implementou um modal que a regra de negócio proíbe. Spec e protótipo divergirem é a falha mais cara deste formato.
2. **Lacuna é parte do processo, e o que é de produto quem responde é o PX.** O pacote leva `lacunas.md`, e cada linha tem um **Tipo** que diz se o dev trava ou segue:
   - **Trava, chama o PX:** *regra de negócio ou dado* (o que conta num KPI, de onde vem um sinal, opções fixas ou derivadas, formato do erro) e *comportamento ou texto* (para onde leva, o que abre, o que aparece em cada estado, o que está escrito). A resposta muda a informação que o usuário vê, o que ele pode fazer ou o texto que ele lê. O dev segura aquele ponto, segue com o que não depende dele e chama o PX; o PX responde (o PX é o dono do produto), registra e corrige na origem.
   - **Segue e anota:** *visual coberto pelo @cit ou pela referência* (atraso do tooltip, toast, sombra, layout no mobile) e *montagem ou defeito do pacote* (token que quebra o tema, nome de ícone, mock curto). O dev resolve pelo @cit e pela imagem, ou como achar melhor na stack dele, e anota para a UX corrigir a origem.
   Na dúvida entre os dois, trava. A linha fecha quando a correção chega à branch de UX. **Por que esta divisão:** nas duas rodadas do teste da Vitrine (2026-11-24), o dev apontou 30 lacunas: 14 eram de regra, dado, comportamento ou texto, e 16 de visual ou montagem. Uma das 14 (RN-VIT-CAD-01, "tela própria, não modal", contra uma spec que descrevia modal) virou implementação que a regra proíbe, porque o dev decidiu sozinho. Conte os tipos a cada entrega: lacuna "visual" que precisou ser refeita era de comportamento, e o critério se ajusta. As primeiras entregas de um produto têm mais lacunas; elas caem quando as respostas viram spec.
3. **Código como consulta, opcional.** Se o PX e a engenharia combinarem, o código do protótipo vai em `consulta/`, **fora** do pacote, rotulado como "não é entrega, não é exigência de stack". Serve a um time que já usa o @cit em React e quer ver como uma tela foi montada. Nunca é o contrato: o contrato é a spec.

**Contrato de entrega:** o dev recebe um pacote **self-contained** (nada aponta para fora dele):
- **Tokens** (`tokens/`): o commit do @cit usado e o delta do produto, em CSS e JSON (W3C Design Tokens). O JSON do @cit vem pronto em `registry/cit/theme/tokens.json` (decisão 22): copie o da versão usada, não regere à mão.
- **Textos** (`textos/<estado>.yml`): a árvore de acessibilidade de cada estado, gerada do preview, com todo texto visível e o papel e nome de cada controle (botão, aba, campo, tooltip, toast). É de onde o dev copia textos e nomes, sem redigitar da imagem.
- **Specs de tela e de componente** (`telas/`, `componentes/`), a partir dos modelos `templates/tela.md` e `templates/componente.md`, com as **medidas geradas** em `medidas/`.
- **`interacoes.md`:** os componentes do @cit usados, cada um com o link da ficha no espaço do Design System @cit no ARK (a seção **Especificação** da ficha traz anatomia, medidas e cores por estado, para quem não usa o @cit), mais tooltip, toast, foco e tema. Não copie as medidas da ficha para o pacote: aponte para ela, com a versão do @cit.
- **Referências** (`referencia/*.png`): um PNG por estado, largura e tema, gerado do preview.
- **Dados de exemplo** (`dados/*.json`): respostas da API no formato que a tela espera, sem dado pessoal. São uma **proposta de contrato**: o dev valida na análise dos requisitos e decide o formato técnico; o que a tela mostra (campos, quando faltam, estados) é decisão do PX. O `handoff.md` diz isso com essas palavras. *Por quê:* na reunião de 2026-12-16 a engenharia apontou que o mock decide estrutura de dados sem passar pelo dev.
- **Histórias de negócio** por fluxo (`stories/`, BDD + CA + estados).
- **Personas de usabilidade** (`personas/`, só quando houve rodada) — quem julgou a tela e com que régua, no estado em que foram usadas (com os ajustes de contexto do projeto aplicados). Os critérios de usabilidade dos CA nasceram delas; entregar o critério sem a persona é entregar a regra sem a razão, e a primeira "simplificação" de implementação desfaz o que ela protegia.
- **Flows de validação** (`flows/`, só quando há jornada registrada) — a jornada multi-tela como o público real a percorre, em ações de interface. É o roteiro para conferir a travessia entre telas, que o BDD tela a tela não cobre. Como automatizar é decisão da engenharia.
- **Regras de negócio** — um **único** `regras-negocio.md` na **raiz do pacote**, com todas as RNs da entrega numeradas `RN-<SIGLA>-<DOMÍNIO>-<NN>`. As RNs NÃO podem ficar só no request interno, e também não podem ser **reescritas por fluxo** (ver BLOCO 1).
- **Specs referenciadas** por qualquer história (ex.: spec de aba/componente) — copiadas para dentro do fluxo.
- **`COMECE-AQUI.md`** (de `templates/comece-aqui.md`): o que tem no pacote, como montar os tokens, os combinados e como devolver lacunas.
- **`lacunas.md`** (de `templates/lacunas.md`), com as linhas abertas de entregas anteriores.
- **`mapa-de-telas.md`:** uma linha por tela, `# | ID | Fluxo | Tela | Spec | História | Depende de`. Sem rota e sem arquivo de código: onde a tela vive no produto é decisão do dev.
- **`ferramentas/cit-css-puro.mjs`**, cópia de `scripts/`, para stacks sem Tailwind gerarem o CSS do @cit só com variáveis.

**Ao lado do pacote**, nunca dentro: `preview/proto.html` (protótipo navegável, para sentir o fluxo) e, se combinado, `consulta/`.

Ela **não desenha tela** (isso é `px-request`/`px-story`): fecha o ciclo, gera a especificação a partir do que foi aprovado, monta o pacote e (quando há repo do dev) executa o push.

### Sem acesso ao repo do dev: é impedimento, não é formato de entrega

**O que acontece na prática quando não se diz isto:** em 2026-09-21 uma UX sem acesso ao GitLab mandou o protótipo e as histórias por chat e pediu ao dev que subisse por ela. O que viajou foi um HTML de 4,7 MB, que é o build, enquanto o pacote podia ser montado no repo do PX. A entrega chegou sem versão, sem branch e sem procedência, e ninguém consegue dizer depois qual versão foi implementada. Ela não errou: a cadeia só conhecia "tem repo" e "não tem repo", e a `px-preview` dizia que HTML se manda por Teams.

**A regra:** falta de acesso é **impedimento a destravar**, com dono e data, nunca um canal alternativo de entrega.

1. **Registre como impedimento** no `handoff.md`, em *Perguntas em aberto*, com dono (quem concede o acesso) e a data do pedido. Acesso é ticket, não workaround.
2. **Monte o pacote completo do mesmo jeito**, em `handoff-ux/`, com `procedencia.md` e todos os portões. O pacote não muda porque o canal está travado.
3. **Enquanto o acesso não sai**, se a entrega não pode esperar, o pacote vai **inteiro e compactado** (`handoff-ux/` + `preview/`), com o `handoff.md` dentro, por um canal que aceite arquivo. Nunca um arquivo solto, nunca só o HTML, nunca o pacote sem o `procedencia.md`.
4. **Quem sobe registra o que subiu.** Se outra pessoa faz o push por você, o commit cita o rótulo da entrega e o `procedencia.md` viaja junto. Sem isso, a rastreabilidade morre no ato.
5. **A pendência de acesso não fecha sozinha.** Ela sai do `handoff.md` quando o acesso existir e o push for feito por quem produziu o pacote.

⛔ **O que nunca é aceitável:** mandar o protótipo por chat porque o repo está fora de alcance. O canal travado não muda o formato: o dev continua precisando do pacote inteiro, e o HTML sozinho não é especificação.


**Público desta skill:** o líder UX/PX. Seja direto: monte o pacote a partir do que já existe, pergunte só o que muda a decisão, confirme e feche.

Contexto inicial via slash: `$ARGUMENTS` (rótulo da entrega, lista de fluxos, ou restrições — ex.: "sem gitlab ainda, só organizar as pastas"). Se vazio, pergunte qual é a entrega sendo fechada.

## Prompting

Segue `Skill Prompting Conventions` do `CLAUDE.md`. Estruturada pra decisões enumeráveis; livre pra nota de release. Toda decisão traz o porquê + default recomendado; eco antes de despachar.


## Pré-requisito (checar antes de montar)

- **Produto novo: rodada de definição técnica feita.** O handoff para desenvolvimento de um produto novo só sai depois que a engenharia definiu a stack e a arquitetura (combinado em 2026-12-16). Isso trava só o handoff: descoberta, protótipo e histórias nunca esperam por ela. Sem a rodada, avise o PX e ofereça entregar como "pacote de descoberta", sem branch no repositório do dev.
- **POC de handoff na stack do produto:** quando o PX e a engenharia combinaram que a interface vai construída na stack do produto, numa branch para o dev juntar, esta skill não se aplica. O roteiro desse POC está fora dela, até o resultado virar regra.
- **Histórias ready, só onde o comportamento é novo ou mudou:** já passaram pelo `px-story` (BDD *ready*). Se alguma ainda está em `px-request`, avise que o handoff nasce incompleto e ofereça fechar a `px-story` faltante antes. Tela que já existe no produto e só recebe o DS ou um ajuste visual **não pede história** (pergunta 5).
- **Preview da versão aprovada:** o sandbox builda (`npm run build` verde) e gera o single-file (`npm run build:standalone`). É dele que saem as referências e as medidas. Se o protótipo não tem um jeito de mostrar cada estado (carregando, erro, vazio, sem permissão), crie o simulador na **demo** (`src/proto/`, ex.: `?sim=lento|vazio|500`) antes de gerar: estado sem referência é estado que o dev vai inventar.
- **`playwright` no sandbox** (para `scripts/referencias.mjs`). `pngjs` e `pixelmatch` só se for usar o `conferir`.
- **História desatualizada em relação ao preview:** o preview aprovado vence. Reescreva a história como `vN · <label>` (cada linha afirma só o que o preview faz hoje), registre no "Histórico de versões" o que mudou e por quê, e ponha a divergência na descrição do MR. Se a mudança alterou uma regra de negócio, a decisão é do PX, como dono do produto: decida antes de reescrever e registre a decisão na descrição do MR. Enquanto não houver decisão, é Pergunta em aberto, nunca reescrita silenciosa.
- **Não dá para rebuildar o preview agora** (simulador de estado faltando, dado pessoal no fixture): o estado sem referência entra na spec descrito em texto, marcado **"sem referência nesta entrega"**, e vira Pergunta em aberto com dono. Nunca desenhe a referência à mão.
- **Preview recebido pronto, sem o sandbox:** a procedência sai do `procedencia.md` da entrega de onde o preview veio; se não houver, `Procedência: NÃO AUDITÁVEL`, com dono.
- **Repositório do @cit** acessível (clone local), para o `brands.css` que o `gerar-tokens.mjs` compara.
- **Delta automático:** compare com a última entrega aceita na branch de UX (`git diff <tag-anterior>..origin/ux/ui -- handoff-ux/` e as histórias *ready* ainda não entregues) para montar o delta desta leva. O PX confirma o que entra.

**Perguntas obrigatórias antes de montar o pacote (`AskUserQuestion`).** As respostas de 1, 2 e 4 não mudam de uma entrega para outra: **leia-as do `planning/<iniciativa>/handoff/fechamento.md` da entrega anterior ou do `PX-PROGRESS.md`** e só mostre no eco final. Pergunte apenas na primeira entrega, ou quando o PX disser que algo mudou. Junte as que restarem numa rodada só (até 4 por chamada):
> 1. "Já existe o repositório oficial do dev para receber a entrega, e você consegue escrever nele?" (três respostas, não duas)
>    **Sim, existe e eu alcanço** → peça o caminho local/URL; o push roda no BLOCO 7.
>    **Não existe ainda** → organize o pacote **localmente** em `handoff-ux/` na raiz do projeto atual e **pule o push** (fica pendente para quando o repo existir). Registre isso no `planning/<iniciativa>/handoff/fechamento.md`.
>    **Existe, mas eu não tenho acesso** → ver "Sem acesso ao repo" acima. ⛔ **Não improvise o canal.**
> 2. "Além do repo do dev, este projeto também mantém um repositório CENTRAL do PX (um monorepo/núcleo onde vivem produto, planning e docs de várias iniciativas)?"
>    **Sim** → ao final deste handoff, ofereça rodar `px-sync` pra espelhar o estado completo de trabalho nesse repo central. **É um destino independente do handoff**: o pacote reduzido (aqui) vai pro dev; o espelho completo (`px-sync`) vai pro núcleo — um não substitui o outro, e não bloqueia o push do BLOCO 7.
>    **Não** → seguir só com o destino dev; não oferecer `px-sync` no fechamento.
> 3. **Modelo de entrega: Tradicional ou Novo.** Não pergunte no escuro: analise o repo do dev primeiro (ver "Modelo de entrega" abaixo), apresente a evidência e a recomendação, e só então peça a escolha com `AskUserQuestion`, a recomendada primeiro.
> 4. **Código para consulta:** "A engenharia deste produto combinou receber o código do protótipo como consulta opcional?" Padrão recomendado: **Não**. Só **Sim** quando a engenharia pediu, e o combinado vai escrito no `planning/<iniciativa>/handoff/fechamento.md` (quem pediu, data). A resposta não muda nada dentro do pacote.
> 5. **Para cada tela da entrega: "Esta tela já existe no produto?"** Leia primeiro o campo `Tipo` do `px-request` de cada tela (`tela nova` ou `refazer tela existente`) e o registro da `px-change`, quando o ajuste veio por ela. Pergunte só as telas sem esse registro, todas numa pergunta (ou por grupo, quando o PX disser que todas estão no mesmo caso):
>    **Não, é nova** → precisa de história *ready* com BDD completo, como sempre.
>    **Sim, e muda comportamento ou regra** → a história de negócio **existente** é atualizada (`vN · <label>`), nunca duplicada. Se o produto não tem história escrita dessa tela, a `px-story` escreve **só o que muda**.
>    **Sim, só aplicação do DS ou ajuste visual** → **sem história nova.** O comportamento é o que o produto já faz, e as histórias de negócio continuam as dele. A tela entra com spec, referências e medidas; no `mapa-de-telas.md` a coluna História diz `existente, sem mudança de comportamento`, e o `handoff.md` declara isso com a lista das telas. Se no caminho aparecer uma mudança de comportamento (um estado que o produto não tinha, um texto que muda o que o usuário entende), a tela passa para a resposta de cima.
>    **Por que importa:** na primeira aplicação em telas existentes (2026-12-01), a skill pediu BDD para telas que só recebiam o DS e criou uma segunda história de negócio para o que o produto já fazia. Duas histórias para o mesmo comportamento divergem na primeira correção, e o dev não sabe qual vale.

### Modelo de entrega: Tradicional ou Novo (decidir antes do BLOCO 1)

Estamos em adequação: os dois modelos valem, e a escolha é por repo.

| | **Handoff Tradicional** (branch órfã) | **Handoff Novo** (branch de UX `ux/ui`) |
|---|---|---|
| Branch | Uma branch órfã nova por entrega, `ux/<label>` | Uma branch `ux/entrega-<label>` tirada da branch de UX `ux/ui`, MR de volta, tag depois do merge |
| Pasta | `handoff-ux/<label>/` (a versão no nome) | `handoff-ux/` estável, atualizada no lugar |
| Preview | `preview/<label>-proto.html` | `preview/proto.html` (nome fixo) |
| O que mudou | O dev compara as duas pastas | Descrição do MR + diff entre tags (o Git é o histórico) |
| Custo para o dev | Relê o pacote inteiro a cada entrega | Lê só o diff |

**Analise o repo do dev antes de recomendar** (só leitura, sem checkout no repo dele):
```
git ls-remote --heads origin 'ux/*'
git ls-remote --tags origin
```
Para cada `ux/*`: `git rev-list --max-parents=0 origin/ux/<x>` (se não tem base comum com a branch do produto, é órfã) e `git ls-tree --name-only origin/ux/<x> handoff-ux/` (pasta com a versão no nome ou estável). No repo do dev, `git grep -n "handoff-ux/"` mostra se algum script, CI ou doc dele depende do caminho antigo.

| O que a análise mostra | Recomendação |
|---|---|
| A branch de UX `ux/ui` já existe | **Novo.** Custo zero: siga a branch de UX |
| Nenhuma branch `ux/*` (primeira entrega neste repo) | **Novo.** Custo baixo: a branch de UX nasce nesta entrega |
| Entregas órfãs anteriores, e nenhum sinal de custo abaixo | **Novo**, migrando: a branch de UX nasce da última órfã (ver BLOCO 7) |
| Entregas órfãs anteriores **e** qualquer sinal de custo | **Tradicional**, e registre a migração como pendência com dono |

**Sinais de custo** (basta um):
- uma entrega órfã ainda está sendo consumida pelo dev agora, ou a entrega anterior não foi aplicada;
- o dev não conhece ou não aceitou receber por MR, ou o PX não tem permissão para criar branch `ux/*` e abrir MR no repo dele;
- script, CI ou documentação do dev depende do caminho `handoff-ux/<label>/` (o `git grep` acima);
- a entrega precisa sair agora e a migração (montar a branch de UX, converter a pasta) não cabe no prazo.

Apresente ao PX: as branches `ux/*` encontradas (órfãs ou da branch de UX), o padrão da pasta, os sinais de custo encontrados e a recomendação. Registre a escolha e a evidência no `planning/<iniciativa>/handoff/fechamento.md`.

> ⛔ **Handoff Novo: chamar o líder de UX (Diogo Queiroz) é obrigatório** enquanto o repo não tem uma entrega aceita pela branch de UX, ou seja, na criação ou na migração da branch de UX e na primeira entrega por ela. Antes do primeiro push, **pare** e peça ao PX que chame o Diogo para acompanhar. O push só segue depois que o PX confirmar, e a confirmação vai no `planning/<iniciativa>/handoff/fechamento.md` (`Acompanhamento: Diogo Queiroz, <data>`). A partir da segunda entrega aceita pela branch de UX no mesmo repo, não é mais obrigatório.

---


---

# Os blocos do handoff

> Não é entrevista de descoberta (isso já foi feito). É **consolidação**: puxe do que existe, gere o que é mecânico, sanitize, confirme, carimbe. Avance na ordem. Registre no template `templates/px-handoff.md`.

## BLOCO 1 — Escopo da entrega (o que entra nesta leva)
**Decidir:** quais histórias prontas vão neste handoff — e o que viaja junto de cada uma.
**Por que importa:** uma leva pode ter mais histórias do que o dev integra num sprint. E uma história sem as RNs e specs que ela cita chega incompleta.
**Fazer:**
- Varrer as histórias *ready* ainda não entregues. Apresentar a lista ao PX e confirmar quais entram. Excluir histórias **obsoletas/tombstoned** (telas mortas).
- Marque o que **fica pra depois** (e por quê) — vira a próxima leva.
- **Para CADA fluxo que entra, o pacote leva:**
  - a **história** (`stories/<historia>.md`), nova ou atualizada. Tela existente só com DS ou ajuste visual não leva história (pergunta 5): leva spec, referências e medidas, e a declaração no `handoff.md`;
  - as **regras de negócio** — extraídas da seção "Regras de negócio" dos requests de origem, **sanitizadas** (ver BLOCO 7), e consolidadas num **único `regras-negocio.md` na raiz do pacote**. Sem isso o dev fica com os CA mas sem a fonte das regras;
    - ⛔ **Uma RN tem um enunciado só, num lugar só.** Se o pacote tiver um `regras-negocio.md` por fluxo com o texto da regra repetido, a mesma regra passa a existir em N versões que divergem na primeira correção — e a mesma numeração local (`RN-02` em cinco fluxos) aponta para cinco regras diferentes. Foi o que aconteceu na Vitrine: "dark mode" com **5 IDs distintos** e o lifecycle de status escrito por extenso em 3 histórias.
    - **Proximidade por fluxo é opcional e só como índice:** se o fluxo tiver um `regras-negocio.md`, ele lista **apenas os IDs** que aquele fluxo usa, com uma linha de resumo e ponteiro para o arquivo da raiz. Nunca o enunciado completo;
  - toda **spec referenciada** pela história (ex.: "ver `spec-da-aba.md`") — copiada para o fluxo e sanitizada.
- **Uma vez por pacote (não por fluxo): as personas de usabilidade.** Copiar para `personas/` cada persona que percorreu algum fluxo desta leva, no **estado em que foi usada**, e montar o índice `personas/personas.md` a partir de `templates/personas.md`.
  - **Como descobrir quais foram:** os relatórios em `e2e/reports/<flow-slug>__<persona-slug>.md` nomeiam o par fluxo × persona. A persona custom vive em `e2e/personas/<slug>.md`; a bundled, em `templates/persona-<slug>.md` da `ux-persona`.
  - **A customização é parte do artefato.** Persona bundled que foi ajustada ao contexto do projeto viaja **com o ajuste aplicado no arquivo** e com o ajuste **declarado** no índice (o que mudou e o que no produto/público exigiu). Persona usada sem ajuste: escrever "usada sem ajuste". Diferença não declarada vira uma régua que só existe na cabeça de quem rodou.
  - **O relatório NÃO entra** — diário e diagnóstico são material interno. Entra a persona, o que ela encontrou e onde isso virou CA.
  - **Nenhum fluxo desta leva passou por `ux-persona`** → escrever isso no `handoff.md` (seção 4), com o motivo, **sem criar a pasta**: pasta que só diz que está vazia é peso morto para o dev. **Ausência declarada é diferente de ausência silenciosa:** sem a linha, o dev não distingue "não foi validado com persona" de "esqueceram de mandar".
- **Uma vez por pacote: os flows de validação.** Copiar para `flows/` cada `e2e/flows/<slug>.md` que cobre uma jornada das telas desta leva. Persona e flow são um par — a persona diz *com que régua*, o flow diz *que travessia*; entregar um sem o outro deixa a revalidação incompleta.
  - **O flow é o roteiro de conferência da jornada.** Ele é escrito em ações de interface, nunca rota, e cada passo já carrega o ponto de verificação observável. Não peça ao dev que reconstitua a jornada a partir de N arquivos de BDD tela a tela: o BDD cobre um comportamento por vez, o flow cobre a travessia — e é entre telas que o defeito de fluxo aparece.
  - **Sanitizar os ponteiros do flow** (ver BLOCO 7): "Telas envolvidas" aponta pra `planning/<projeto>/stories/<slug>.md` e o `origem:` do frontmatter aponta pras px-story. Dentro do pacote, os dois viram `../<fluxo>/stories/<historia>.md`.
  - **Jornada que cruza tela fora desta leva** → mantenha o flow inteiro e **marque o passo** como "tela não entregue nesta leva". Cortar o passo faz a jornada mentir; deixar sem marca faz o dev procurar tela que não existe.
  - **Nenhum flow registrado** (telas isoladas, sem jornada multi-tela) → declarar no `handoff.md`, sem criar a pasta.
- **Uma vez por pacote: os tours de onboarding.** Copiar `planning/<iniciativa>/tours/tours.md` para `tours/tours.md` e descrever cada passo pelo elemento da tela (o mesmo nome usado na spec), não pelo seletor do protótipo. Nenhum tour gerado nesta leva (declare no `handoff.md`, sem pasta) → a **declaração disso**, com motivo (mesma regra de personas e flows).
- **Recorte dev-facing vs. interno:** aplicar o `templates/handoff-manifest.md`. Entram também **decisões de produto canônicas** (`decisoes/*.md`) e **mapa de permissões/triggers** (`rbac-*.md`) quando existirem. Ficam de fora **os arquivos** de checkpoint (`PX-PROGRESS`), prompts de continuidade, discovery/auditoria, épicos e requests **como arquivos** — mas o **conteúdo essencial** deles (RNs, specs referenciadas) é extraído para os `.md` do pacote. Se a iniciativa tiver muitos `.md` internos, gravar/atualizar `planning/<iniciativa>/HANDOFF-MANIFEST.md` e confirmar o recorte com o PX.


## BLOCO 2 — Carimbo da entrega (o "quando/qual versão")
**Decidir:** o rótulo desta entrega.
- **Handoff Novo:** nomeia a branch `ux/entrega-<label>`, o título do MR e a tag anotada depois do merge. **Nunca o nome da pasta:** `handoff-ux/` é estável, e é isso que deixa o diff entre entregas mostrar só o que mudou.
- **Handoff Tradicional:** nomeia a branch órfã `ux/<label>`, a pasta `handoff-ux/<label>/` e o `preview/<label>-proto.html`.
**Fazer (`AskUserQuestion` para o rótulo):**
- Aceita **`semana-<NN>`** (ex.: `semana-41`), com sufixo quando a semana tem mais de uma entrega (`semana-41.consulta-servidor`), **ou** **`v<N>`** quando o time versiona por entrega.
- Use o rótulo que o PX indicar; se ele já disse no contexto inicial, não repergunte.


## BLOCO 3 — Gerar a especificação (do preview, nunca de memória)

**Por que importa:** é aqui que o formato ganha ou perde fidelidade. Tudo o que pode ser medido é **gerado por script** a partir do preview desta entrega; só o que é intenção (comportamento, regra, texto) é escrito. Spec escrita à mão a partir de página avulsa foi o que fez o primeiro teste da Vitrine errar.

**Fazer, nesta ordem (rodar os scripts de dentro do sandbox, que tem o `playwright`):**

1. **Build do preview:** `npm run build:standalone` e copiar o single-file para `preview/proto.html`. É a única fonte das etapas seguintes.
2. **Tokens:**
   ```bash
   node <skill>/scripts/gerar-tokens.mjs <repo do @cit>/registry/cit/theme/brands.css src/index.css handoff-ux/tokens --produto <slug> [--brand centralit]
   git -C <repo do @cit> rev-parse --short HEAD > handoff-ux/tokens/cit.version
   ```
   Saem `<slug>.css` e `<slug>.tokens.json` só com o que difere do @cit. Token novo (que não existe no DS) aparece marcado: confirme com o PX que é intencional.
3. **Referências:** copie `templates/estados.exemplo.json` para `planning/<iniciativa>/handoff/estados.json` e liste **todo** estado de toda tela da leva (a tabela de estados de `templates/tela.md` diz quais: carregando, erro, vazio, default por papel, sem permissão, tablet, celular, escuro, hover/foco/tooltip dos componentes do produto, diálogos e toasts). Depois:
   ```bash
   node <skill>/scripts/referencias.mjs capturar planning/<iniciativa>/handoff/estados.json handoff-ux/referencia
   ```
   O comando sai com erro se algum estado falhar; não entregue com estado faltando. Regras da lista de estados:
   - **Seletores pelo que o usuário vê** (`button:Novo Produto`, `rotulo:Buscar produto`, `texto:Nenhum produto`). Classe, id e `data-*` são recusados pelo script: são do código do protótipo e não existem na stack do dev, e a mesma lista precisa servir para conferir a implementação dele. Recorte de card ou painel: o alvo pelo nome mais `"subir": "cartao"`.
   - **`confirmar` em todo estado com ação** (menu aberto, diálogo, tooltip, aba): o seletor que prova que o estado está na tela. Sem ele, uma captura errada sai marcada como certa.
   - **`substituir` com todo dado real** (nome, e-mail, cliente) que aparece no preview. O script troca na página antes de capturar e nos dados exportados, para imagem e JSON mostrarem o mesmo texto de exemplo. O comando `dados` avisa quando ainda sobra e-mail que parece real.
   - **Recapturar um estado só:** `--so <nome>`.
4. **Medidas:** um `medidas.json` por tela (peças com seletor), e
   ```bash
   node <skill>/scripts/referencias.mjs medir planning/<iniciativa>/handoff/medidas-<tela>.json handoff-ux/medidas/<tela>.md
   ```
   **Toda peça que a spec descreve tem medida**: se a spec fala do quadrado do ícone, das miniaturas, do número do KPI ou do tooltip, essa peça está no `medidas.json` (o tooltip com `"antes"` que o abre). Ponha `"larguras": [375, 768, 1024, 1280, 1440]` para sair a tabela de tamanho por largura (banner, grade com `"colunas": true`, painéis laterais): é o que responde "o que acontece entre 1024 e 1279". Ponha `"cit": "<repo do @cit>/registry/cit/theme/brands.css"` no `medidas.json`: assim um valor igual ao do @cit sai com o nome do token (`--sh-flat (@cit)`) mesmo quando o preview não declara a variável. Para medir hover, foco ou menu aberto, use `"antes"` como no `estados.json`. Cada valor sai com o token correspondente; cor com opacidade sai como `--success a 15%`. A coluna "Elemento medido" mostra o que o seletor pegou: confira, porque `texto:Ativo` também acha "Ativos". `⚠ sem token` é **defeito do protótipo**: corrija no sandbox e gere de novo, ou aceite em `"aceitos"` do `medidas.json` (`"<valor>": "<motivo e dono>"`), que sai como `⚠ aceito` e passa no portão. Quando dois tokens têm o mesmo valor (`--card ou --popover`), escolha na spec o que tem o papel certo. O comando sai com erro se uma peça não for encontrada ou sobrar valor sem token.
5. **Specs:**
   - **A casca do portal primeiro:** `telas/casca.md` com cabeçalho, menu (inclusive o de celular aberto e os itens por papel), banner, logo e rodapé, com referências próprias. Tudo o que aparece em toda tela fica aqui, e o banner, o logo e as imagens de marca vão em `assets/`. Na primeira simulação, a casca ficou fora do pacote e o topo de toda tela nunca fechou a tolerância.
   - **Ícones:** a spec diz o nome Lucide de **cada** ícone que aparece (inclusive o de cada item de lista, como o de cada produto) e de onde ele vem. Se o dado traz outra coisa (emoji, código), a spec diz como mapear. Os SVGs usados vão em `assets/icones/<nome>.svg`, para quem não tem o pacote do Lucide, gerados por
     ```bash
     node <skill>/scripts/referencias.mjs icones planning/<iniciativa>/handoff/estados.json handoff-ux/assets/icones
     ```
     que lista os ícones de cada estado e grava os SVGs a partir do `lucide-react` do sandbox (ou de `"lucide"` no `estados.json`), resolvendo os nomes antigos.
   - **O que aparece e está fora da leva** (abas sem conteúdo especificado, itens de menu sem tela, links para outros módulos): a spec diz o que a tela mostra no lugar (o link vai para onde, a aba fica desabilitada ou mostra o quê). Na segunda simulação, 4 das 28 lacunas eram isso.
   - Uma `telas/<tela>.md` por tela (de `templates/tela.md`) e uma `componentes/<componente>.md` por componente do produto que não existe no @cit (de `templates/componente.md`). As medidas vêm de `medidas/`, os estados apontam para `referencia/`, as regras citam IDs de RN. Componente do @cit não ganha spec: entra em `interacoes.md` com as medidas, para quem não usa o @cit em React.
6. **Textos:** `node <skill>/scripts/referencias.mjs textos planning/<iniciativa>/handoff/estados.json handoff-ux/textos` grava a árvore de acessibilidade de cada estado. Tooltip, toast e diálogo só entram se houver um estado com eles abertos: crie esses estados na lista. A spec cita textos curtos; os completos o dev tira de `textos/`.
7. **Dados, exportados e nunca escritos à mão:** liste em `estados.json` → `"dados"` o arquivo de fixture que o preview usa (`"fixture"`) ou a URL (`"url"`, quando o mock intercepta `fetch`), e rode
   ```bash
   node <skill>/scripts/referencias.mjs dados planning/<iniciativa>/handoff/estados.json handoff-ux/dados
   ```
   Assim os dados de exemplo são os mesmos que geraram as referências, com as mesmas substituições. **Um campo, um valor:** o comando avisa quando o mesmo campo tem valores diferentes dentro do mesmo item (na Vitrine, o produto aparecia na raiz, em `dados` e em `detalhe`, com versão, selo de IA e tagline diferentes). Reconcilie no fixture antes de exportar; se não puder, a spec diz qual valor a tela mostra. A spec também diz **qual campo identifica** cada item na navegação (ex.: o produto abre pelo `matrizId`). JSON escrito à mão divergiu das imagens na primeira simulação (versão, PM, selo de IA) e virou 6 das 21 lacunas do dev. Toda entidade que aparece numa referência precisa estar nos dados (o detalhe de **cada** produto mostrado, não só de um).
8. **Coerência, por script:** a spec é a única parte escrita à mão, e é onde o pacote se contradiz. Na terceira simulação, 6 das 29 lacunas do dev eram a spec dizendo uma coisa e as imagens e os textos mostrando outra ("Novo Produto" que "não aparece" mas está na referência, botão "desabilitado" que a imagem mostra ativo, nome acessível diferente, ícone citado e ausente). Rode
   ```bash
   node <skill>/scripts/coerencia.mjs handoff-ux --estados planning/<iniciativa>/handoff/estados.json --papel <chave do papel> --cit <@cit>/registry/cit/theme/brands.css
   ```
   Ele confere: todo texto entre aspas da spec existe nos `textos/` (e avisa "..." × "…"); "não aparece" e "desabilitado" contra os estados que a spec cita; "Quem vê o quê" contra os estados de cada papel; nome acessível citado contra o nome real do controle; ícone citado contra `assets/icones/`; números do `handoff.md` contra os arquivos; tokens citados contra o @cit e o styleguide; travessão vindo do protótipo. Texto entre aspas que não é da tela vai entre «». Cada ✖ se resolve corrigindo a spec ou o protótipo, nunca o texto gerado à mão. Quando a decisão desta entrega difere da imagem (o botão que fica para a próxima leva), gere a referência sem ele ou descreva a exceção sem contradizer a imagem.
9. **Conferência cruzada:** releia cada spec contra o preview aberto, estado por estado. Texto, ordem e comportamento da spec batem com o que o preview mostra? Divergência é corrigida na spec (se o preview é o aprovado) ou vira Pergunta em aberto.
10. **Regras de uso dos componentes:** cada spec ganha a seção "Componentes e fichas", uma linha por componente da tela: o componente, a ficha que vale para ele (`docs/design-system/fichas/<nome>.md` no @cit, ou a fonte que o `fichas/README.md` indica), a decisão do PX nos pontos "A decidir pela UX" de que a tela dependeu, e a divergência declarada no Passo 4b do `px-proto` (ou "nenhuma"). Tire do inventário do Passo 1b e do Passo 4b; não escreva de memória. **Por que importa:** o dev não usa as skills PX. Sem essa seção, ele recebe a tela sem saber que a regra de cada componente existe e onde está, e uma stack diferente reimplementa o componente sem ela.

**Opcional, mas recomendado na primeira entrega de um produto:** peça a alguém (ou a um subagente sem contexto) para implementar uma tela só com o pacote e rode `referencias.mjs conferir referencia/ <capturas dele>`. As lacunas que aparecerem vão para `lacunas.md` já respondidas. Foi assim que a Vitrine fechou 15 lacunas antes da entrega.

## BLOCO 4 — Definition of Done do pacote (checklist interna — não vai no pacote do dev)
**Por que importa:** a régua que o PX usa pra confirmar que o pacote está completo *antes* de fechar. É a DoD **da UX**; a da engenharia é da engenharia e não entra no pacote.
**Verificar antes de avançar:**
- [ ] **`procedencia.md` presente na raiz do pacote** (ver abaixo). Sem ele o pacote não sai.
- [ ] `tokens/cit.version`, `<slug>.css` e `<slug>.tokens.json` gerados nesta entrega (não copiados da anterior).
- [ ] Toda tela da leva tem `telas/<tela>.md`, e todo estado da tabela de estados tem o PNG em `referencia/`.
- [ ] Todo componente do produto que não existe no @cit tem `componentes/<componente>.md`.
- [ ] `medidas/` gerado nesta entrega, sem `⚠ sem token` (cada exceção em `aceitos`, com dono).
- [ ] `coerencia.mjs` verde (saída colada no `fechamento.md`).
- [ ] `textos/` gerado nesta entrega, com um estado para cada tooltip, toast e diálogo que a spec cita.
- [ ] Toda peça descrita na spec medida em `medidas/`, com a tabela por largura.
- [ ] `dados/` exportado pelo comando `dados`, sem aviso de campo com valores diferentes (ou a spec diz qual vale), com toda entidade que aparece nas referências e sem dado pessoal (nem nas imagens).
- [ ] `telas/casca.md` e `assets/` com banner, logo e os SVGs dos ícones usados.
- [ ] `estados.json` sem seletor de código do protótipo e com `confirmar` em todo estado com ação.
- [ ] Nenhum código no pacote: sem `.tsx`, `.ts`, `.jsx`, `import`, nome de arquivo do sandbox, rota de URL ou nome de biblioteca exigida (a não ser o @cit e o Lucide, que são do DS).
- [ ] `COMECE-AQUI.md`, `lacunas.md` (com as linhas abertas trazidas da entrega anterior) e `ferramentas/cit-css-puro.mjs` presentes.
- [ ] `preview/proto.html` fora do pacote; `consulta/` só se a pergunta 4 foi Sim, com o README de "não é entrega".
- [ ] Histórias com BDD completo (feliz + vazio + erro + permissão) em toda tela nova ou com mudança de comportamento; tela existente só com DS ou ajuste visual sem história nova, marcada no `mapa-de-telas.md` e declarada no `handoff.md`.
- [ ] **`personas/`** com cada persona usada e o índice `personas.md`, **ou** a declaração de que nenhuma rodou, com motivo, no `handoff.md` (sem pasta vazia).
- [ ] **`flows/`** com cada jornada desta leva, ponteiros sanitizados e passo de tela não entregue marcado, **ou** a declaração no `handoff.md`, sem pasta.
- [ ] **`tours/`** com `tours.md`, **ou** a declaração no `handoff.md`, sem pasta.
- [ ] `regras-negocio.md` **único, na raiz do pacote**, com todas as RNs em `RN-<SIGLA>-<DOMÍNIO>-<NN>`. Índice por fluxo, se houver, cita só IDs.
- [ ] Toda spec referenciada por uma história está incluída no pacote.
- [ ] **Conferência de completude executada** — nenhuma decisão ou história citada ficou fora (ver abaixo).
- [ ] Nomes de arquivo sem prefixos numéricos **e a ordem expressa no `mapa-de-telas.md`**, com o motivo da ordem em prosa logo abaixo da tabela. Número em nome de arquivo envelhece na primeira história que entra no meio; ordem sem lugar nenhum deixa o dev sem saber por onde começar.
- [ ] Critérios de aceite em **ordem crescente** dentro de cada história. **Reordenar sem renumerar:** o identificador é referenciado pelos cenários BDD e pelas regras de negócio.
- [ ] Copy sem travessão (— / –) e sem caixa alta total nas specs, nas histórias e no preview.

### Procedência — `procedencia.md` (obrigatório em todo pacote)

**Por que importa:** este portão tem mais de 40 itens e, até a 1.14.0, **nenhum** verificava de onde a base veio. Todos conferem a coerência *interna* do pacote — refs mortas, IDs de RN, lint de copy, nomes de arquivo. Um pacote construído inteiramente fora do padrão passa em todos eles. Foi assim que meses de entrega saíram sobre componentes do shadcn público em vez do registry da casa, sem que nada apitasse: o dev recebia regra de negócio correta, visual divergente e uma `anatomia-visual.md` que afirmava a procedência errada de cada valor.

O `procedencia.md` é a linha que torna isso **detectável na entrega** e **auditável depois**. Sem ele, quando um problema visual aparece três sprints à frente, não existe forma de saber sobre qual base aquele pacote foi construído.

**Conteúdo (todos os campos preenchidos com valor real, nunca "atual" nem "última"):**

| Campo | Origem | Exemplo |
|---|---|---|
| Commit da base | `git rev-parse --short HEAD` no sandbox | `a1b3f9c` |
| Data da base | `git log -1 --format=%cd HEAD` | `2026-08-14` |
| Distância do `main` | `git log --oneline HEAD..ds-upstream/main | wc -l` | `7 commits atrás` |
| Registry | Alcançado no `px-proto` Passo 3A? | `@cit — alcançado` |
| Componentes | Instalados via `@cit/*`? Listar os que não | `todos via registry` |
| Versão das skills | `.claude/skills/.px-skills-version` | `1.14.0` |
| Tokens | `tokens/cit.version` + o delta gerado de `src/index.css` | `delta de 14 tokens sobre @cit 7376281` |

**Origem dos dados:** o `px-proto` apura no Passo 3A e registra no `PX-PROGRESS`. Aqui você **transcreve e valida**, não investiga do zero.

**Estados que bloqueiam a saída:**
- ⛔ **Procedência indeterminável** (sandbox sem `ds-upstream`, nem o nome antigo `boilerplate-upstream`) → declare `Procedência: NÃO AUDITÁVEL` **em destaque no `handoff.md`**, com dono, e avise o líder. Não omita: um pacote sem procedência que não se declara é indistinguível de um pacote conforme.
- ⛔ **Componente instalado fora do registry** → listar quais. O dev precisa saber exatamente onde as medidas não seguem o @cit.
- ⛔ **Valor sem token em `medidas/`** (`⚠ sem token`) → corrigir no protótipo e gerar de novo, ou registrar como Pergunta em aberto com dono.

**Base velha não bloqueia** — só precisa estar escrita. A distância do `main` é informação para o dev, não veto.


### Conferência de completude do pacote (trava)

**Por que importa:** na semana-33, três artefatos citados pelas specs (duas decisões e uma história) **não entraram no pacote**. Regra documentada que não é entregue equivale a regra inexistente — e o defeito reaparece como se fosse falha do dev.

**Fazer:** comparar a lista de `decisoes/` e `stories/` da **origem** (planning) com a do **pacote**, arquivo por arquivo. Cada ausência precisa de justificativa explícita. Divergência não justificada **bloqueia** a entrega.


## BLOCO 5 — Fronteiras de integração (onde acaba o mock, começa o real)
**Fazer:**
- Consolide as `⚑ Boundary` das histórias: cada dependência de API/low-code/storage/terceiro, com o que precisa ser substituído.
- Sem dependência → "Nenhuma — opera sobre dados já mockados/carregados."

## BLOCO 6 — Perguntas em aberto (confirmar com o PX antes de enviar)
**Fazer (`AskUserQuestion` para cada item):**
- Para cada pendência: **"Isso já tem resposta ou dono confirmado?"**
  - **Tem resposta** → resolve inline. **Tem dono sem resposta** → entra com `dono: <nome>`. **Sem dono e sem resposta** → **não envia**; bloqueia até resolver ou descartar.
- Sem pendências → omitir a seção.


## BLOCO 7 — Fechar: sanitizar, montar, confirmar e despachar

**Fazer, nesta ordem:**

1. **Sanitizar TUDO que entra no pacote** (cópias de stories, RNs extraídas, specs referenciadas, personas copiadas). Passo não-negociável — é o que separa "pacote self-contained" de "pacote com links quebrados":
   - **Referências mortas:** nenhum caminho para `planning/`, `src/`, `epics/`, `requests/` que não exista **dentro do pacote**. Reescrever para caminho relativo ao pacote (`../regras-negocio.md`, `../telas/<tela>.md`, `../<spec>.md`) ou remover a linha. Verificação: `grep -r` por `planning/`, `src/proto`, `epics/` no pacote deve dar **zero**.
   - **Terminologia superada:** substituir termos que mudaram pela nomenclatura canônica atual do produto (ex.: papéis antigos → papéis atuais; rótulos de status renomeados). Verificação: `grep` pelos termos antigos = zero.
   - **Copy:** sem travessão (— / –) e sem caixa alta total.
   - **Persona custom:** o campo `origem:` do frontmatter aponta pra `publico-alvo.md#<público>`, que não viaja no pacote. Reescrever pro público por extenso (`origem: público "auditor externo", levantado no kickoff`) — ref morta em persona quebra pelo mesmo motivo que ref morta em história.
   - **Flow:** a seção "Telas envolvidas" e o `origem:` do frontmatter apontam pra `planning/<projeto>/stories/<slug>.md`. Reescrever pra `../<fluxo>/stories/<historia>.md`. Os ponteiros de passo (`ver BDD: <cenário> em <story>`) idem. Tela que não entrou nesta leva: **não** apague o passo, marque-o.
   - **Specs:** nenhum nome de arquivo do sandbox (`src/...`, `*.tsx`), nenhuma rota de URL, nenhum `data-slot`/seletor. A spec descreve a tela pelo que o usuário vê.
2. **Preview:** o `proto.html` viaja com as fixtures dentro. Se elas têm dado pessoal (nome, e-mail, cliente), troque nas fixtures do sandbox pelo mesmo texto do `substituir` e gere o preview de novo, para preview, referências e dados mostrarem a mesma coisa. Sem como rebuildar agora: Pergunta em aberto com dono, e o README do preview avisa que ele contém dado real de uso interno. `preview/proto.html` (gerado no BLOCO 3) e `preview/README.md` dizendo, nesta ordem: abre com dois cliques; serve para sentir o fluxo e os estados; a especificação é o pacote; não é código.
3. **Consulta (só se a pergunta 4 foi Sim):** copie `src/<produto>/` para `consulta/<produto>/` com um `consulta/README.md`: "Código do protótipo, só para consulta. Não é entrega, não é exigência de stack nem de estrutura. Em qualquer divergência, vale a spec em `handoff-ux/`."
4. **Montar** o `handoff.md` (template), o `COMECE-AQUI.md`, o `mapa-de-telas.md` e o `lacunas.md` (linhas abertas da entrega anterior + as respondidas nesta).
5. **Reconciliar doc:** COMECE-AQUI e handoff.md descrevem o conteúdo **real** do pacote.
6. Passar pelo **PORTÃO** e pelo **GATE** — só avança se tudo verde.
7. Apresentar o eco final ao líder e aguardar aceite explícito.
8. **Despachar (condicional ao repo do dev):**
   - **Sem repo do dev** → o pacote já está organizado em `handoff-ux/` na raiz do projeto; **não há push**. Mostrar a árvore final e registrar no `handoff.md` que o push fica pendente.
   - **Repo existe, sem acesso** → seguir "Sem acesso ao repo do dev". **Não** despachar por chat.
   - **Com repo do dev, Handoff Tradicional (branch órfã)** → montar `handoff-ux/<label>/` e `preview/<label>-proto.html` **na raiz do repo do dev**, mostrar a árvore, e push numa branch órfã nova:
     ```
     git checkout --orphan ux/<label>
     git rm -rf .
     git add handoff-ux/<label>/ preview/
     git commit -m "ux(<label>): handoff <resumo>"
     git push origin ux/<label>
     ```
     No `COMECE-AQUI.md`, diga ao dev como ver o que mudou desde a entrega anterior: `git diff --stat origin/ux/<anterior>:handoff-ux/<anterior>/ origin/ux/<label>:handoff-ux/<label>/`. Confirmar o push com o hash. **Push só com o aceite explícito do PX.**
   - **Com repo do dev, Handoff Novo (branch de UX `ux/ui`)** → a branch de UX é separada do produto (só `handoff-ux/`, `preview/` e, se combinado, `consulta/`); o dev leva cada entrega para o código dele. O histórico é o do Git: **não há `CHANGELOG.md` nem `entregas/`**, porque um registro escrito à mão diverge do que o commit mostra (decisão de 2026-11-25). **Na criação ou migração da branch de UX e na primeira entrega por ela, o Diogo acompanha** (ver "Modelo de entrega").
     - **Branch de UX ainda não existe, sem entregas anteriores:** crie `ux/ui` **uma única vez**, sem o histórico do produto.
       ```
       git switch --orphan ux/ui
       ```
     - **Branch de UX ainda não existe, com entregas órfãs anteriores (migração):** a branch de UX nasce da **última órfã**, para não perder o que o dev já recebeu. No primeiro commit, a pasta perde a versão no nome (`git mv handoff-ux/<última>/* handoff-ux/`) e o preview ganha o nome fixo; marque essa base com a tag `<última>`. As órfãs antigas ficam intocadas.
       ```
       git switch -c ux/ui origin/ux/<última>
       ```
     - **Branch de UX com o formato antigo (código em `handoff-ux/`):** na primeira entrega neste formato, um commit próprio remove `<produto>/`, `proto/`, `index.css`, `ui-kit.md`, `pre-requisitos.md`, `CHANGELOG.md` e `entregas/`, com o motivo na mensagem, e outro acrescenta a especificação. A descrição do MR explica a mudança de formato ao dev.
     - **Toda entrega:** uma branch `ux/entrega-<label>`, tirada do **merge mais recente** da branch de UX, nunca de outra branch de entrega.
       ```
       git fetch origin
       git switch -c ux/entrega-<label> origin/ux/ui
       ```
     - **Atualize no lugar:** a especificação gerada por cima de `handoff-ux/`, e `preview/proto.html`.
     - **Commits por assunto**, cada um com `git add` e `git commit` na mesma chamada: tokens · referências e medidas · specs de tela e componente · **remoções** (commit próprio, com o motivo) · histórias e regras · documentação do pacote. A mensagem de cada commit diz o que mudou e por quê: é o histórico que o dev vai ler.
     - **Push com o MR para a branch de UX**, com a descrição montada de `templates/mr-descricao.md` (Novo · Alterado · Removido · Lacunas respondidas · Perguntas em aberto · `git diff --stat origin/ux/ui...HEAD`). O push leva uma linha; a descrição longa fica num arquivo para o PX colar.
       ```
       git push -u origin ux/entrega-<label> -o merge_request.create -o merge_request.target=ux/ui -o merge_request.title="ux(<label>): <resumo>"
       ```
     - **Depois do merge:** tag anotada com o rótulo, no commit do merge.
       ```
       git tag -a <label> <commit-do-merge> -m "<label>: <resumo>"
       git push origin <label>
       ```
     Confirmar cada passo com o hash. **Push, MR e tag só com o aceite explícito do PX, a cada vez.** Quem aprova o MR é a engenharia.
   - **Se a pergunta 2 confirmou repo central** → depois de despachar, oferecer rodar `px-sync`. Não é o mesmo push: `px-sync` sobe produto + `planning/` + `docs/` inteiros no `main` do repo central, fast-forward e gated.

**Estrutura da branch de UX `ux/ui` (pasta estável, igual em toda entrega):**
```
preview/
├── README.md                # "abre com dois cliques; serve para sentir o fluxo; a especificação é o pacote"
└── proto.html               # nome fixo; single-file do sandbox, todas as telas por hash
consulta/                    # SÓ se combinado com a engenharia: código do protótipo, "não é entrega"
handoff-ux/                  # nunca leva a versão no nome
    ├── COMECE-AQUI.md       # o que tem aqui, montar os tokens, combinados, lacunas
    ├── handoff.md           # o retrato da entrega atual
    ├── procedencia.md
    ├── mapa-de-telas.md     # # | ID | Fluxo | Tela | Spec | História | Depende de
    ├── lacunas.md           # o que a spec não respondeu, e a resposta
    ├── tokens/              # cit.version, <produto>.css, <produto>.tokens.json (gerados)
    ├── telas/<tela>.md      # uma spec por tela
    ├── componentes/<x>.md   # componentes do produto que não existem no @cit
    ├── medidas/<tela>.md    # gerado: medida real + token de cada valor
    ├── interacoes.md        # componentes do @cit usados, tooltip, toast, foco, tema
    ├── referencia/*.png     # gerado: um por estado, largura e tema
    ├── dados/*.json         # respostas de exemplo da API
    ├── assets/              # imagens e ícones de marca
    ├── ferramentas/         # cit-css-puro.mjs
    ├── regras-negocio.md    # ÚNICO, na raiz: todas as RNs da entrega
    ├── personas/            # personas.md + <persona-slug>.md
    ├── flows/<jornada>.md   # ações de interface, ponteiros reescritos pro pacote
    ├── tours/tours.md       # onboarding guiado (px-tour)
    └── <fluxo>/
        ├── stories/<historia>.md
        ├── regras-negocio.md        # OPCIONAL: só a lista de IDs usados neste fluxo
        └── <spec-referenciada>.md   # quando a história referenciar
```

**No Handoff Tradicional**, o mesmo conteúdo vai dentro de `handoff-ux/<label>/` e o preview se chama `preview/<label>-proto.html`; não há tag.

**Histórias e specs versionadas no lugar.** No topo: `**Versão:** vN · <label> · **Status:** <status>`; no fim, "Histórico de versões". Trecho que a entrega tornou falso é **reescrito no lugar**, marcado com `(vN)`, e o texto antigo vai só para o histórico. Cada linha afirma só o que o protótipo aprovado faz hoje.

## PORTÃO EXECUTÁVEL — o pacote não sai se um destes falhar

> Presença de arquivo não é verificação. Um pacote já saiu com uma tela que não compilava e ficou cinco dias registrado como verde, porque nada foi executado.

Antes do portão, a coerência (BLOCO 3, passo 8) tem de estar verde. No sandbox, antes de gerar (o preview precisa estar são):

```bash
npm run lint:spacing      # grid de 8px
npm run lint:travessao    # travessão em copy visível
npm run lint:caixa-alta   # caixa alta total
npm run lint:tipografia   # escala de tipografia e altura de controle
npm run build             # o preview builda
```

Dentro da pasta do pacote, o **portão de especificação**. Rode com `bash` (cole num arquivo e `bash portao.sh`): no zsh, padrão do macOS, a expansão de `*` quebra o bloco.

```bash
# portão de especificação — rodar dentro de handoff-ux/
( f=0
  # 1. nenhum código nem detalhe de implementação no pacote
  n=$(find . -type f \( -name "*.tsx" -o -name "*.ts" -o -name "*.jsx" -o -name "*.vue" \) | wc -l)
  [ "$n" -eq 0 ] || { echo "✖ $n arquivo(s) de código no pacote"; f=1; }
  grep -rlE 'from "@/|src/(proto|components)|data-slot=|\.tsx\b' --include='*.md' . && { echo "✖ spec citando código do sandbox"; f=1; }
  grep -rlE '/url:|#/[a-z]' textos 2>/dev/null && { echo "✖ textos com rota: gere de novo com referencias.mjs textos"; f=1; }
  # 2. tokens gerados
  for x in tokens/cit.version tokens/*.css tokens/*.tokens.json; do [ -s "$x" ] || { echo "✖ falta $x"; f=1; }; done
  # 3. toda referência citada nas specs existe
  for r in $(grep -rhoE '[a-z0-9-]+\.png' telas componentes | sort -u); do
    [ -f "referencia/$r" ] || [ -n "$(find assets -name "$r" 2>/dev/null)" ] || { echo "✖ referência citada e ausente: $r"; f=1; }; done
  # 4. medidas sem valor solto
  grep -l "⚠ sem token" medidas/*.md 2>/dev/null && { echo "✖ medidas com valor sem token (corrigir ou aceitar com dono em \"aceitos\")"; f=1; }
  grep -l "✖ não encontrado" medidas/*.md 2>/dev/null && { echo "✖ medidas com peça não encontrada"; f=1; }
  # 6. dado pessoal nos dados de exemplo
  grep -rhoE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}' dados 2>/dev/null | grep -v exemplo | sort -u | grep . && { echo "✖ e-mail que parece real em dados/"; f=1; }
  # 7. casca e ícones
  [ -f telas/casca.md ] || { echo "✖ falta telas/casca.md"; f=1; }
  [ -n "$(ls textos/*.yml 2>/dev/null)" ] || { echo "✖ falta textos/ (referencias.mjs textos)"; f=1; }
  for d in personas flows tours; do [ -d "$d" ] && [ -z "$(find "$d" -name '*.md' -size +300c)" ] && { echo "✖ $d/ só com declaração de ausência: declare no handoff.md e apague a pasta"; f=1; }; done
  # 5. hex solto nas specs
  grep -rnoE '#[0-9a-fA-F]{6}\b' telas componentes interacoes.md && { echo "✖ cor em hex na spec: use o token"; f=1; }
  [ "$f" -eq 0 ] && echo "✔ portão de especificação" || exit 1 )
```

E a ordem dos critérios de aceite:

```bash
# ordem dos critérios de aceite — rodar dentro da pasta do pacote
( falhas=0
  for f in $(find . -path "*/stories/*.md"); do
    # só as definições (linha de tabela, item ou título que começa com CA-NN), não as menções no texto
    seq=$(grep -oE '^(\| *|- \*\*|#+ )CA-[0-9]+' "$f" | grep -oE '[0-9]+$' | awk '!v[$0]++' | tr '\n' ' ')
    ord=$(echo "$seq" | tr ' ' '\n' | grep -v '^$' | sort -n | tr '\n' ' ')
    [ "$seq" = "$ord" ] || { echo "FORA DE ORDEM: $f"; falhas=$((falhas + 1)); }
  done
  [ "$falhas" -eq 0 ] || { echo "✖ $falhas história(s) com CA fora de ordem"; exit 1; }
  echo "✔ CA em ordem em todas as histórias" )
```

O `exit` está dentro de parênteses de propósito: o bloco é feito para ser colado
num terminal e precisa devolver código de saída sem derrubar a sessão de quem colou.

## GATE — Barreira de saída (verificar antes do eco final)

**Qualquer item com ✗ bloqueia** — resolver ou declarar como Pergunta em aberto com dono.

**Procedência**
- [ ] `procedencia.md` na **raiz do pacote**, com os 7 campos preenchidos com valor real
- [ ] Commit e data da base são valores concretos — `grep -E "atual|última|latest|TBD|<" procedencia.md` = **zero**
- [ ] Registry `@cit` declarado como alcançado **ou** a exceção listada componente a componente
- [ ] Se a procedência é indeterminável: `Procedência: NÃO AUDITÁVEL` **em destaque no `handoff.md`**, com dono

**Gerado, não escrito**
- [ ] `coerencia.mjs` sem ✖: spec, textos, ícones, tokens e números batem
- [ ] `tokens/`, `referencia/` e `medidas/` gerados pelos scripts **nesta entrega**, a partir do `preview/proto.html` que vai junto
- [ ] Conferência cruzada spec × preview feita, estado por estado (BLOCO 3, passos 8 e 9)

**Self-contained**
- [ ] `grep` por caminhos internos (`planning/`, `epics/`, `requests/`, `src/`) no pacote = **zero**
- [ ] `grep` pelos termos de terminologia superada = **zero**
- [ ] Toda spec referenciada por uma história está **incluída** no pacote
- [ ] `regras-negocio.md` **único, na raiz do pacote**, sem ID repetido para regras diferentes nem regra repetida com IDs diferentes
- [ ] COMECE-AQUI e handoff.md batem com o conteúdo real

**Fronteira**
- [ ] **Portão de especificação** verde: nenhum código, nenhuma rota, nenhum seletor no pacote
- [ ] Nenhuma exigência de engenharia no pacote: biblioteca além do @cit e do Lucide, ferramenta de teste, branch do produto, cobertura, DoD de engenharia
- [ ] Comportamento que depende de técnica descrito como intenção (o que o usuário vê), não como solução
- [ ] `consulta/` só com o combinado registrado no `planning/<iniciativa>/handoff/fechamento.md`, fora de `handoff-ux/`, com o README de "não é entrega"

**Pacote**
- [ ] `handoff.md` sem campos `<placeholder>` vazios
- [ ] **Modelo de entrega** registrado no `planning/<iniciativa>/handoff/fechamento.md` com a evidência da análise do repo e a recomendação
- [ ] **Só no Handoff Novo, na criação ou migração da branch de UX e na primeira entrega por ela:** `Acompanhamento: Diogo Queiroz, <data>` no `planning/<iniciativa>/handoff/fechamento.md`
- [ ] **Só no Handoff Novo:** a branch `ux/entrega-<label>` saiu de `origin/ux/ui` no merge mais recente; nenhuma pasta com a versão no nome; a descrição do MR (de `templates/mr-descricao.md`) com o `git diff --stat`; remoções em commit próprio, com motivo
- [ ] Histórias e specs tocadas com `Versão: vN · <label>` no topo e a linha nova no "Histórico de versões"

**Histórias**
- [ ] BDD completo (feliz + vazio + erro + permissão) em cada história
- [ ] Nenhuma história duplicando o comportamento de tela que já existe no produto (pergunta 5)
- [ ] Rastreabilidade história ↔ tela no `mapa-de-telas.md`
- [ ] Nenhuma story técnica interna do PX — apenas histórias de negócio

**O que nunca deve sair como arquivo** (ver `templates/handoff-manifest.md`)
- [ ] Nenhum código do protótipo dentro de `handoff-ux/` e nenhuma config de build
- [ ] Nenhum artefato interno: checkpoint (`PX-PROGRESS`), prompt de continuidade, discovery/auditoria, épicos, requests, scratchpad, memória, os `estados.json`/`medidas-*.json` de geração
- [ ] Nenhum **relatório de walkthrough** (`e2e/reports/*.md`)

**O que deve entrar**
- [ ] `personas/`, `flows/` e `tours/` quando existem; quando não, a declaração no `handoff.md`, sem pasta vazia. **Ausência silenciosa reprova**
- [ ] Decisões de produto canônicas (`decisoes/*.md`) e mapa de permissões (`rbac-*.md`) quando existirem
- [ ] `lacunas.md` com as linhas abertas da entrega anterior

## Eco final

Antes de fechar, repita em 3–4 linhas: *"Handoff **<label>**: **N** histórias em **M** fluxos, **T** telas especificadas com **R** referências e **K** componentes do produto; tokens: **D** diferenças sobre o @cit `<commit>`; medidas sem token: **<0 | N com dono>**; **P** personas, **J** jornadas, **O** tours **<ou: ausência declarada>**; **L** lacunas respondidas e **A** abertas; **X** fronteiras de integração. Pacote self-contained, sem código. Base: **<commit> de <data>, <N> commits atrás do main | ⚠️ NÃO AUDITÁVEL>**. Consulta: **<não | sim, combinado com <quem>>**. Perguntas em aberto: `<N ou nenhuma>`. **<Handoff Novo: branch `ux/entrega-<label>` com MR para `ux/ui`, tag depois do merge, acompanhado por <Diogo | não obrigatório> | Handoff Tradicional: branch órfã `ux/<label>`, motivo: <sinal de custo> | Sem repo ainda: organizado localmente, push pendente>**. **<Repo central: rodar px-sync em seguida | Sem repo central>** — confirma?"*. Só então feche.

## Onde salvar

**Interno, fora do pacote:** `planning/<iniciativa>/handoff/fechamento.md`, com o que é processo da UX e não serve a quem implementa: a análise do repo e o modelo de entrega escolhido, o acompanhamento do Diogo, o combinado sobre `consulta/`, a saída do portão e do GATE e o eco final. O `handoff.md` do pacote fica só com o que o dev usa: escopo, onde está cada coisa, fronteiras de integração e perguntas em aberto.

**Handoff Novo:** `handoff-ux/handoff.md` na branch de UX `ux/ui`; o resumo da entrega na descrição do MR. **Handoff Tradicional:** `handoff-ux/<label>/handoff.md`. Os arquivos de geração (`estados.json`, `medidas-*.json`) ficam em `planning/<iniciativa>/handoff/`, para a próxima entrega rodar de novo.

## Regras

- **A UX diz o quê, a engenharia decide o como.** Nada no pacote escolhe stack, biblioteca, rota, estrutura, teste ou processo de entrega. Se uma frase da spec só faz sentido numa stack, ela está errada.
- **Gerado, não escrito.** Tokens, medidas e referências saem dos scripts, do preview da versão aprovada. Spec à mão a partir de página avulsa é o defeito mais caro deste formato.
- **O DS vence o protótipo.** Onde os dois divergem, a spec segue o @cit e o desvio do protótipo vira correção na origem.
- **Lacuna de produto volta como resposta do PX.** Regra, dado, comportamento e texto travam: o dev chama o PX, que responde, registra em `lacunas.md` e corrige na origem. Visual coberto pelo @cit ou pela referência e montagem seguem e são anotados. Regra de negócio nunca é decidida pelo dev. A mesma lacuna duas vezes é falha do processo, não do dev.
- **Código só como consulta, e só combinado.** Fora do pacote, com o aviso de que não é entrega. Nunca é o contrato.
- **Nada sai sem o portão executável passar.** Presença de arquivo não é verificação.
- **Nada sai sem procedência.** Se a procedência não é apurável, ela é **declarada como não apurável**.
- **Pacote self-contained.** Nenhuma referência a caminho fora do pacote.
- **Critério de usabilidade viaja com quem o julgou, e com a jornada em que foi julgado.** Personas e flows entram no pacote como par; o relatório da rodada fica de fora.
- **RNs e specs referenciadas viajam junto**, extraídas do interno e sanitizadas.
- **Terminologia canônica.** Termos superados são substituídos na sanitização.
- **Histórico no Git.** Na branch de UX, o que mudou está nos commits e na descrição do MR; não existe changelog paralelo.
- **Push condicional, no modelo escolhido.** Sem repo do dev, organiza localmente. Com repo, Novo ou Tradicional conforme a análise; depois que a branch de UX existe, toda entrega vai por ela.
- **Falta de acesso é impedimento, não canal.**
- **Não desenha tela** e **não inventa boundary.** O que faltar vira Pergunta em aberto com dono.
- **Nunca executa o push sem aceite explícito do PX.** Quem aprova o MR é a engenharia.
- **`handoff-ux/` sempre na raiz e sempre com o mesmo nome.**

## Relação com o fluxo

```
                            ┌─→ dev (especificação independente de stack + preview)   [Novo: ux/entrega-<label> → MR na branch de UX ux/ui → tag | Tradicional: branch órfã ux/<label>]
px-request → px-story → px-handoff ─┤                     ↑ lacunas.md volta para a UX
                            └─→ px-sync → repo CENTRAL do PX     [espelho completo, main fast-forward]
                            ^ você está aqui
```
