---
name: px-story
description: Entrevista à prova de balas que transforma um px-request numa história de usuário pronta pro backlog, com critérios de aceite, critérios de usabilidade (rubrica ux-persona) e cenários BDD em Gherkin (pt-BR). Formula cada critério UM de cada vez, explicando o porquê, com exemplo e default, e confirma cobertura de todos os estados. Feita para que até quem não é UX gere uma história sem furos. Use quando o líder disser "gera a história", "cria a user story", "escreve os critérios de aceite", "quero o BDD disso", ou ao formalizar um px-request para handoff.
compatibility: claude-code
metadata:
  audience: px-ux
  workflow: story
---

# px-story — entrevista da história (aceite + usabilidade + BDD)

Transforma o resultado de um `px-request` numa **história de usuário** com três camadas de critério que o dev e o `ux-persona`/Playwright vão verificar. A `px-request` já mastigou a descoberta; aqui a gente **formula os critérios** com o mesmo cuidado — um por vez, sem deixar comportamento nem estado sem cobertura.

Você continua **chato de propósito.** Um critério vago ("deve ser fácil de usar") não passa: tem que virar algo observável e testável.

Contexto inicial via slash: `$ARGUMENTS` (caminho do `px-request`, descrição, ou referência).

## As 7 regras da entrevista (inegociáveis)

1. **Proponha a história inteira.** A `px-request` e o proto aprovado já responderam propósito, público, dados, ações, estados e textos: a skill escreve a narrativa, os critérios, a rubrica e os cenários a partir deles, de uma vez.
2. **Pergunte só a lacuna que muda a decisão**: o que nem o request nem o proto respondem e muda o que o dev vai construir. Junte numa rodada só (até 4 perguntas por chamada de `AskUserQuestion`).
3. **Sempre dê exemplo + default recomendado** — o critério já vem pronto; o líder só ajusta.
4. **Enumerou? Pergunta estruturada** (`AskUserQuestion`).
5. **"Não sei / tanto faz" não trava** — proponha o default e registre como Premissa.
6. **Um eco só, no fim** (S7). Nada de "confirma?" ao fim de cada bloco.
7. **Nunca pule um estado em silêncio** — todo estado do `px-request` (empty/error/loading/read-only) precisa virar critério e cenário. Definition of Ready no fim não tem lacuna.

## Idioma

História e cenários em pt-BR. Gherkin em português: `Funcionalidade / Cenário / Dado / Quando / Então / E`.

---

# Os blocos da entrevista

## S0 — Ingerir o px-request e o px-proto aprovado (base de tudo)
**Por que importa:** a história herda propósito, público, variação, dados, ações e estados já levantados — e a validação visual já feita. Não reinventar nada que o proto já resolveu.
**Fazer:** ler o `px-request` de origem e verificar se existe o proto aprovado em `planning/<iniciativa>/protos/<slug>.html`. Se o proto **não existir ou não estiver aprovado**, **avisar que o `px-proto` é obrigatório antes da história** — a história deve partir de uma tela visualmente validada. Se nem o `px-request` existir, oferecer rodar `px-request` → `px-proto` antes. Ecoar o que foi herdado: "Vou partir disto: propósito X, público Y, variação Z, estados A/B/C (proto aprovado) — certo?"

## S1 — Narrativa
**Decidir:** a frase "Como / quero / para", ancorada num público REAL do kickoff (não "usuário" genérico).
**Por que importa:** amarra a história a uma pessoa e a um valor; genérico não orienta decisão.
**Fazer:** propor a narrativa pronta a partir do request e confirmar. *ex: "Como gestor de acessos, quero desativar quem saiu da empresa, para manter as permissões corretas."*

## S2 — Granularidade
**Decidir:** isto cabe em uma história ou precisa quebrar?
**Por que importa:** história grande demais não fecha num ciclo e vira handoff impreciso.
**Teste rápido, antes de perguntar:** a história cobre **uma tela** (ou um modal com lógica própria)? Se ela atravessa duas telas navegáveis, é **fluxo**, não história — quebre. Se serve dois públicos na **mesma** tela, continua **uma** história (o passo a passo por público é S4b). É a mesma regra de ouro do recorte da `px-epic`.
**Perguntar (estruturada):** "Isto é uma entrega única ou são várias?" — *Uma história (Recomendado se cabe num ciclo)* · *Quebrar em várias → chamar `px-epic`.*

