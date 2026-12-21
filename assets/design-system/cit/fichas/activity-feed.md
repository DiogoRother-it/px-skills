# Activity Feed

**Para que serve:** mostrar quem fez o quê e quando, agrupado por dia: a atividade de uma equipe, de um projeto ou de um registro.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Várias pessoas agem e importa quem fez (atividade da equipe, do chamado, do projeto) | É o ciclo de vida de um registro, sem foco em quem → **Timeline** |
| A atividade se estende por dias | Importa o valor de antes e o de depois de cada campo → **Audit Trail** |
| | É aviso para a pessoa agir → notificações do cabeçalho global |

## Variantes e tamanhos

Uma só. O avatar é o `default` (32px).

## Especificação

**Anatomia**

1. Filtro opcional por tipo, acima da lista: um **Toggle Group** com "Todos" primeiro.
2. Grupo por dia: título do dia ("Hoje", "Ontem" ou a data).
3. A lista do dia, que é uma **Timeline**.
4. Em cada item: o avatar de quem fez no marcador (ou o ícone do sistema).
5. A frase "**Nome** ação **alvo**".
6. A hora, à direita da frase.
7. Detalhe opcional embaixo (comentário, anexo).

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Itens, marcador e trilho | os da Timeline | ficha da Timeline |
| Avatar no marcador | 32px | avatar `default` |
| Espaço entre o título do dia e a lista | 16px | `gap-4` |
| Espaço entre os dias | 24px | `gap-6` |
| Filtro | Toggle Group segmentado `outline`, `sm` (32px) | ficha do Toggle Group |
| Espaço entre o filtro e o primeiro dia | 24px | `gap-6` |

**Cores**

| Parte | Token |
|---|---|
| Título do dia | `muted-foreground` |
| Nome e alvo | `foreground` |
| Ação | `muted-foreground` |
| Hora | `muted-foreground` (a da Timeline) |
| Marcador do sistema | o tom `default` da Timeline |

**Tipografia**

- Título do dia: 12px peso 600. Nenhum estilo `text-*` tem essa combinação; o mais perto é `text-caption` (12px, peso 500).
- Frase: nome e alvo em `text-label` (14px, peso 500); a ação em `text-body` (14px, peso 400).
- Hora: `text-body-sm` (12px), a da Timeline.

## Conteúdo

- **Frase:** nome de quem fez, a ação no passado e o alvo ("**Bruno Lima** resolveu o chamado **INC-1038**"). Nome e alvo em destaque; a ação em `muted-foreground`.
- **Sem pessoa:** é o sistema ("Sistema"), com o ícone do sistema no marcador.
- **Dias:** "Hoje" e "Ontem" em relação ao momento atual; os outros formatados pelo idioma (Intl, padrão "12 de dezembro de 2026"). **Tempo de cada item:** relativo só no mesmo dia, na tabela abaixo.
- **Ordem:** mais novo primeiro; o componente agrupa os dias consecutivos na ordem que recebe.
- **Filtro:** "Todos" primeiro, depois os tipos com nomes curtos e paralelos ("Comentários", "Status", "Anexos").
- **Textos configuráveis** (ADR-0014): "Hoje", "Ontem", "Sistema", "Todos", o nome acessível do filtro ("Filtrar por tipo"), "ontem às 14:30", "16/12/2026 às 14:30", o título e a linha do vazio ("Nenhuma atividade ainda", "Quando alguém agir, a atividade aparece aqui.") e do filtro sem resultado ("Nenhuma atividade deste tipo", "Escolha outro tipo ou Todos."). "agora", "há 5 minutos" e "há 3 horas" vêm do idioma.

**Tempo de cada item**, na regra de [Escrita e formatos](../escrita-e-formatos.md) (seção 7):

| Quando | Mostra |
| --- | --- |
| Menos de 1 minuto | agora |
| Menos de 1 hora | há 5 minutos |
| Hoje, há 1 hora ou mais | há 3 horas |
| Dia anterior | ontem às 14:30 |
| Antes disso | 16/12/2026 às 14:30 |

Mudou o dia, vira "ontem às": um item das 22:00 de ontem, visto à 01:00, é "ontem às 22:00" (decidido em 20/12/2026). A data e a hora exatas aparecem sempre no tooltip do tempo (decidido em 17/12/2026).

## Estados

Não é interativo. Carregando: Skeleton de lista com avatar. Sem atividade: **Empty** ("Nenhuma atividade ainda"), que o componente mostra quando a lista chega vazia (corrigido em 21/12/2026). Mais itens: **Load More** no fim, de 20 em 20, como na Timeline; ao carregar, o foco vai para o primeiro item novo (corrigido em 21/12/2026).

