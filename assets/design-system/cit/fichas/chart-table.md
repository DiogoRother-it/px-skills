# Chart Table

**Para que serve:** dar a um gráfico a alternativa em texto: a tabela com os mesmos dados, para o leitor de tela (ou para quem prefere ler números), e a legenda em texto de cada série.
**Status:** `beta` · **Código:** `registry/cit/ui/chart-table.tsx` (`ChartTable` e `ChartLegend`; monta a `Table`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Todo gráfico com valores (barras, linhas, pizza): a tabela vai junto | O dado já está numa tabela na mesma tela → só aponte para ela |
| O gráfico tem mais de uma série: a legenda em texto vai junto | É uma **Sparkline** de uma série: o texto alternativo dela basta |
| | Os dados são a tarefa principal (comparar, ordenar, agir) → **Table** |

## Anatomia

- **`ChartTable`:** legenda da tabela (`caption`, o que o gráfico mostra), cabeçalho de coluna e, por padrão, a primeira coluna como cabeçalho de linha (o dia, a categoria). Escondida da tela por padrão; com `visible`, aparece como `Table` `divided` `compact`.
- **`ChartLegend`:** uma fila de itens, cada um com a amostra da cor (8px), o nome da série e, opcional, o valor.

## Variantes e tamanhos

| Opção | Nome no código | Quando usar |
|---|---|---|
| Só leitor de tela | `visible={false}` (padrão) | Sempre junto do gráfico |
| Na tela | `visible` | Quando a pessoa pede a tabela ("Mostrar tabela") |

## Conteúdo

- **`caption` obrigatório**, dizendo o que e o período ("Chamados abertos e resolvidos por dia, de 10 a 16 de dezembro").
- Colunas com `type` (`number`, `date`, `text`) e `format` (opções do Intl). Números e datas por Intl (`locale` padrão `pt-BR`). Colunas de número usam o alinhamento de valores da Table (`numeric`).
- Célula sem valor: "Sem valor" (`emptyLabel`).
- **Legenda:** o nome da série igual ao do gráfico.

## Estados

Sem estados próprios: segue o gráfico (carregando, vazio, erro).

## Comportamento e teclado

Na tela, a tabela segue a Table. O botão ou chave que mostra a tabela **fica a decidir pela UX** (na vitrine, um Switch "Mostrar tabela").

## Responsivo

Na tela, a tabela segue a regra da Table (sem rolagem lateral; empilhar se não couber). A legenda quebra linha entre os itens.

## Acessibilidade

- O gráfico desenhado fica escondido do leitor de tela (`aria-hidden`) quando a tabela está junto, para não ler duas vezes.
- A amostra de cor da legenda é decorativa; o nome da série informa.
- Escondida da tela, a tabela continua na ordem de leitura, logo depois do gráfico.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `caption` com o que e o período | Tabela sem legenda |
| Legenda em texto com o nome de cada série | Cores sem nome, explicadas só no título |
| Mesma formatação de número do gráfico | 1234.5 na tabela e 1.234,5 no gráfico |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: as da Table `divided` `compact`; legenda de 14px, amostra de 8px com cantos de 4px, 8px entre amostra e nome, 16px entre itens.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** se a tabela aparece por um controle padrão do DS ("Mostrar tabela") em todo gráfico; a posição da legenda (acima ou abaixo do gráfico).
