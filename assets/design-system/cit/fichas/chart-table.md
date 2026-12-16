# Chart Table

**Para que serve:** dar a um gráfico a alternativa em texto: a tabela com os mesmos dados, para o leitor de tela (ou para quem prefere ler números), e a legenda em texto de cada série.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Todo gráfico com valores (barras, linhas, pizza): a tabela vai junto | O dado já está numa tabela na mesma tela → só aponte para ela |
| O gráfico tem mais de uma série: a legenda em texto vai junto | É uma **Sparkline** de uma série: o texto alternativo dela basta |
| | Os dados são a tarefa principal (comparar, ordenar, agir) → **Table** |

São duas peças: a **tabela do gráfico** e a **legenda do gráfico** (Chart Legend).

## Variantes e tamanhos

| Opção | Identificador | Quando usar |
|---|---|---|
| Só leitor de tela | `visible` desligado (padrão) | Sempre junto do gráfico |
| Na tela | `visible` | Quando a pessoa pede a tabela ("Mostrar tabela") |

## Especificação

**Anatomia da tabela**

1. Legenda da tabela (`caption`): o que o gráfico mostra.
2. Cabeçalho de coluna.
3. Por padrão, a primeira coluna como cabeçalho de linha (o dia, a categoria).
4. Células com os valores.

Escondida da tela por padrão; visível, aparece como a **Table** `divided` `compact`, com a legenda em cima.

**Anatomia da legenda**

1. Fila de itens.
2. Em cada item: a amostra da cor.
3. O nome da série.
4. Opcional, o valor da série.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Tabela visível | as da Table `divided` `compact` | ficha da Table |
| Legenda da tabela visível | em cima, alinhada ao início, 8px até a tabela | `caption-top`, `mb-2`, `text-start` |
| Largura de valor numérico | 10 caracteres | código |
| Amostra da cor | 8px, cantos de 4px | `size-2`, `rounded-sm` |
| Espaço entre amostra, nome e valor | 8px | `gap-2` |
| Espaço entre itens da legenda | 16px na horizontal, 8px na vertical quando quebra | `gap-x-4`, `gap-y-2` |

**Cores**

| Parte | Token |
|---|---|
| Tabela visível | as da Table |
| Amostra de cada série | `--chart-N` da série, a mesma do gráfico (`--chart-1` a `--chart-5`, na ordem das séries) |
| Nome e valor da legenda | a cor do texto em volta (sem token próprio) |

**Tipografia**

- Legenda do gráfico: `text-body` (14px); o valor da série em peso 500 com algarismos de mesma largura.
- Cabeçalho de linha da tabela: peso 500. O resto, o da Table.

## Conteúdo

- **Legenda da tabela obrigatória**, dizendo o que e o período ("Chamados abertos e resolvidos por dia, de 10 a 16 de dezembro").
- Cada coluna tem tipo (`number`, `date`, `text`) e opções de formato do Intl. Números e datas formatados pelo idioma (Intl, padrão `pt-BR`; data curta por padrão). Colunas de número usam o alinhamento de valores da Table.
- Célula sem valor: "Sem valor" (configurável).
- **Legenda do gráfico:** o nome da série igual ao do gráfico.

## Estados

Sem estados próprios: segue o gráfico (carregando, vazio, erro).

## Comportamento e teclado

Na tela, a tabela segue a Table. O botão ou chave que mostra a tabela **fica a decidir pela UX** (na vitrine, um Switch "Mostrar tabela").

## Responsivo

Na tela, a tabela segue a regra da Table (sem rolagem lateral; empilhar se não couber). A legenda quebra linha entre os itens.

## Acessibilidade

- O gráfico desenhado fica escondido do leitor de tela (`aria-hidden`) quando a tabela está junto, para não ler duas vezes.
- Cabeçalhos com `scope="col"` e, na primeira coluna, `scope="row"`.
- A amostra de cor da legenda é decorativa (`aria-hidden`); o nome da série informa. A legenda é uma lista (`ul`).
- Escondida da tela, a tabela continua na ordem de leitura, logo depois do gráfico.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Legenda da tabela com o que e o período | Tabela sem legenda |
| Legenda em texto com o nome de cada série | Cores sem nome, explicadas só no título |
| Mesma formatação de número do gráfico | 1234.5 na tabela e 1.234,5 no gráfico |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/chart-table.tsx`, com `ChartTable` e `ChartLegend`. Monta a `Table`.
- **`ChartTable`:** `caption` (obrigatório), `columns` (`key`, `label`, `type`, `format`), `rows`, `rowHeaders` (padrão `true`), `visible` (padrão `false`, escondida com `sr-only`), `locale` (padrão `pt-BR`) e `emptyLabel` (padrão "Sem valor"). Coluna numérica vira `TableCell` com `numeric` e `valueWidth="10ch"`.
- **`ChartLegend`:** `items`, cada um com `label`, `color` (1 a 5) e `value` opcional.
- Exemplo:

```tsx
<ChartLegend items={[{ label: "Abertos", color: 1 }, { label: "Resolvidos", color: 2 }]} />
<ChartTable caption="Chamados abertos e resolvidos por dia" columns={colunas} rows={dias} />
```

## O que muda no código

- Componente novo.
- **A decidir pela UX:** se a tabela aparece por um controle padrão do DS ("Mostrar tabela") em todo gráfico; a posição da legenda (acima ou abaixo do gráfico).
