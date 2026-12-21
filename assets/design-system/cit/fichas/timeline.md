# Timeline

**Para que serve:** mostrar o histórico de eventos de um registro, em ordem, numa linha do tempo vertical.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A sequência importa: o ciclo de vida de um chamado, as etapas de uma aprovação | O foco é quem fez o quê, de várias pessoas, por dia → **Activity Feed** |
| Eventos de um registro só, com data e hora | O foco é o que mudou em cada campo → **Audit Trail** |
| | São passos de um fluxo que a pessoa vai fazer agora → **Stepper** |

**Parecidos:** a Timeline é a base do Activity Feed e do Audit Trail, que já vêm prontos.

## Variantes e tamanhos

Tom do marcador, só reforço:

| Tom | Identificador | Quando usar |
|---|---|---|
| Neutro | `default` (padrão) | Quase sempre |
| Informação | `info` | Atribuição, encaminhamento |
| Sucesso | `success` | Concluído, prazo cumprido |
| Atenção | `warning` | Pendente, aguardando alguém |
| Erro | `destructive` | Falha, prazo estourado, recusa |

Mesmo evento, mesmo tom, no produto inteiro, igual ao Badge.

## Especificação

**Anatomia**

1. Lista ordenada de eventos.
2. Em cada evento: marcador (ponto, ícone ou um marcador próprio, como o avatar).
3. Trilho vertical até o próximo evento (some no último).
4. Título.
5. Data e hora, à direita do título.
6. Descrição opcional.
7. Conteúdo opcional.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Marcador | 32px, circular, borda de 1px | `size-8`, `rounded-full`, `border` |
| Ícone no marcador | 16px | `size-4` |
| Ponto no marcador (sem ícone) | 8px | `size-2` |
| Marcador próprio (avatar) | ocupa os mesmos 32px | `size-8` |
| Trilho | 1px, centrado no marcador, do fim do marcador até o próximo evento | `w-px` |
| Espaço entre marcador e texto | 16px | `gap-4` |
| Espaço entre eventos | 24px | `pb-6` |
| Texto | começa 4px abaixo do topo do marcador; 4px entre título, descrição e conteúdo | `pt-1`, `gap-1` |
| Espaço entre título e data | 16px na horizontal, 4px na vertical quando quebra | `gap-x-4`, `gap-y-1` |
| Conteúdo | 4px a mais acima | `pt-1` |

**Cores do marcador por tom**

| Tom | Fundo | Borda | Ícone ou ponto |
|---|---|---|---|
| `default` | `background` | `border` | `muted-foreground` |
| `info` | `info-bg` | `info-border` | `info-ink` |
| `success` | `success-bg` | `success-border` | `success-ink` |
| `warning` | `warning-bg` | `warning-border` | `warning-ink` |
| `destructive` | `destructive-bg` | `destructive-border` | `destructive-ink` |

Outras cores: trilho `border`; título `foreground`; data e descrição `muted-foreground`.

**Tipografia**

- Título: `text-label` (14px, peso 500).
- Data e hora: `text-body-sm` (12px), com algarismos de mesma largura.
- Descrição e conteúdo: `text-body` (14px).

## Conteúdo

- **Título:** o que aconteceu, no passado ("Chamado resolvido"). É ele que diz o evento, não a cor.
- **Data e hora:** formatadas pelo idioma (Intl; idioma padrão `pt-BR`), no padrão do guia de escrita e formatos: data curta, "às" e hora em 24 horas ("18/12/2026 às 14:30"), no elemento `time` com o atributo `datetime` em ISO para máquina.
- **Descrição:** uma linha de apoio (quem, por onde).
- **Ordem:** mais novo em cima (decidido em 17/12/2026). O componente mostra na ordem que recebe: quem monta passa os eventos do mais novo para o mais antigo.
- **Histórico longo:** mostra 20 eventos e um **Load More** que traz mais 20 de cada vez (decidido em 17/12/2026).

## Estados

Não é interativo. Carregando: Skeleton de lista com avatar (ficha do Skeleton). Sem eventos: **Empty**.

## Comportamento e teclado

Sem teclado próprio. Conteúdo com link ou botão segue o deles. Com o tooltip da data exata, a data entra no Tab, com o contorno de foco, e o foco abre o tooltip com a data exata; sem tooltip, ela não entra no Tab (corrigido em 21/12/2026).

## Responsivo

Data e hora vão para baixo do título quando não cabem ao lado. O marcador e o trilho não mudam.

## Acessibilidade

- `ol`: o leitor de tela anuncia a quantidade de eventos e a posição.
- O marcador e o trilho são decorativos (`aria-hidden`); o título informa.
- O título pode virar um título de verdade (h3 a h6), para entrar na navegação por títulos quando cada evento é uma seção. Sem isso, é um parágrafo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "SLA de resposta cumprido" com tom `success` | Só um marcador verde, sem dizer o que foi |
| Data formatada pelo idioma | "2026-12-16T09:12" na tela |
| Activity Feed para a atividade da equipe | Timeline com cinquenta eventos de pessoas diferentes sem agrupar |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/timeline.tsx`, com `Timeline` (o `ol`) e `TimelineItem`.
- **`TimelineItem`:** `title`, `time` (Date ou texto ISO), `dateFormat` (opções do `Intl.DateTimeFormat`; sem ele, data curta, "às" e hora, juntadas por `dateAt`), `locale` (padrão `pt-BR`), `timeLabel` (troca o texto visível da data, como o tempo relativo), `timeTooltip` (a data completa no tooltip da data e para o leitor de tela), `icon`, `marker` (troca o marcador inteiro), `tone`, `description`, `titleLevel` (3 a 6) e o conteúdo como filho.
- **`Timeline`:** `loadMore` liga o Load More no fim da lista (histórico longo). Aceita as props do `LoadMore` (`loading`, `error`, `onRetry` e os textos `loadMoreLabel`, `retryLabel`, `countLabel`, `errorLabel`, `endLabel`, `loadingLabel`), mais `onLoadMore`, `total`, `hasMore` e `pageSize`.
  - Sem `onLoadMore`, a Timeline recebe o histórico inteiro e mostra `pageSize` eventos de cada vez (padrão 20, o `LOAD_MORE_PAGE_SIZE`); o total é a quantidade de filhos.
  - Com `onLoadMore`, os eventos vêm do servidor: o app acrescenta a leva aos filhos e passa `total` (ou `hasMore`, na lista por cursor), `loading` e `error`.
  - Nos dois casos: o botão Secundário "Carregar mais" com o carregando do Button, a contagem "Mostrando 20 de 134", o erro com "Tentar novamente" no mesmo botão e "Isso é tudo" no fim. Ao chegar a leva, o foco vai para o primeiro evento novo (que passa a aceitar foco por script e mostra o `focus-ring` do DS, corrigido em 21/12/2026), e o leitor de tela ouve a contagem nova.
- Carregando: `ListSkeleton` com `avatar`.
- Exemplo:

```tsx
<Timeline>
  <TimelineItem title="SLA de resposta cumprido" time={new Date()} tone="success" />
</Timeline>

<Timeline loadMore={{ onLoadMore: carregar, total, loading, error }}>
  {eventos.map((e) => (
    <TimelineItem key={e.id} title={e.titulo} time={e.quando} />
  ))}
</Timeline>
```

## O que muda no código

Nada pendente.
