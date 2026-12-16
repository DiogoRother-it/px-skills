# Metric Card

**Para que serve:** destacar um indicador num card: o que mede, o valor, a variação e o contexto da comparação, com gráfico pequeno opcional.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um indicador de painel merece destaque próprio (padrão Dashboard) | São vários números do mesmo assunto, lidos juntos → **Stat Group** |
| Cada indicador tem estado próprio (carrega, falha) ou ação própria ("…") | São registros com os mesmos campos → **Table** |
| O indicador vem com a forma da série (gráfico com **Sparkline**) | O número é um campo de um registro → **Description List** |

**Parecidos:** é o uso "Resumo (métrica)" da ficha do Card, pronto. Vale tudo o que a ficha do Card diz sobre variante, acento, densidade e grade.

## Variantes e tamanhos

As do Card (variante, acento, posição do acento e densidade), repassadas. Na grade de indicadores, o acento no topo (`top`) marca o tipo do indicador, como diz a ficha do Card. Um tamanho de valor: 24px.

## Especificação

**Anatomia**

1. Rótulo: o que mede, como título do card (h3 por padrão; o nível é configurável de h2 a h6).
2. Descrição opcional.
3. Ação opcional no canto (o botão "…").
4. Valor em destaque, com unidade opcional.
5. Variação (um **Trend**) e contexto.
6. Gráfico opcional.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre valor, variação e gráfico | 8px | `gap-2` |
| Espaço entre valor e unidade | 8px na horizontal, 4px na vertical quando quebra | `gap-x-2`, `gap-y-1` |
| Espaço entre variação e contexto | 8px na horizontal, 4px na vertical quando quebra | `gap-x-2`, `gap-y-1` |
| Espaço acima do gráfico | 8px a mais | `pt-2` |
| Skeleton do valor | 24px de altura, 1/3 da largura | `h-6 w-1/3` |
| Skeleton da variação | 16px de altura, metade da largura | `h-4 w-1/2` |
| Ícone do erro | 16px, 8px até o texto | `size-4`, `gap-2` |
| Superfície, preenchimento, raio e borda | os do Card | ficha do Card |

**Cores**

| Parte | Token |
|---|---|
| Rótulo | `muted-foreground` |
| Valor | `foreground` (o texto do card) |
| Unidade e contexto | `muted-foreground` |
| Variação | as do **Trend** |
| Mensagem e ícone de erro | `destructive-ink` |
| Superfície | a do Card |

**Tipografia**

- Rótulo: `text-label` (14px, peso 500).
- Valor: `text-title-1` em tamanho e peso (24px, peso 600), com linha igual ao tamanho e algarismos de mesma largura.
- Unidade, contexto e mensagem de erro: `text-body` (14px).

## Conteúdo

- **Rótulo:** substantivo curto, primeira letra maiúscula ("Chamados abertos").
- **Valor:** número formatado pelo idioma (Intl, padrão `pt-BR`): moeda, porcentagem, casas. Texto já formatado também vale.
- **Contexto:** diga em relação a quê ("em relação à semana anterior", "meta de 95%").
- **Sem valor:** valor nulo mostra o traço, com "Sem valor" para o leitor de tela. Zero nunca vira traço (regra da Table).
- **Textos configuráveis** (ADR-0014): sem valor, mensagem de erro, "Tentar novamente" e carregando.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Valor, variação e contexto | Sempre |
| Carregando | Depois de 300ms, Skeleton no lugar do valor e da variação; o rótulo fica | Enquanto o dado carrega (padrão Loading State) |
| Sem valor | Traço, com "Sem valor" para o leitor de tela | Valor nulo |
| Erro | "Não foi possível carregar o indicador." e "Tentar novamente" (Secundário `sm`, com carregando) | O dado não carregou e há como tentar de novo; o botão fica carregando enquanto tenta |

Sem desabilitado. Card clicável inteiro segue a ficha do Card.

## Comportamento e teclado

Cada card carrega por si, sem esperar os outros (padrão Dashboard). O card não recebe foco; o Tab passa pela ação do canto e pelo "Tentar novamente".

## Responsivo

Grade da ficha do Card: 1 coluna abaixo de 640, 2 a partir de 640, 4 a partir de 1024 nos painéis de indicadores. O valor e a unidade quebram linha juntos; a variação e o contexto também.

## Acessibilidade

- O rótulo é um título (h3 padrão), para quem navega por títulos.
- A variação é lida como frase ("Queda de 1,3 p.p."), nunca só por cor.
- Carregando: "Carregando" anunciado uma vez; erro com `role="alert"`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Variação com o que é bom `down` em chamados abertos | Verde porque subiu, em algo que piora quando sobe |
| "em relação à semana anterior" | Variação sem contexto |
| Skeleton com a forma do valor | Spinner no meio do card |
| Stat Group para quatro números da mesma fila | Quatro Metric Cards com o mesmo assunto e sem ação |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/metric-card.tsx`. Monta `Card`, `Trend` e `SkeletonRegion`.
- **Props:** `label`, `labelLevel` (2 a 6, padrão 3), `value` (`null` ou `undefined` vira o traço), `valueFormat` (opções do `Intl.NumberFormat`), `locale` (padrão `pt-BR`), `unit`, `trend` (as props do `Trend`, sem `locale`), `context`, `description`, `action`, `chart`, `loading`, `error`, `onRetry`, `retrying` e `labels` (`noValue`, `error`, `retry`, `loading`).
- As do Card passam direto: `variant`, `accent`, `accentPlacement`, `density`, e `interactive` com `render` para o card clicável.
- O carregando usa o `SkeletonRegion`, que já espera os 300ms e anuncia "Carregando" uma vez.
- Exemplo:

```tsx
<MetricCard
  label="Chamados abertos"
  value={128}
  trend={{ value: 0.08, goodDirection: "down" }}
  context="em relação à semana anterior"
/>
```

## O que muda no código

- Componente novo.
- **A decidir pela UX:** rótulo do card em `muted-foreground` 14px (o código segue o desenho mais comum de painel; a ficha do Card só diz que o valor é o maior texto); o tamanho do valor (24px, o H4 da escala).
