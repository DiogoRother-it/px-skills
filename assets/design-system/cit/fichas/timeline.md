# Timeline

**Para que serve:** mostrar o histórico de eventos de um registro, em ordem, numa linha do tempo vertical.
**Status:** `beta` · **Código:** `registry/cit/ui/timeline.tsx` (`Timeline` e `TimelineItem`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A sequência importa: o ciclo de vida de um chamado, as etapas de uma aprovação | O foco é quem fez o quê, de várias pessoas, por dia → **Activity Feed** |
| Eventos de um registro só, com data e hora | O foco é o que mudou em cada campo → **Audit Trail** |
| | São passos de um fluxo que a pessoa vai fazer agora → **Stepper** |

**Parecidos:** a Timeline é a base do Activity Feed e do Audit Trail, que já vêm prontos.

## Anatomia

Lista ordenada (`ol`). Cada evento (`TimelineItem`): marcador de 32px (ponto, ícone ou um marcador próprio, como o avatar), trilho vertical até o próximo, título, data e hora à direita, descrição e conteúdo opcionais.

## Variantes e tamanhos

Tom do marcador (`tone`), só reforço:

| Tom | Nome no código | Quando usar |
|---|---|---|
| Neutro | `default` (padrão) | Quase sempre |
| Informação | `info` | Atribuição, encaminhamento |
| Sucesso | `success` | Concluído, prazo cumprido |
| Atenção | `warning` | Pendente, aguardando alguém |
| Erro | `destructive` | Falha, prazo estourado, recusa |

Mesmo evento, mesmo tom, no produto inteiro, igual ao Badge.

## Conteúdo

- **Título:** o que aconteceu, no passado ("Chamado resolvido"). É ele que diz o evento, não a cor.
- **Data e hora:** `time` (Date), por Intl (`dateFormat`, padrão data curta e hora; `locale` padrão `pt-BR`), com `dateTime` para máquina.
- **Descrição:** uma linha de apoio (quem, por onde).
- **Ordem:** **A decidir pela UX** (mais novo em cima ou mais antigo em cima). O componente mostra na ordem que recebe.

## Estados

Não é interativo. Carregando: `ListSkeleton` com `avatar` (ficha do Skeleton). Sem eventos: **Empty**.

## Comportamento e teclado

Sem teclado próprio. Conteúdo com link ou botão segue o deles.

## Responsivo

Data e hora vão para baixo do título quando não cabem ao lado. O marcador e o trilho não mudam.

## Acessibilidade

- `ol`: o leitor de tela anuncia a quantidade de eventos e a posição.
- O marcador é decorativo; o título informa.
- `titleLevel` põe o título na navegação por títulos, quando cada evento é uma seção.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "SLA de resposta cumprido" com tom `success` | Só um marcador verde, sem dizer o que foi |
| Data por Intl | "2026-12-16T09:12" na tela |
| Activity Feed para a atividade da equipe | Timeline com cinquenta eventos de pessoas diferentes sem agrupar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: marcador de 32px com ícone de 16px ou ponto de 8px; trilho de 1px `border`; 16px entre marcador e texto; 24px entre eventos; título de 14px peso 500; data de 12px em `muted-foreground`.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** ordem padrão (mais novo ou mais antigo em cima); "Ver mais" em histórico longo (Load More ou recolher).