## Comportamento e teclado

Sem teclado próprio. Alvo que leva ao registro é link (Guia 5). O tempo de cada item entra no Tab, com o contorno de foco, e o foco abre o tooltip com a data e a hora exatas (corrigido em 21/12/2026).

**Filtro por tipo de atividade:** opcional, o produto decide se mostra (decidido em 17/12/2026). Quando mostra, é um **Toggle Group** acima da lista, com "Todos" primeiro e um item por tipo; seleção única, efeito imediato, sempre um item pressionado (decidido em 18/12/2026). Filtro sem resultado: **Empty** de sem resultado ("Nenhuma atividade deste tipo") no lugar da lista, com o filtro à vista, anunciado ao leitor de tela sem tirar o foco do filtro (corrigido em 21/12/2026).

## Responsivo

A hora desce para baixo da frase quando não cabe ao lado.

## Acessibilidade

- Título de cada dia como título da página (h3 padrão; o nível é configurável de h2 a h6).
- O avatar é decorativo (`aria-hidden`): o nome está escrito na frase.
- Cada dia é uma lista ordenada (`ol`).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Bruno Lima resolveu o chamado INC-1038" | "Chamado alterado" sem quem |
| Hoje, Ontem e a data | Data e hora completas em cada item de hoje |
| Load More no fim | Mil itens de uma vez |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/activity-feed.tsx`. Monta `Timeline`, `TimelineItem` e `UserAvatar` (como `decorative`).
- **Props:** `items` (cada um com `id`, `actor` com `name` e `src`, `action`, `target`, `date`, `detail` e `type`), `locale` (padrão `pt-BR`), `now` (o "agora" para Hoje e Ontem; padrão o momento da renderização), `dayFormat`, `timeFormat` (troca o formato dos itens mais antigos que ontem; sem ele, data curta, "às" e hora), `fullDateFormat` (a data completa do tooltip; padrão data por extenso e hora), `headingLevel` (padrão 3), `systemIcon`, `filter`, `loadMore` e `labels` (`today`, `yesterday`, `system`, `filterAll`, `filterLabel`, `emptyTitle`, `emptyDescription`, `emptyFilterTitle`, `emptyFilterDescription`, e as funções `yesterdayAt(hora)` e `dateAt(data, hora)`).
- Filtro (decidido em 18/12/2026): `filter` com `options` (cada uma com `value` e `label`), `value` (controlado), `defaultValue` e `onValueChange`. Monta `ToggleGroup` `outline` `sm` com `ToggleGroupItem`; o valor `ACTIVITY_FEED_FILTER_ALL` (`"all"`) é o "Todos" e fica reservado. O componente filtra pelo `type` de cada item; filtro que vai ao servidor usa `value` e `onValueChange` e passa os `items` já filtrados. Sem `filter`, nada muda. Dependência do registro: `toggle-group`.
- Tempo de cada item: "agora", "há 5 minutos" e "há 3 horas" pelo `Intl.RelativeTimeFormat` (`numeric: "auto"`, minutos e horas arredondados para baixo); no dia anterior, `labels.yesterdayAt` com a hora em 24 horas ("ontem às 14:30"); antes disso, `labels.dateAt` com a data curta e a hora ("16/12/2026 às 14:30"), ou `timeFormat`, quando dado. A data completa (`fullDateFormat`) vai no tooltip do tempo e, para o leitor de tela, no lugar do texto visível.
- Vazio (corrigido em 21/12/2026): sem itens visíveis, `EmptyState` no lugar dos dias; com o filtro num tipo sem itens, `EmptyState` `kind="no-results"` (anunciado), e o `ToggleGroup` fica. Dependência do registro: `empty`.
- Load More (corrigido em 21/12/2026): `loadMore` com a forma do `loadMore` da Timeline (`onLoadMore`, `onRetry`, `total`, `hasMore`, `pageSize`, padrão 20, e as props do `LoadMore`). Sem `onLoadMore`, o feed recebe a atividade inteira e mostra `pageSize` itens por vez; com ele, o app acrescenta a leva aos `items`. O foco vai para o primeiro item novo. Dependência do registro: `load-more`.
- Carregando: `ListSkeleton` com `avatar`, montado por quem usa no lugar do `ActivityFeed`.
- Exemplo:

```tsx
<ActivityFeed
  items={[{ id: "1", actor: { name: "Bruno Lima" }, action: "resolveu o chamado", target: "INC-1038", date: new Date() }]}
/>
```

## O que muda no código

Nada pendente.