**Teto contável (verificado ao fechar a história).** Acima de **13 critérios de aceite** ou **13 cenários BDD**, a história não fecha sem uma **proposta explícita de quebra** por aba, bloco ou overlay. O líder pode recusar a quebra — mas o motivo fica escrito na própria história, na linha `Escopo mantido acima do teto: <motivo>`. Teto estourado e sem motivo escrito reprova a Definition of Ready.

**Onde o 13 foi calibrado:** contra um lote real de 5 histórias entregues, o corte tem que ficar entre 13 e 14 — abaixo disso reprova uma história de escopo correto (1 rota, 0 abas, 13 critérios, que só precisava de BDD mais enxuto), acima disso deixa passar uma que precisava quebrar. Não é número redondo de propósito; **12 reprova a história certa junto com as erradas.** Se for recalibrar, refaça a conta contra um lote real, não por estética do número.

**Por que o teto, e não só o teste de rota:** uma tela de **uma rota só**, com 6 abas e um modal de 3 abas, passa no teste de rota e chega ao dev com 18 critérios de aceite. Foi exatamente esse o caso que gerou a reclamação de "história grande demais" — não fluxo virando história. O teste de rota pega o escopo largo; o teto pega o escopo **fundo**.

## S3 — Critérios de aceite (funcional)

> **Numeração:** `CA-01`, `CA-02`... em **ordem crescente e contígua**, e a ordem no arquivo tem que bater com a numeração.
>
> **Ao acrescentar critério numa história já escrita** (é o caso de todo delta): o novo critério recebe o próximo número livre e é **inserido na posição numérica**, não no fim da seção. O erro comum é acrescentar `CA-13` logo depois do `CA-08` porque foi ali que o assunto encaixou. O dev lê a lista de cima para baixo e a numeração pula.
>
> **Nunca renumerar** para consertar. Os identificadores são referenciados pelos cenários BDD e pelas regras de negócio; renumerar quebra a rastreabilidade. Reordene as linhas, mantendo cada número onde nasceu.
>
> **ID estável no cabeçalho.** A história abre com `**ID:** \`<PROD>-<FLUXO>-<TELA>\`` (ex: `VIT-CAT-LISTA`; com um fluxo só, `VIT-LISTA`), o número de ordem de implementação e o arquivo da UI onde ela vive. **Um ID por tela, nunca por fluxo** — o mesmo ID em duas histórias quebra a rastreabilidade (ver a coluna `ID` do `mapa-de-telas.md` na `px-handoff`). O nome do arquivo não carrega número: ordem vive no `mapa-de-telas.md` do handoff, porque número em nome de arquivo envelhece.

**Decidir:** o que precisa ser verdade pra dizer "funciona".
**Por que importa:** é o contrato objetivo do que a feature faz. Cada item tem que ser **verificável** (dá pra apontar e dizer passou/não passou).
**Fazer, um de cada vez:**
- Derive um critério por **comportamento** do request (B5 ações) e um por **estado** (B7): default, empty, error, loading, read-only.
- Escreva cada um como afirmação testável — *ex: "Ao desativar um usuário, a linha passa a 'Inativo' e aparece um toast de confirmação."* Evite "deve funcionar bem".
- Confirme cada critério com o líder (ou registre Premissa se ele deixar no default).

### S3b — Varredura do proto: capturar o que só existe no código (obrigatório)

**Por que importa:** o proto é onde regras nascem "na hora" — um limiar decidido enquanto se implementa, um botão que troca de variante, uma fórmula de campo derivado. Se a história não trouxer isso de volta para texto, a regra existe **só no código do protótipo** e morre no handoff: quem reimplementa lê a tela, e a tela mostra apenas um dos estados. Foi exatamente essa a causa das divergências da entrega SmartCity semana-33.

**Fazer — inspecionar o JS/CSS do proto aprovado (não só a tela renderizada) e transformar em CA/RN:**

- **Campos derivados** — todo valor exibido que não é campo cru do dado. Extrair a **fórmula**, a **formatação** e o **escopo** dos dados. Atenção ao caso mais traiçoeiro: no proto o valor costuma ser **mock estático** (ex: `espera:'38min'`), o que esconde a ausência de regra. Mock estático não é spec — se não há fórmula escrita, ela **não existe** e precisa ser definida agora.
- **Valores de corte** — todo `if (x > N)` que muda cor, ícone, rótulo ou prioridade. Um por um, em tabela. Conferir se o mesmo conceito usa o **mesmo corte em todos os pontos** da tela: cortes divergentes entre lista e drawer são defeito do proto, e a história é o lugar de fixar o valor canônico.
- **Variantes por estado** — tabela `estado → rótulo/variante/ícone`, incluindo o default (herdar do `BLOCO 9b` do request).
- **Visibilidade condicional** — elemento oculto por papel/permissão/flag é regra com ID, não detalhe.
- **Estrutura entre telas irmãs** — quando duas telas reusam o mesmo componente (ex: fila e histórico na mesma tabela), listar **explicitamente o conjunto de colunas de cada uma**; a diferença nunca é óbvia lendo o print.
- **Números mágicos de mock** — delays artificiais de skeleton e afins: marcar como **artefato de mock, não requisito**, para não serem replicados em produção.

