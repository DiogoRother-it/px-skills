# Stat Group

**Para que serve:** mostrar vários números relacionados lado a lado, numa superfície só, cada um com o rótulo, o valor e a tendência.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Os números são do mesmo assunto e se leem juntos (a fila do Suporte N1: novos, em atendimento, aguardando, atrasados) | Cada número precisa de ação, gráfico ou estado de carga próprio → **Metric Card**, um por número |
| Há de 2 a 4 números | São mais de 4, ou os mesmos campos repetidos por registro → **Table** |
| | São pares rótulo e valor de um registro → **Description List** |

## Variantes e tamanhos

| Opção | Identificador | Quando usar |
|---|---|---|
| Com divisória | `divided` ligado (padrão) | Sempre que os números ficam lado a lado |
| Sem divisória | `divided` desligado | Dentro de outro card que já separa o bloco |

Colunas a partir de 1024px: 2, 3 ou 4; sem dizer, segue o número de células, até 4. Um tamanho de valor: 24px.

## Especificação

**Anatomia**

1. Superfície: borda, fundo `card` e cantos arredondados.
2. Células iguais (um número cada), separadas por linhas finas.
3. Em cada célula: rótulo.
4. Valor.
5. Embaixo, a tendência (um **Trend**) com o contexto.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Raio da superfície | 12px | `rounded-lg` |
| Borda da superfície | 1px | `border` |
| Preenchimento da célula | 24px | `p-6` |
| Espaço entre rótulo, valor e tendência | 8px | `gap-2` |
| Espaço entre tendência e contexto | 8px na horizontal, 4px na vertical quando quebra | `gap-x-2`, `gap-y-1` |
| Divisória | 1px, em cima e no início de cada célula | `border-t`, `border-s` |

**Cores**

| Parte | Token |
|---|---|
| Superfície | fundo `card`, texto `card-foreground`, borda `border` |
| Divisória | `border` |
| Rótulo e contexto | `muted-foreground` |
| Valor | `card-foreground` |
| Tendência | as do **Trend** |

**Tipografia**

- Rótulo: `text-label` (14px, peso 500).
- Valor: `text-title-1` em tamanho e peso (24px, peso 600), com linha igual ao tamanho e algarismos de mesma largura.
- Contexto: `text-body` (14px).

## Conteúdo

- **Rótulo** curto, primeira letra maiúscula.
- **Valor** formatado pelo idioma (Intl, padrão `pt-BR`) quando é número.
- **Tendência:** um Trend, com o que é bom certo para cada número. Contexto curto ("hoje", "desde ontem").
- Todos os números do grupo com o mesmo período de comparação.
- **Título:** o grupo não tem título próprio; usa o título da seção onde está (decidido em 17/12/2026).

## Estados

Sem estados interativos. Carregando: Skeleton com a forma das células, dentro de uma região de carregamento (ficha do Skeleton). Erro: Alert no lugar do grupo. A carga e o erro são do grupo inteiro: carregando, um Skeleton para o grupo todo; com erro, um Alert no lugar dele, e não célula por célula (decidido em 17/12/2026).

## Comportamento e teclado

Não recebe foco.

## Responsivo

1 coluna abaixo de 640px, 2 de 640 a 1023, e o número de colunas escolhido a partir de 1024. As divisórias acompanham.

## Acessibilidade

- É uma lista de descrição (`dl`, com `dt` no rótulo e `dd` no valor e na tendência): o leitor de tela lê rótulo e valor juntos.
- A tendência é lida como frase, nunca só por cor.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Quatro números da mesma fila num grupo | Quatro cards soltos que repetem a mesma borda |
| O que é bom `down` em "Atrasados" | A mesma regra de cor para todos os números |
| Mesmo período de comparação para todos | "hoje" num número e "no mês" no vizinho, sem dizer |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/stat-group.tsx`, com `StatGroup` e `Stat`.
- **`StatGroup`:** `columns` (2, 3 ou 4) e `divided` (padrão `true`; `divided={false}` tira a divisória). Renderiza o `dl`.
- **`Stat`:** `label`, `value` (texto ou número), `valueFormat` (opções do `Intl.NumberFormat`), `locale` (padrão `pt-BR`), `trend` (normalmente um `Trend`) e `context`.
- Carregando: `Skeleton` dentro de um `SkeletonRegion`.
- Exemplo:

```tsx
<StatGroup columns={4}>
  <Stat label="Atrasados" value={7} trend={<Trend value={2} format="number" goodDirection="down" />} context="desde ontem" />
</StatGroup>
```

## O que muda no código

- Componente novo.
- Estado de carga e de erro do grupo inteiro (decidido em 17/12/2026): Skeleton do grupo todo enquanto carrega e Alert no lugar do grupo quando falha. Hoje o grupo não tem esses estados; quem usa monta à mão.
