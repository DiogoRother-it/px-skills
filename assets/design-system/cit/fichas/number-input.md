# Number input

**Para que serve:** receber um número, um valor em dinheiro ou um percentual, com o separador de milhar, o decimal e o símbolo do idioma (pt-BR por padrão).
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/number-input.tsx` (campo), `registry/cit/lib/br/numeros.ts` (formatação e validação)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa digita uma quantidade, uma medida ou um limite: peso, horas, quantidade de licenças | O "número" é um código que não se soma (CPF, CEP, telefone, matrícula) → **Masked input** ou **Input** |
| O valor é um percentual: desconto, meta, reajuste | O valor sai de uma faixa contínua e a precisão não importa → **Slider** |
| O valor é em dinheiro e a pessoa digita com vírgula, como escreve | O valor em reais é digitado como numa calculadora (os dígitos entram da direita) → **CurrencyInput** (ficha do [Input](input.md)) |
| O número precisa de unidade: "kg", "dias", "h" | |

**Moeda: CurrencyInput ou Number input?** Os dois existem; qual é a regra: **A decidir pela UX**. Até lá, o CurrencyInput continua sendo o campo de reais da ficha do Input, e o Number input com `formato="moeda"` serve quando há mínimo, máximo, passo ou outra moeda.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Campo | `FieldControl` com o `NumberInput` dentro | Sim |
| Símbolo ou sinal | prefixo ou sufixo do Input, do lado que o idioma usa ("R$" antes em pt-BR, "€" depois em de-DE, "%" depois) | Na moeda e no percentual |
| Unidade | `unidade`, sufixo | Não |
| Ajuda | `FieldDescription` | Não. Diga a faixa aceita ("De 1 a 300 kg.") |
| Erro | prop `error` do `Field` | Só com erro |
| Valor do envio | `<input type="hidden">`, criado pelo `name` | Só com `name` |

## Variantes

| Forma | Nome no código | Na tela (pt-BR) | Valor que sai |
|---|---|---|---|
| Decimal | padrão | 1.234,5 | `1234.5` |
| Com unidade | `unidade="kg"` | 72,5 kg | `72.5` |
| Moeda | `formato="moeda"` (`moeda="BRL"` padrão) | R$ 1.234,50 | `1234.5` |
| Percentual | `formato="percentual"` | 12,5 % | `12.5` (quer dizer 12,5%, não 0,125) |
| Outro idioma | `locale="en-US"` | 1,234.5 | `1234.5` |
| Inteiro | `casasMaximas={0}` | 1.234 | `1234` |

Casas decimais: `casasMinimas` e `casasMaximas`. Padrão: 2 e 2 na moeda; 0 e 2 no percentual; 0 e 3 no decimal.

## Tamanhos

Os do Input (decisão 18): médio (40, padrão) e `size="sm"` (32) para uso denso no computador.

## Conteúdo

- **Rótulo** com o que se mede, sem a unidade: "Peso", e a unidade no sufixo. Com moeda, o rótulo não repete "R$".
- **Ajuda com a faixa** quando há `min` e `max`: "De 1 a 300 kg."
- **Erro** pelo `validarNumero`, que cita o limite no formato do campo: "O valor precisa ser até R$ 100.000,00."

## Estados

Os do Input: padrão, foco (2px `--ring` afastado 2px), erro, desabilitado (`--disabled-*`, sem opacidade; o símbolo também vai a `--disabled-text`) e somente leitura (fundo `--muted`; as setas não mudam o valor).

## Validação

- **`min` e `max` não cortam o que a pessoa digitou.** Ao sair do campo, a tela chama `validarNumero(valor, { minimo, maximo, formato })` e passa o resultado ao `Field`. Cortar sozinho no limite ao sair: **A decidir pela UX**.
- As setas nunca passam do `min` e do `max`.
- O erro some assim que o valor fica válido (decisão 14).

## Comportamento

- **Digitação livre:** entram dígitos, o separador decimal e o de milhar do idioma e o sinal de menos (só quando o `min` aceita negativo). Ao sair do campo, o texto volta formatado.
- **Separador do outro idioma:** em pt-BR, "12.5" é lido como 12,5, porque um ponto que não fecha 3 dígitos não é milhar. "1.234" continua 1.234.
- **Setas para cima e para baixo** somam e tiram o `step` (padrão 1). Campo vazio começa do 0, ou do `min` quando ele é maior que 0.
- **Envio nativo:** com `name`, o formulário envia o número com ponto decimal ("1234.5"), que qualquer servidor lê.
- **Controlado:** `value` e `onValueChange(valor | undefined)`, em número. Campo vazio é `undefined`.

## Responsivo

- Texto de 16px abaixo de 768px; campo na largura toda no celular.
- Teclado numérico com decimal (`inputMode="decimal"`), ou só numérico quando `casasMaximas={0}`.
- Botões de mais e menos para o toque: não existem; **A decidir pela UX**.

## Acessibilidade

- O campo é um `spinbutton`: o leitor de tela anuncia o valor, o mínimo e o máximo, e as setas funcionam como ele espera.
- O valor lido vem formatado com o símbolo e a unidade em texto ("R$ 1.234,50", "74 kg").
- Rótulo, ajuda e erro ligados pelo `Field`, como em todo campo; o erro é anunciado quando aparece.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `unidade="kg"` e o rótulo "Peso" | Rótulo "Peso (kg)" e o número sem unidade no campo |
| `formato="percentual"` com 12,5 | Pedir 0,125 para dizer 12,5% |
| `locale` do produto para separador e símbolo | Trocar vírgula por ponto no texto da tela |
| Masked input para CEP e CPF | Number input para um código, que perde o zero à esquerda |

## Medidas

As do [Input](input.md), com o símbolo e a unidade a 8px do número.

## O que muda no código

- **A decidir pela UX:** moeda pelo CurrencyInput (calculadora) ou pelo Number input (digitação livre).
- **A decidir pela UX:** cortar no `min` e no `max` ao sair do campo, em vez de só mostrar o erro.
- **A decidir pela UX:** botões de mais e menos visíveis (toque e uso sem teclado).
