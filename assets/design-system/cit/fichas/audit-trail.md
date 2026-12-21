# Audit Trail

**Para que serve:** mostrar as alterações de um registro: quem alterou, quando e, campo a campo, o valor de antes e o de depois.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A aba Histórico de um registro, para auditoria (chamado, contrato, cadastro) | Só a sequência de eventos importa, sem os valores → **Timeline** |
| Quem lê precisa saber o valor anterior | É a atividade de várias pessoas em vários registros → **Activity Feed** |

## Variantes e tamanhos

Uma só.

## Especificação

**Anatomia**

1. Filtro opcional por tipo, acima da lista: um **Toggle Group** com "Todos" primeiro.
2. Uma **Timeline**, uma entrada por alteração.
3. Em cada entrada: avatar de quem alterou no marcador (ou o ícone do sistema).
4. A frase "**Nome** alterou 2 campos" (ou uma frase própria, como "criou o chamado").
5. Data e hora.
6. O quadro das mudanças: uma linha por campo, com o nome do campo e, ao lado, o valor antigo riscado, a seta e o valor novo.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Entrada, marcador e trilho | os da Timeline | ficha da Timeline |
| Quadro das mudanças | borda de 1px, cantos de 8px, 16px de preenchimento | `border`, `rounded-md`, `p-4` |
| Espaço entre as linhas do quadro | 8px | `gap-2` |
| Campo e valores, a partir de 640px | lado a lado, 1 parte para o campo e 2 para os valores, 16px entre eles | grade `1fr` e `2fr`, `gap-4` |
| Campo e valores, abaixo de 640px | empilhados, 4px entre eles | `gap-1` |
| Entre valor antigo, seta e valor novo | 8px na horizontal, 4px na vertical quando quebra | `gap-x-2`, `gap-y-1` |
| Filtro | Toggle Group segmentado `outline`, `sm` (32px) | ficha do Toggle Group |
| Espaço entre o filtro e a lista | 16px | `gap-4` |
| Seta | 16px; vira para o outro lado em leitura da direita para a esquerda | `size-4` |

**Cores**

| Parte | Token |
|---|---|
| Fundo do quadro | `muted` a 40% |
| Borda do quadro | `border` |
| Nome do campo | `muted-foreground` |
| Valor antigo (riscado) | `muted-foreground` |
| Seta | `muted-foreground` |
| Valor novo | `foreground` |
| Valor vazio ("Não informado") | `muted-foreground`, sem riscado |
| Nome de quem alterou | `foreground` |
| Resto da frase | `muted-foreground` |

**Tipografia**

- Frase: nome em `text-label` (14px, peso 500); o resto em `text-body` (14px, peso 400).
- Nome do campo e valor antigo: `text-body` (14px).
- Valor novo: `text-label` (14px, peso 500).
- Data e hora: `text-body-sm` (12px), a da Timeline.

## Conteúdo

- **Campo:** o mesmo rótulo do formulário.
- **Valores:** já formatados (datas e números pelo idioma, com Intl; listas pelo nome, não pelo código).
- **Valor vazio:** "Não informado", sem riscado.
- **Texto longo** (descrição): o antes e o depois aparecem em blocos, um embaixo do outro, sem marcar a diferença palavra por palavra (decidido em 17/12/2026).
- **Resumo:** "alterou 1 campo" ou "alterou N campos"; uma frase própria troca o resumo (criação, exclusão, mudança sem campos).
- **Filtro:** "Todos" primeiro, depois os tipos com nomes curtos e paralelos ("Status", "Atribuição", "Prioridade").
- **Textos configuráveis** (ADR-0014): o resumo, o valor vazio, o "de" e o "para" do leitor de tela, "Sistema", "Antes", "Depois", "Ver todos", "Todos" e o nome acessível do filtro ("Filtrar por tipo").

## Estados

Não é interativo. Carregando: Skeleton de lista com avatar. Sem alterações: **Empty**.

## Comportamento e teclado

Sem teclado próprio.

- **Entradas longas:** acima de 5 campos, a entrada mostra os 5 primeiros e recolhe o resto, com "Ver todos" para abrir (decidido em 17/12/2026).
- **Filtro:** opcional, por tipo de alteração, num **Toggle Group** acima da lista, com "Todos" primeiro e um item por tipo; seleção única, efeito imediato, sempre um item pressionado (decidido em 18/12/2026, no lugar do filtro por pessoa e por campo de 17/12). Filtro sem resultado: **Empty** no lugar da lista, com o filtro à vista.

## Responsivo

Abaixo de 640px, o nome do campo fica em cima e os valores embaixo. Valores longos quebram linha.

## Acessibilidade

- O quadro é uma lista de descrição (`dl`, com o campo no `dt` e os valores no `dd`).
- O "de" e o "para" estão no texto, só para o leitor de tela: "Status, de Em andamento para Aguardando peça". O riscado e a seta são só visuais (a seta com `aria-hidden`).
- A cor não marca a mudança.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Prioridade: Média → Alta" com quem e quando | "Registro alterado" |
| Valor pelo nome ("Suporte N1") | Valor pelo código interno ("grp_0042") |
| "Não informado" no valor vazio | Seta saindo de um espaço em branco |
| Vermelho e verde nunca como o único sinal de antes e depois | Antigo em vermelho e novo em verde, sem texto |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/audit-trail.tsx`. Monta `Timeline`, `TimelineItem` e `UserAvatar` (como `decorative`).
- **Props:** `entries` (cada uma com `id`, `actor` com `name` e `src`, `date`, `action` e `changes`, cada mudança com `field`, `from`, `to` e `long`), `locale` (padrão `pt-BR`), `dateFormat`, `systemIcon`, `filter` e `labels` (`summary`, `empty`, `from`, `to`, `system`, `before`, `after`, `showAll`, `filterAll`, `filterLabel`). Cada entrada aceita também `type`.
- Filtro (decidido em 18/12/2026): `filter` com `options` (cada uma com `value` e `label`), `value` (controlado), `defaultValue` e `onValueChange`. Monta `ToggleGroup` `outline` `sm` com `ToggleGroupItem` acima da `Timeline`, num bloco por fora; `className` e as outras props continuam na lista. O valor `AUDIT_TRAIL_FILTER_ALL` (`"all"`) é o "Todos" e fica reservado. O componente filtra pelo `type` de cada entrada; filtro que vai ao servidor usa `value` e `onValueChange` e passa as `entries` já filtradas. Sem `filter`, nada muda. Dependência do registro: `toggle-group`.
- Texto longo: a mudança com `long` mostra o antes e o depois em blocos, um embaixo do outro, com os títulos "Antes" e "Depois", sem riscar.
- Entrada com mais de 5 campos: mostra os 5 primeiros e um Button `link` "Ver todos"; ao abrir, o foco vai para o primeiro campo que estava recolhido.
- Carregando: `ListSkeleton` com `avatar`.
- Exemplo:

```tsx
<AuditTrail
  entries={[{ id: "1", actor: { name: "Ana Paula Souza" }, date: new Date(), changes: [{ field: "Prioridade", from: "Média", to: "Alta" }] }]}
/>
```

## O que muda no código

Nada pendente.