**Trava:** cada item encontrado vira CA verificável **ou** RN com ID (`RN-…`) — se for regra transversal a várias telas, registrar num documento canônico de decisão e **citar o ID** na história, não duplicar. Se a varredura não achou nada, escreva **"N/A — nenhuma regra fora do texto do request"**. Não deixe implícito.

**Divergência proto ↔ request:** se o proto contradiz o request (ex: o request tem um modelo de status revisado que o proto nunca implementou), **não silencie**: registre a divergência, aponte qual prevalece (regra: a spec aprovada vence o proto desatualizado) e leve como pendência ao líder.

## S4 — Critérios de usabilidade (rubrica ux-persona, dimensão por dimensão)
**Decidir:** o critério concreto de CADA dimensão que o `ux-persona` avalia. É aqui que "fácil de usar" vira algo checável. **Proponha as sete dimensões de uma vez**, derivadas dos estados (B7), dos textos (B8) e da acessibilidade (B10) do `px-request` e do proto aprovado; pergunte só a dimensão que nenhum deles responde.
**Por que importa:** é o que separa "o código roda" de "a pessoa consegue". O dev valida isto no Playwright; o `ux-persona`, no walkthrough.
Para cada dimensão, o critério desta tela:
- **Descoberta** — "o público acha a ação sem adivinhar?" *ex: ação visível na linha, não escondida.*
- **Clareza** — "os textos são claros pro nível de familiaridade do público?" *ex: Status com rótulo + cor, não só cor.*
- **Feedback** — "toda ação responde (sucesso/erro/loading)?" *ex: botão mostra loading; sucesso vira toast.*
- **Fricção** — "mínimo de passos? nada redundante?" *ex: lote em 1 confirmação, não N.*
- **Sem beco sem saída** — "erro e vazio oferecem próximo passo?" *ex: vazio tem CTA 'Convidar'.*
- **Fidelidade** — "bate com o UI KIT/design (tokens, layout, copy)?" *ex: disabled = cinza real. Copy sem travessão (— / –) e sem caixa alta total.*
- **Autenticidade de dados** — "mostra dado real do usuário, nunca mock/lorem em produção?" *ex: após editar, a linha reflete o valor salvo.*
Marque N/A com motivo qualquer dimensão que não se aplique — nunca some em silêncio.

**Registre a origem de cada critério** (coluna "Origem" da tabela): a **persona** que travou nesse ponto num walkthrough do `ux-persona`, ou `rubrica` quando o critério veio da régua sem rodada. Duas razões: o critério deixa de parecer preferência de quem redigiu, e é essa coluna que o `px-handoff` lê pra montar o `personas/` do pacote do dev. Origem em branco não reprova a história, mas chega ao handoff como buraco que alguém vai ter que reconstituir de memória.

## S4b — Fluxo principal (passo a passo) — a espinha legível
**Decidir:** a jornada em passos numerados que o humano (líder/PO/stakeholder) lê num relance pra confirmar o fluxo **antes** de mergulhar no BDD.
**Por que importa:** o BDD é preciso mas verboso e orientado a teste. O passo a passo é o mapa de revisão rápida — pega fluxo errado cedo. É **complementar** ao BDD, nunca substituto.
**Regras (evitar duplicar o BDD):**
- **Um fluxo por público/caminho** — se a tela serve mais de um público (ex: Profissional × Recepção), monte um bloco numerado por público, com os passos extras de cada um.
- **Derivado, não inventado:** os passos saem das **ações (B5)** + **navegação (B3)** do request. Não crie comportamento novo aqui.
- **Caminho feliz numerado + principais desvios como sub-passos de uma linha** apontando pro cenário BDD (ex: `3a. Se a busca não achar → "Nenhum profissional encontrado" (ver BDD: busca vazia)`). O detalhe do desvio mora no BDD; aqui é só o mapa.
- Último passo termina em **resultado observável** (o mesmo do `Então` do caminho feliz).
**Formato:**
```
## Fluxo principal (passo a passo)

### Fluxo — <Público A>
1. <Ação> 
2. <Ação>
3. <Ação> → <resultado observável>
   3a. <desvio em uma linha> (ver BDD: <cenário>)

### Fluxo — <Público B>   (se houver)
1. ...
```
**Fazer:** montar os passos a partir do request, mostrar ao líder e confirmar em eco antes de seguir pro BDD. Este bloco vem **antes** da seção BDD na história.

