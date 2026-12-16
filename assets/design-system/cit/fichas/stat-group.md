# Stat Group

**Para que serve:** mostrar vários números relacionados lado a lado, numa superfície só, cada um com o rótulo, o valor e a tendência.
**Status:** `beta` · **Código:** `registry/cit/ui/stat-group.tsx` (`StatGroup` e `Stat`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Os números são do mesmo assunto e se leem juntos (a fila do Suporte N1: novos, em atendimento, aguardando, atrasados) | Cada número precisa de ação, gráfico ou estado de carga próprio → **Metric Card**, um por número |
| Há de 2 a 4 números | São mais de 4, ou os mesmos campos repetidos por registro → **Table** |
| | São pares rótulo e valor de um registro → **Description List** |

## Anatomia

Uma superfície (borda, fundo `card`, cantos de 12px) dividida em células iguais por linhas finas. Cada célula (`Stat`): rótulo, valor e, embaixo, a tendência (`Trend`) com o contexto.

## Variantes e tamanhos

| Opção | Nome no código | Quando usar |
|---|---|---|
| Com divisória | `divided` (padrão) | Sempre que os números ficam lado a lado |
| Sem divisória | `divided={false}` | Dentro de outro card que já separa o bloco |

`columns` (2, 3 ou 4) define as colunas a partir de 1024px; sem ele, segue o número de filhos, até 4. Um tamanho de valor: 24px.

## Conteúdo

- **Rótulo** curto, primeira letra maiúscula.
- **Valor** por Intl (`valueFormat`, `locale` padrão `pt-BR`) quando é número.
- **Tendência:** um `Trend`, com o `goodDirection` certo para cada número. Contexto curto ("hoje", "desde ontem").
- Todos os números do grupo com o mesmo período de comparação.

## Estados

Sem estados interativos. Carregando: Skeleton com a forma das células, montado com `Skeleton` dentro de um `SkeletonRegion` (ficha do Skeleton). Erro: Alert acima ou no lugar do grupo. **A decidir pela UX:** estado de carga e de erro próprios do grupo.

## Comportamento e teclado

Não recebe foco.

## Responsivo

1 coluna abaixo de 640px, 2 de 640 a 1023, e `columns` a partir de 1024. As divisórias acompanham.

## Acessibilidade

- É uma lista de descrição (`dl`): o leitor de tela lê rótulo e valor juntos.
- A tendência é lida como frase, nunca só por cor.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Quatro números da mesma fila num grupo | Quatro cards soltos que repetem a mesma borda |
| `goodDirection="down"` em "Atrasados" | A mesma regra de cor para todos os números |
| Mesmo período de comparação para todos | "hoje" num número e "no mês" no vizinho, sem dizer |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: célula com 24px de espaço interno e 8px entre as partes; rótulo de 14px peso 500 em `muted-foreground`; valor de 24px peso 600; divisória de 1px `border`; cantos de 12px.

## O que muda no código

- Componente novo.
- **A decidir pela UX:** carga e erro do grupo inteiro; se o grupo leva título próprio ou usa o da seção.
