# Trend

**Para que serve:** mostrar, ao lado de um número, a direção e o tamanho de uma variação (alta, queda ou estável), dizendo se subir é bom ou ruim.
**Status:** `beta` · **Código:** `registry/cit/ui/trend.tsx` (usa o desenho do `CardMetricDelta` do `card`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um indicador muda em relação a um período (semana anterior, ontem, meta) | É o status de um registro → **Badge** |
| Dentro do **Metric Card**, do **Stat Group** ou de uma célula de tabela de indicadores | É a forma de uma série inteira → **Sparkline** |
| | A variação precisa de explicação longa → texto de apoio ou **Alert** |

**Parecidos:** a ficha do Card (variação da métrica com `CardMetricDelta`). O `Trend` é o mesmo desenho, com o número formatado e a frase do leitor de tela prontos; use-o no lugar de montar o `CardMetricDelta` à mão.

## Anatomia

Seta (para cima, para baixo ou traço), sinal e valor ("+12%"). A cor reforça a leitura de bom ou ruim. Para o leitor de tela, uma frase só: "Alta de 12%".

## Variantes e tamanhos

| Opção | Nome no código | Quando usar |
|---|---|---|
| Porcentagem | `format="percent"` (padrão) | Variação relativa; o valor é a fração (0,12 é 12%) |
| Número | `format="number"` | Variação absoluta ("+3 chamados") |
| Pontos percentuais | `format="points"` | Variação de uma taxa (SLA de 95,5% para 94,2%: "-1,3 p.p.") |

**O que é bom** (`goodDirection`):

| Valor | Quando | Cor da alta | Cor da queda |
|---|---|---|---|
| `up` (padrão) | Subir é bom: resolvidos, satisfação, SLA | `success-ink` | `destructive-ink` |
| `down` | Subir é ruim: abertos, atrasados, taxa de erro, tempo de atendimento | `destructive-ink` | `success-ink` |
| `none` | Nem bom nem ruim: volume de entrada | `muted-foreground` | `muted-foreground` |

Estável (valor zero) é sempre `muted-foreground`, com o traço. Um tamanho só: texto de 14px, seta de 16px.

## Conteúdo

- **Número por Intl** (`locale`, padrão `pt-BR`; `formatOptions` por cima). Até uma casa decimal por padrão.
- **O sinal acompanha a seta:** "+" na alta e "−" (sinal de menos) na queda.
- **O contexto** ("em relação à semana anterior") fica fora do Trend, no `context` do Metric Card ou do Stat.
- **Textos por prop** (ADR-0014): `labels.up`, `labels.down`, `labels.neutral` (frases do leitor de tela) e `pointsSuffix` ("p.p.").

## Estados

Não é interativo: sem hover, foco nem desabilitado. Sem valor de comparação, não mostre o Trend.

## Comportamento e teclado

Sem teclado. A direção sai do sinal do valor; `direction` força quando o arredondamento escondeu a variação.

## Responsivo

Não muda com a tela. Quebra para a linha de baixo junto com o contexto quando não cabe.

## Acessibilidade

- **Nunca só por cor:** a seta e o sinal dizem a direção, e o leitor de tela ouve "Alta de 12%" ou "Queda de 3".
- O valor visível fica escondido do leitor de tela para não ser lido duas vezes.
- As cores usam as tintas `-ink`, com contraste de texto nos dois temas.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `goodDirection="down"` em "Chamados atrasados +3" | Seta para cima verde em atrasados que subiram |
| `format="points"` em variação de taxa | "-1,4%" para uma taxa que caiu 1,3 ponto |
| Contexto escrito ao lado | Variação solta, sem dizer em relação a quê |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje (as do `CardMetricDelta`): texto de 14px peso 500, seta de 16px, 4px entre seta e valor, algarismos de mesma largura.

## O que muda no código

- Componente novo. O `CardMetricDelta` continua no `card` para quem já usa.
- **A decidir pela UX:** limiar abaixo do qual a variação conta como estável (hoje só o zero).
