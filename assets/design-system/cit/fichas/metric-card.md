# Metric Card

**Para que serve:** destacar um indicador num card: o que mede, o valor, a variação e o contexto da comparação, com gráfico pequeno opcional.
**Status:** `beta` · **Código:** `registry/cit/ui/metric-card.tsx` (monta `Card`, `Trend` e `SkeletonRegion`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um indicador de painel merece destaque próprio (padrão Dashboard) | São vários números do mesmo assunto, lidos juntos → **Stat Group** |
| Cada indicador tem estado próprio (carrega, falha) ou ação própria ("…") | São registros com os mesmos campos → **Table** |
| O indicador vem com a forma da série (`chart` com **Sparkline**) | O número é um campo de um registro → **Description List** |

**Parecidos:** é o uso "Resumo (métrica)" da ficha do Card, pronto. Vale tudo o que a ficha do Card diz sobre variante, acento, densidade e grade.

## Anatomia

1. Rótulo (`label`): o que mede, como título do card (h3 por padrão, `labelLevel`).
2. Descrição opcional (`description`).
3. Ação opcional no canto (`action`, o botão "…").
4. Valor em destaque (`value`), com unidade opcional (`unit`).
5. Variação (`trend`, as props do **Trend**) e contexto (`context`).
6. Gráfico opcional (`chart`).

## Variantes e tamanhos

As do Card (`variant`, `accent`, `accentPlacement`, `density`), repassadas. Na grade de indicadores, o acento no topo (`accentPlacement="top"`) marca o tipo do indicador, como diz a ficha do Card. Um tamanho de valor: 24px.

## Conteúdo

- **Rótulo:** substantivo curto, primeira letra maiúscula ("Chamados abertos").
- **Valor:** número por Intl (`valueFormat`, `locale` padrão `pt-BR`): moeda, porcentagem, casas. Texto já formatado também vale.
- **Contexto:** diga em relação a quê ("em relação à semana anterior", "meta de 95%").
- **Sem valor:** `value={null}` mostra o traço, com "Sem valor" para o leitor de tela. Zero nunca vira traço (regra da Table).
- **Textos por prop** (ADR-0014): `labels.noValue`, `labels.error`, `labels.retry`, `labels.loading`.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Valor, variação e contexto | Sempre |
| Carregando | Depois de 300ms, Skeleton no lugar do valor e da variação; o rótulo fica | `loading` (padrão Loading State) |
| Sem valor | Traço, com "Sem valor" para o leitor de tela | `value` nulo |
| Erro | "Não foi possível carregar o indicador." e "Tentar novamente" (Secundário `sm`, com carregando) | `error` com `onRetry`; `retrying` enquanto tenta |

Sem desabilitado. Card clicável inteiro segue a ficha do Card (`interactive` com `render`).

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
| `trend={{ value: 0.08, goodDirection: "down" }}` em chamados abertos | Verde porque subiu, em algo que piora quando sobe |
| "em relação à semana anterior" | Variação sem contexto |
| Skeleton com a forma do valor | Spinner no meio do card |
| Stat Group para quatro números da mesma fila | Quatro Metric Cards com o mesmo assunto e sem ação |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: rótulo de 14px peso 500 em `muted-foreground`; valor de 24px peso 600 com algarismos de mesma largura; unidade de 14px; 8px entre valor, variação e gráfico; o resto é do Card.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** rótulo do card em `muted-foreground` 14px (o código segue o desenho mais comum de painel; a ficha do Card só diz que o valor é o maior texto); o tamanho do valor (24px, o H4 da escala).
