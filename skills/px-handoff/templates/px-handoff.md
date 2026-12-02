# Handoff → dev: <label>

**Rótulo:** `<label>` (`semana-<NN> · <AAAA-Www>` ou `v<N>`) · **Data:** `<AAAA-MM-DD>` · **Repositório:** `<caminho/URL do repo do dev | sem repo oficial ainda — organizado localmente, push pendente>`

## 1. Escopo desta entrega

| Fluxo | História | Tela (spec) | Entra? |
|---|---|---|---|
| `<fluxo-a>` | `<título>` | `telas/<tela>.md` | Sim |
| `<fluxo-b>` | `<título>` | `telas/<tela>.md` | Sim |
| `<fluxo-c>` | existente, sem mudança de comportamento | `telas/<tela>.md` | Sim |

**Telas que já existem no produto e só recebem o DS ou ajuste visual** (sem história nova: o comportamento é o que o produto já faz, e as histórias de negócio continuam as dele):
- `<tela>`: <o que muda no visual>

**Fica pra próxima leva (e por quê):**
-

## 2. Especificação visual (independente de stack)

| Arquivo | O que cobre |
|---|---|
| `tokens/` | `cit.version` (commit do @cit), `<produto>.css` e `<produto>.tokens.json`: só o que muda em relação ao DS |
| `telas/<tela>.md` | Estrutura, medidas, comportamento, estados, pop-ups e textos de cada tela |
| `componentes/<componente>.md` | Componentes do produto que não existem no @cit |
| `medidas/*.md` | Medidas reais do preview, com o token de cada valor (gerado) |
| `interacoes.md` | Componentes do @cit usados, tooltip, toast, foco, tema |
| `referencia/*.png` | Um PNG por estado e largura, capturado do preview desta entrega (gerado) |
| `dados/*.json` | Respostas de exemplo no formato real da API |
| `../preview/proto.html` | Protótipo navegável, fora do pacote. Referência para sentir o fluxo, não é código |


## 2a. Código do protótipo para consulta

`<Não incluído | Incluído em ../consulta/, só para consulta: não é entrega nem exigência de stack>`

## 3. Histórias, regras de negócio e specs (por fluxo)

<!-- O pacote é self-contained: cada fluxo leva sua história, suas RNs e as specs que a história referencia. -->

| Fluxo | História | RNs que usa | Specs referenciadas |
|---|---|---|---|
| `<fluxo-a>` | `stories/<historia>.md` | `RN-<SIGLA>-<DOMÍNIO>-01`, `…-04` | `<spec>.md` (se houver) |
| `<fluxo-b>` | `stories/<historia>.md` | `RN-<SIGLA>-<DOMÍNIO>-02` | — |

O BDD completo (feliz + vazio + erro + permissão) e os critérios de usabilidade estão nos arquivos `stories/`; as regras de negócio (RN) vivem num **único `regras-negocio.md` na raiz do pacote** — a coluna acima cita os IDs, não repete o enunciado.

## 4. Personas e flows de validação (quem julgou, e em que jornada)

<!-- Detalhe completo em personas/personas.md. Aqui fica só o resumo de uma linha por persona. -->

| Persona | Público real que representa | Jornada percorrida | Ajuste de contexto |
|---|---|---|---|
| `<slug>` | `<público>` | `flows/<jornada>.md` | `<o que mudou / usada sem ajuste>` |

Os **critérios de usabilidade** de cada história saíram destas rodadas. Ao mudar a tela na implementação, a régua é a persona, não a preferência de quem implementa. Para revalidar depois de pronto, ver `personas/personas.md`.

**Flows entregues** (`flows/`) — jornada multi-tela em ações de interface, com ponto de verificação por passo. O BDD cobre um comportamento por tela, o flow cobre a travessia entre elas. Como automatizar é decisão da engenharia.

| Jornada | Público | Telas na ordem | Observação |
|---|---|---|---|
| `flows/<jornada>.md` | `<público>` | `<tela 1>` → `<tela 2>` | `<passo N: tela não entregue nesta leva, se houver>` |

> Nenhuma persona rodou ou nenhum flow existe nesta leva: declarar aqui, com o motivo. Em branco é indistinguível de esquecimento.

**Tours de onboarding entregues** (`tours/`) — um tour acionável por fluxo lógico e o global que encadeia todos, montados em runtime pelas permissões do usuário. Detalhe em `tours/tours.md`.

| Guia | Telas na ordem | Passos (máx.) | Pendências de permissão |
|---|---|---|---|
| `<produto>-<fluxo>` | `<tela 1>` → `<tela 2>` | N | `<chave a confirmar | nenhuma>` |
| `<produto>-global` | fluxos `<f1>` → `<f2>` | soma | |

> Nenhum tour gerado nesta leva: declarar aqui, com o motivo.

## 5. Fronteiras de integração (mock → real)
- ⚑ **Boundary:** `<dependência>` — `<o que precisa ser substituído>`
- (ou) Nenhuma — opera sobre dados já mockados/carregados.

## 6. Pronto, do lado da UX
- A tela bate com `referencia/` em todos os estados e larguras, dentro da tolerância da seção "Conferência" de cada spec.
- Valor visual por token; o DS vence o protótipo onde os dois divergem.
- Como o time de engenharia verifica, testa e entrega é decisão dele.
- Lacunas: registradas em `lacunas.md` e respondidas na próxima entrega.

## Perguntas em aberto
- `<pendência>` — dono: `<nome>` · aguardando: `<o que falta>`
- (ou) Nenhuma.

<!-- Salvar em: handoff-ux/handoff.md (branch de UX ux/ui). O resumo da entrega vai na descrição do MR (templates/mr-descricao.md). -->