## S5 — BDD (cenários Gherkin, pt-BR)
**Decidir:** os cenários executáveis que amarram aceite + usabilidade em comportamento observável.
**Por que importa:** vira o roteiro do dev e do teste; é a prova viva de que a história foi cumprida.
**Regras (aplicar em todo cenário):**
- Escrever **pela interface** (clicar/preencher), nunca por URL/rota interna — espelha a regra de ouro do `ux-persona`.
- `Então` sempre **observável** (estado de UI, mensagem, dado na tela) — nunca "funciona".
- Um `Cenário` por comportamento.
**Cobertura obrigatória (confirme que existe um cenário para cada):**
- [ ] Caminho feliz (a ação principal)
- [ ] Estado vazio
- [ ] Estado de erro (com recuperação)
- [ ] Permissão/read-only (se houver mais de um público)
- [ ] Pelo menos uma regra de negócio do request (B9)
Escreva os cenários, mostre, e confirme a cobertura acima antes de fechar.

## S6 — Rastreabilidade
**Fazer:** amarrar a história às fontes, para o dev navegar:
- Request de origem · Variação de componente (`ds-components_v4.md`) · Público-alvo (`publico-alvo.md`) · UI KIT · Flow sugerido do `ux-flows` (com o persona de cada público).
- **Personas que percorreram esta tela** (slug + arquivo, custom em `e2e/personas/<slug>.md`), ou "nenhuma ainda". É o que o `px-handoff` copia pro `personas/` do pacote — persona que só existiu no prompt de uma Fase 1 não chega no dev.
- **RBAC (triggers):** chave(s) de permissão das ações desta tela, na convenção `<recurso>.<ação>`, apontando para a linha do `rbac-*.md` quando existir (`RBAC (triggers): <chave> · <chave>, ver <arquivo>.md`). É a fonte do filtro de permissão do `px-tour`; sem chave, o passo do tour vira pendência para o dev.

## S7 — Definition of Ready (trava + eco final)
- [ ] Narrativa ancorada num público real (S1)
- [ ] Critérios de aceite verificáveis, um por comportamento e por estado (S3)
- [ ] Teto contável respeitado: ≤ 13 CA e ≤ 13 cenários BDD — ou `Escopo mantido acima do teto:` com o motivo escrito (S2)
- [ ] Critérios de usabilidade por dimensão (S4), N/A justificado onde não se aplica
- [ ] Fluxo principal em passos numerados, um por público (S4b)
- [ ] Critérios de aceite em ordem crescente e contígua, com a ordem no arquivo batendo com a numeração (S3)
- [ ] Cabeçalho com ID estável, ordem de implementação e arquivo da UI (S3)
- [ ] BDD com cobertura: feliz + vazio + erro + permissão + regra de negócio (S5)
- [ ] Rastreabilidade completa (S6)
- [ ] Premissas registradas
- [ ] Copy sem travessão (— / –) em critérios, BDD e textos de UI citados
- [ ] Copy sem caixa alta total em critérios, BDD e textos de UI citados
Eco final: resumo de 5–8 linhas da história. O líder confirma. Só então está *ready* pro handoff.

## Onde salvar
- Com iniciativa: `planning/<iniciativa>/stories/<slug>.md`
- Standalone: `planning/<projeto>/stories/<slug>.md`

## Encadeamento

> Ao fechar, **atualize o checkpoint** `planning/<iniciativa>/PX-PROGRESS.md` (ver "Checkpoint de progresso" no `px-protocol.md`): marque a história desta tela como feita (com o caminho do artefato), aponte a próxima tela ou o handoff em *Próximo passo*, e sincronize Premissas → *Decisões travadas* e pendências → *Perguntas em aberto*.

Com a Definition of Ready completa, oferecer:
- "Quero gerar o flow do `ux-flows` pro dev validar como usuário?"
- "Fechar o handoff → dev com a `px-handoff` (Definition of Done + sprint + flows)?" — quando o lote de telas da funcionalidade estiver pronto. A `px-handoff` consolida as histórias, carimba o sprint e despacha a entrega pra `px-setup` Passo 4.

## Relação com o fluxo
```
px-kickoff  →  px-request  →  px-proto (aprovado)  →  px-story  →  [px-preview opcional]  →  px-handoff  →  px-setup P4 → dev
                                                        ^ você está aqui
```
