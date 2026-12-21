# Sparkline

**Para que serve:** mostrar a tendência de uma série curta numa linha pequena, sem eixo, ao lado de um número.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A forma da série importa mais que cada valor (subindo, caindo, oscilando) | A pessoa precisa ler os valores, comparar pontos ou ver eixos → gráfico com eixo, com **Chart Table** |
| Ao lado ou abaixo de um número: no **Metric Card** (o gráfico opcional), numa célula de tabela de indicadores | Só a variação entre dois períodos importa → **Trend** |
| Série curta: de 5 a 30 pontos | É uma proporção ou uma meta → **Progress** |

## Variantes e tamanhos

| Opção | Identificador | Quando usar |
|---|---|---|
| Linha | padrão | Sempre |
| Com área | `area` | Destacar o volume, em card de indicador |
| Sem ponto final | ponto final desligado | Quando o último valor já está escrito ao lado |

Largura do espaço onde está (padrão) ou fixa em px; altura fixa (padrão 32). Cor de 1 a 5: os tokens de gráfico do tema (`--chart-1` a `--chart-5`), nunca hex. Use a mesma cor da série em todo o produto (Abertos sempre na mesma cor).

## Especificação

**Anatomia**

1. Linha da série.
2. Área opcional embaixo da linha.
3. Ponto no último valor (opcional, ligado por padrão).

Sem eixo, grade, rótulo ou tooltip. Série vazia: uma linha tracejada no meio da altura.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Tamanho | largura do espaço (padrão) ou fixa; altura de 32px (padrão; configurável) | `width="fill"` (SVG com `width="100%"`) ou número; `height` |
| Linha | 2px, pontas e junções arredondadas, espessura fixa ao escalar | traço do SVG |
| Ponto final | 5px de diâmetro | raio 2,5 |
| Folga em cima e embaixo | 3px, para o traço e o ponto não serem cortados | código |
| Linha vazia | tracejado de 4px e 4px | traço do SVG |

**Cores**

| Parte | Token |
|---|---|
| Linha e ponto final | `--chart-N`, a cor escolhida (padrão `--chart-1`) |
| Área | a mesma `--chart-N`, a 15% de opacidade |
| Linha vazia | `--border` |

Ordem das cores: a série principal é a `--chart-1`; as outras seguem `--chart-2` a `--chart-5`, sempre a mesma cor para a mesma série no produto. Qual cor fica com cada tipo de série é o produto que define; o DS não fixa (decidido em 17/12/2026).

**Tipografia**

- Sem texto na tela. O nome e o resumo ficam no texto alternativo.

## Conteúdo

- **O nome** diz o que é a série ("Chamados abertos nos últimos 7 dias").
- O resumo do leitor de tela sai dos dados: primeiro e último valor, mínimo, máximo e quantidade de pontos ("De 12 a 18, mínimo 9, máximo 21, 7 pontos"), com números formatados pelo idioma (Intl, padrão `pt-BR`).
- **Textos configuráveis** (ADR-0014): o resumo e a série vazia ("Sem dados no período").

## Estados

Não é interativo. Sem dados: linha tracejada e "Sem dados no período" no texto alternativo. Carregando: Skeleton do tamanho da linha.

## Comportamento e teclado

Não recebe foco. A cor da série não muda com o hover.

## Responsivo

A linha acompanha a largura do espaço onde está (o card, a célula); a altura fica fixa (decidido em 17/12/2026).

## Acessibilidade

- É uma imagem (`role="img"`) com `title` ligado por `aria-labelledby`: o nome mais o resumo.
- A cor nunca é o único jeito de saber qual série é qual: duas linhas juntas pedem a **Chart Legend** em texto.
- Gráfico que precisa ser lido valor a valor leva a **Chart Table**.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Nome "Chamados abertos nos últimos 7 dias" | Sparkline sem dizer o que é |
| Número escrito ao lado | Sparkline sozinha como o único dado do card |
| Cor com o token da série | Hex no gráfico |
| Gráfico com eixo para leitura de valores | Tooltip numa sparkline |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/sparkline.tsx`. SVG próprio, sem dependência: o `chart` do shadcn (recharts) pesa para uma linha sem eixo. O `chart` continua como proxy para gráficos com eixo.
- **Props:** `data` (os valores, em ordem), `label`, `color` (1 a 5, padrão 1), `area`, `showLast` (padrão `true`; `showLast={false}` tira o ponto), `width` (padrão `"fill"`, que acompanha a largura do espaço; um número fixa em px) e `height` (padrão 32), `valueFormat` (opções do `Intl.NumberFormat`), `locale` (padrão `pt-BR`) e `labels` (`summary` e `empty`).
- A cor é aplicada como `var(--chart-N)` no traço e no preenchimento.
- Exemplo:

```tsx
<Sparkline data={[12, 9, 14, 21, 17, 15, 18]} label="Chamados abertos nos últimos 7 dias" area />
```

## O que muda no código

Nada pendente.
