# Sparkline

**Para que serve:** mostrar a tendência de uma série curta numa linha pequena, sem eixo, ao lado de um número.
**Status:** `beta` · **Código:** `registry/cit/ui/sparkline.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A forma da série importa mais que cada valor (subindo, caindo, oscilando) | A pessoa precisa ler os valores, comparar pontos ou ver eixos → gráfico (`chart`) com **Chart Table** |
| Ao lado ou abaixo de um número: no **Metric Card** (`chart`), numa célula de tabela de indicadores | Só a variação entre dois períodos importa → **Trend** |
| Série curta: de 5 a 30 pontos | É uma proporção ou uma meta → **Progress** |

## Anatomia

Uma linha de 2px na cor da série, área opcional embaixo (a mesma cor a 15%) e um ponto no último valor. Sem eixo, grade, rótulo ou tooltip. Série vazia: uma linha tracejada na cor da borda.

## Variantes e tamanhos

| Opção | Nome no código | Quando usar |
|---|---|---|
| Linha | padrão | Sempre |
| Com área | `area` | Destacar o volume, em card de indicador |
| Sem ponto final | `showLast={false}` | Quando o último valor já está escrito ao lado |

Tamanho por `width` e `height` (padrão 96 por 32). Cor por `color` (1 a 5): os tokens de gráfico do tema (`--chart-1` a `--chart-5`), nunca hex. Use a mesma cor da série em todo o produto (Abertos sempre na mesma cor).

## Conteúdo

- **`label`** diz o que é a série ("Chamados abertos nos últimos 7 dias").
- O resumo do leitor de tela sai dos dados: primeiro e último valor, mínimo, máximo e quantidade de pontos, com números por Intl (`locale` padrão `pt-BR`, `valueFormat`).
- **Textos por prop** (ADR-0014): `labels.summary` e `labels.empty` ("Sem dados no período").

## Estados

Não é interativo. Sem dados: linha tracejada e "Sem dados no período" no texto alternativo. Carregando: Skeleton do tamanho da linha.

## Comportamento e teclado

Não recebe foco. A cor da série não muda com o hover.

## Responsivo

Tamanho fixo em px. Para ocupar a largura do card, passe a largura do espaço; a linha não estica sozinha. **A decidir pela UX:** se a linha deve acompanhar a largura do card.

## Acessibilidade

- É uma imagem (`role="img"`) com `title`: o `label` mais o resumo.
- A cor nunca é o único jeito de saber qual série é qual: duas linhas juntas pedem a **Chart Legend** em texto.
- Gráfico que precisa ser lido valor a valor leva a **Chart Table**.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `label="Chamados abertos nos últimos 7 dias"` | Sparkline sem dizer o que é |
| Número escrito ao lado | Sparkline sozinha como o único dado do card |
| `color` com o token da série | Hex no gráfico |
| Gráfico com eixo para leitura de valores | Tooltip numa sparkline |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 96 por 32px; linha de 2px com pontas arredondadas; área a 15% da cor; ponto final de 5px; 3px de folga em cima e embaixo.

## O que muda no código

- Componente novo, em SVG próprio: o `chart` do shadcn (recharts) pesa para uma linha sem eixo. O `chart` continua como proxy para gráficos com eixo.
- **A decidir pela UX:** linha que acompanha a largura do espaço; cor fixa por tipo de série no produto.
