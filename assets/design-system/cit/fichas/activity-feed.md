# Activity Feed

**Para que serve:** mostrar quem fez o quê e quando, agrupado por dia: a atividade de uma equipe, de um projeto ou de um registro.
**Status:** `beta` · **Código:** `registry/cit/ui/activity-feed.tsx` (monta `Timeline` e `UserAvatar`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Várias pessoas agem e importa quem fez (atividade da equipe, do chamado, do projeto) | É o ciclo de vida de um registro, sem foco em quem → **Timeline** |
| A atividade se estende por dias | Importa o valor de antes e o de depois de cada campo → **Audit Trail** |
| | É aviso para a pessoa agir → notificações do cabeçalho global |

## Anatomia

Grupos por dia, cada um com o título ("Hoje", "Ontem" ou a data) e uma Timeline. Cada item: avatar de quem fez no marcador (ou o ícone do sistema), a frase "**Nome** ação **alvo**", a hora à direita e um detalhe opcional embaixo (comentário, anexo).

## Variantes e tamanhos

Uma só. O avatar é o `default` (32px).

## Conteúdo

- **Frase:** nome de quem fez, a ação no passado e o alvo ("**Bruno Lima** resolveu o chamado **INC-1038**"). Nome e alvo em destaque; a ação em `muted-foreground`.
- **Sem pessoa:** é o sistema (`labels.system`, "Sistema"), com o `systemIcon` no marcador.
- **Dias:** "Hoje" e "Ontem" pelo `now`; os outros por Intl (`dayFormat`, padrão "12 de dezembro de 2026"). Hora por Intl (`timeFormat`).
- **Ordem:** mais novo primeiro; o componente agrupa os dias consecutivos na ordem que recebe.
- **Textos por prop** (ADR-0014): `labels.today`, `labels.yesterday`, `labels.system`.

## Estados

Não é interativo. Carregando: `ListSkeleton` com `avatar`. Sem atividade: **Empty** ("Nenhuma atividade ainda"). Mais itens: **Load More** no fim.

## Comportamento e teclado

Sem teclado próprio. Alvo que leva ao registro é link (Guia 5).

## Responsivo

A hora desce para baixo da frase quando não cabe ao lado.

## Acessibilidade

- Título de cada dia como título da página (h3 padrão, `headingLevel`).
- O avatar é decorativo: o nome está escrito na frase.
- Cada dia é uma lista ordenada.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Bruno Lima resolveu o chamado INC-1038" | "Chamado alterado" sem quem |
| Hoje, Ontem e a data | Data e hora completas em cada item de hoje |
| Load More no fim | Mil itens de uma vez |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as da Timeline; título do dia de 12px peso 600 em `muted-foreground`; 16px entre o título e a lista; 24px entre os dias.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** tempo relativo ("há 5 minutos") ou hora; filtro por tipo de atividade.
