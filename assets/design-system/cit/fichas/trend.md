# Trend

**Para que serve:** mostrar, ao lado de um número, a direção e o tamanho de uma variação (alta, queda ou estável), dizendo se subir é bom ou ruim.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um indicador muda em relação a um período (semana anterior, ontem, meta) | É o status de um registro → **Badge** |
| Dentro do **Metric Card**, do **Stat Group** ou de uma célula de tabela de indicadores | É a forma de uma série inteira → **Sparkline** |
| | A variação precisa de explicação longa → texto de apoio ou **Alert** |

**Parecidos:** a ficha do Card (variação da métrica do card). O Trend é o mesmo desenho, com o número formatado e a frase do leitor de tela prontos; use-o no lugar de montar a variação do card à mão.

## Variantes e tamanhos

| Formato | Identificador | Quando usar |
|---|---|---|
| Porcentagem | `percent` (padrão) | Variação relativa; o valor é a fração (0,12 é 12%) |
| Número | `number` | Variação absoluta ("+3 chamados") |
| Pontos percentuais | `points` | Variação de uma taxa (SLA de 95,5% para 94,2%: "-1,3 p.p.") |

**O que é bom:**

| Identificador | Quando | Cor da alta | Cor da queda |
|---|---|---|---|
| `up` (padrão) | Subir é bom: resolvidos, satisfação, SLA | `success-ink` | `destructive-ink` |
| `down` | Subir é ruim: abertos, atrasados, taxa de erro, tempo de atendimento | `destructive-ink` | `success-ink` |
| `none` | Nem bom nem ruim: volume de entrada | `muted-foreground` | `muted-foreground` |

Estável (valor zero) é sempre `muted-foreground`, com o traço. Um tamanho só.

## Especificação

**Anatomia**

1. Seta: para cima (alta), para baixo (queda) ou traço (estável).
2. Sinal e valor ("+12%").
3. Frase só para o leitor de tela ("Alta de 12%").

A cor reforça a leitura de bom ou ruim.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Seta | 16px | ícone de 16 |
| Espaço entre seta e valor | 4px | `gap-1` |
| Altura, raio e preenchimento | não definido no código (o Trend é texto em linha) | |

**Cores**

| Tom | Texto e seta | Quando |
|---|---|---|
| Positivo | `success-ink` | a direção é a boa |
| Negativo | `destructive-ink` | a direção é a ruim |
| Neutro | `muted-foreground` | estável, ou `none` |

Sem fundo e sem borda.

**Tipografia**

- Sinal e valor: `text-label` (14px, peso 500), com algarismos de mesma largura.

## Conteúdo

- **Número formatado pelo idioma** (Intl, padrão `pt-BR`; as opções de formato podem ser passadas por cima). Até uma casa decimal por padrão.
- **O sinal acompanha a seta:** "+" na alta e "−" (sinal de menos) na queda.
- **O contexto** ("em relação à semana anterior") fica fora do Trend, no contexto do Metric Card ou do Stat.
- **Textos configuráveis** (ADR-0014): as frases do leitor de tela para alta, queda e estável, e o sufixo dos pontos ("p.p.").

## Estados

Não é interativo: sem hover, foco nem desabilitado. Sem valor de comparação, não mostre o Trend.

## Comportamento e teclado

Sem teclado. A direção sai do sinal do valor; ela pode ser forçada quando o arredondamento escondeu a variação.

**Limiar de estável:** o produto define abaixo de que variação o número conta como estável; o padrão é 0, ou seja, só o zero é estável (decidido em 17/12/2026).

## Responsivo

Não muda com a tela. Quebra para a linha de baixo junto com o contexto quando não cabe.

## Acessibilidade

- **Nunca só por cor:** a seta e o sinal dizem a direção, e o leitor de tela ouve "Alta de 12%" ou "Queda de 3".
- O valor visível fica com `aria-hidden`, para não ser lido duas vezes; a frase fica em texto só para o leitor de tela.
- As cores usam as tintas `-ink`, com contraste de texto nos dois temas.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| O que é bom `down` em "Chamados atrasados +3" | Seta para cima verde em atrasados que subiram |
| Formato `points` em variação de taxa | "-1,4%" para uma taxa que caiu 1,3 ponto |
| Contexto escrito ao lado | Variação solta, sem dizer em relação a quê |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/trend.tsx`. Usa o desenho do `CardMetricDelta` do `card`.
- **Props:** `value` (a variação; em `percent`, a fração), `format` (`percent`, `number`, `points`), `formatOptions` (opções do `Intl.NumberFormat`), `locale` (padrão `pt-BR`), `goodDirection` (`up`, `down`, `none`), `direction` (força a direção), `pointsSuffix` (padrão "p.p.") e `labels` (`up`, `down`, `neutral`).
- Também exporta `formatTrend` e `DEFAULT_TREND_LABELS`.
- Exemplo:

```tsx
<Trend value={3} format="number" goodDirection="down" />
<Trend value={-1.3} format="points" />
```

## O que muda no código

- Componente novo. O `CardMetricDelta` continua no `card` para quem já usa.
