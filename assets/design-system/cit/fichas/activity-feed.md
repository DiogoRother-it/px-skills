# Activity Feed

**Para que serve:** mostrar quem fez o quê e quando, agrupado por dia: a atividade de uma equipe, de um projeto ou de um registro.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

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

1. Grupo por dia: título do dia ("Hoje", "Ontem" ou a data).
2. A lista do dia, que é uma **Timeline**.
3. Em cada item: o avatar de quem fez no marcador (ou o ícone do sistema).
4. A frase "**Nome** ação **alvo**".
5. A hora, à direita da frase.
6. Detalhe opcional embaixo (comentário, anexo).

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Itens, marcador e trilho | os da Timeline | ficha da Timeline |
| Avatar no marcador | 32px | avatar `default` |
| Espaço entre o título do dia e a lista | 16px | `gap-4` |
| Espaço entre os dias | 24px | `gap-6` |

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
- **Dias:** "Hoje" e "Ontem" em relação ao momento atual; os outros formatados pelo idioma (Intl, padrão "12 de dezembro de 2026"). **Tempo de cada item:** relativo até 24 horas ("há 5 minutos"); depois disso, data e hora formatadas pelo idioma. A data completa aparece no tooltip do tempo (decidido em 17/12/2026).
- **Ordem:** mais novo primeiro; o componente agrupa os dias consecutivos na ordem que recebe.
- **Textos configuráveis** (ADR-0014): "Hoje", "Ontem" e "Sistema".

## Estados

Não é interativo. Carregando: Skeleton de lista com avatar. Sem atividade: **Empty** ("Nenhuma atividade ainda"). Mais itens: **Load More** no fim.

## Comportamento e teclado

Sem teclado próprio. Alvo que leva ao registro é link (Guia 5).

**Filtro por tipo de atividade:** opcional, o produto decide se mostra (decidido em 17/12/2026).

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
- **Props:** `items` (cada um com `id`, `actor` com `name` e `src`, `action`, `target`, `date` e `detail`), `locale` (padrão `pt-BR`), `now` (o "agora" para Hoje e Ontem; padrão o momento da renderização), `dayFormat`, `timeFormat`, `headingLevel` (padrão 3), `systemIcon` e `labels` (`today`, `yesterday`, `system`).
- Carregando: `ListSkeleton` com `avatar`.
- Exemplo:

```tsx
<ActivityFeed
  items={[{ id: "1", actor: { name: "Bruno Lima" }, action: "resolveu o chamado", target: "INC-1038", date: new Date() }]}
/>
```

## O que muda no código

- Componente novo.
- Tempo relativo até 24 horas ("há 5 minutos"), depois data e hora, com a data completa no tooltip (decidido em 17/12/2026). Hoje o item mostra só a hora.
- Filtro opcional por tipo de atividade (decidido em 17/12/2026). Hoje não existe.
