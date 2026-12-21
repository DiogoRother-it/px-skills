# Number input

**Para que serve:** receber um número, um valor em dinheiro ou um percentual, com o separador de milhar, o decimal e o símbolo do idioma (pt-BR por padrão).
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha. A leitura, a formatação e a validação do número são as da ficha [Validações BR](validacoes-br.md).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa digita uma quantidade, uma medida ou um limite: peso, horas, quantidade de licenças | O "número" é um código que não se soma (CPF, CEP, telefone, matrícula) → **Masked input** ou **Input** |
| O valor é um percentual: desconto, meta, reajuste | O valor sai de uma faixa contínua e a precisão não importa → **Slider** |
| O valor é em dinheiro e a pessoa digita com vírgula, como escreve | O valor em reais é digitado como numa calculadora (os dígitos entram da direita) → **Currency Input** (ficha do [Input](input.md)) |
| O número precisa de unidade: "kg", "dias", "h" | |

**Moeda: Currency Input ou Number input?** Valor em reais usa o Currency Input (ficha do Input). O Number input no formato `moeda` só entra quando há mínimo, máximo, passo ou outra moeda (decidido em 17/12/2026).

## Variantes

| Forma | Identificador | Na tela (pt-BR) | Valor que sai |
|---|---|---|---|
| Decimal | `decimal` (padrão) | 1.234,5 | `1234.5` |
| Com unidade | `decimal` com unidade "kg" | 72,5 kg | `72.5` |
| Moeda | `moeda` (moeda BRL por padrão; outra pelo código ISO) | R$ 1.234,50 | `1234.5` |
| Percentual | `percentual` | 12,5 % | `12.5` (quer dizer 12,5%, não 0,125) |
| Outro idioma | idioma `en-US` | 1,234.5 | `1234.5` |
| Inteiro | casas decimais máximas 0 | 1.234 | `1234` |

**Casas decimais** (mínimo e máximo), trocáveis pela tela. Padrão: 2 e 2 na moeda; 0 e 2 no percentual; 0 e 3 no decimal. O mínimo nunca passa do máximo.

**Unidade:** só no formato decimal; não vale com moeda nem percentual.

## Tamanhos

Os do Input (decisão 18):

| Identificador | Altura | Uso |
|---|---|---|
| `default` | 40px | Formulário (padrão) |
| `sm` | 32px | Uso denso no computador |

## Especificação

### Anatomia

1. **Rótulo**: obrigatório, sempre visível.
2. **Campo**: o Input com o número formatado, sem símbolo dentro do texto.
3. **Símbolo ou sinal**: prefixo ou sufixo do campo, do lado que o idioma usa ("R$" antes em pt-BR, "€" depois em de-DE, "%" depois). Na moeda e no percentual.
4. **Unidade**: sufixo, opcional.
5. **Ajuda**: opcional. Diga a faixa aceita ("De 1 a 300 kg.").
6. **Erro**: só com erro.
7. **Valor do envio**: campo escondido (`<input type="hidden">`) com o número com ponto decimal, só quando o campo tem nome no formulário (atributo `name`).

### Medidas

As do [Input](input.md), com o campo de afixo:

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura | 40px | 32px | `--control-h-md` e `--control-h-sm` |
| Espaçamento horizontal | 16px | 16px | `px-4` |
| Distância do símbolo e da unidade ao número | 8px | 8px | `gap-2` |
| Raio | 8px | 8px | `rounded-md` (`--radius`) |
| Borda | 1px | 1px | `border` |

### Cores

| Estado | Fundo | Borda | Texto | Símbolo e unidade |
|---|---|---|---|---|
| Padrão | `--background` | `--input` | `--foreground` | `--muted-foreground` |
| Foco | `--background` | contorno de 2px `--ring` afastado 2px | `--foreground` | `--muted-foreground` |
| Erro | `--background` | `--destructive` | `--foreground` | `--muted-foreground` |
| Desabilitado | `--disabled-bg` | `--disabled-border` | `--disabled-text` | `--disabled-text` |
| Somente leitura | nenhum | nenhuma, sem sombra | `--foreground`; vazio ("Não informado") em `--muted-foreground` | `--foreground`, como texto ao lado do valor (decidido em 20/12/2026) |

### Tipografia

- Número: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Símbolo e unidade: `text-body` (14px).

### Regras mensuráveis

- **Passo das setas:** 1 por padrão.
- **Arredondamento** do que se digita: nas casas decimais máximas.
- **Lado do símbolo:** o que o idioma usa na moeda e no percentual (dados CLDR).

## Conteúdo

- **Rótulo** com o que se mede, sem a unidade: "Peso", e a unidade no sufixo. Com moeda, o rótulo não repete "R$".
- **Ajuda com a faixa** quando há mínimo e máximo: "De 1 a 300 kg."
- **Erro** pela validação de número da ficha [Validações BR](validacoes-br.md), que cita o limite no formato do campo: "O valor precisa ser até R$ 100.000,00."

## Estados

Os do Input: padrão, foco (2px `--ring` afastado 2px), erro, desabilitado (`--disabled-*`, sem opacidade; o símbolo também vai a `--disabled-text`) e somente leitura (decidido em 20/12/2026: sem caixa, o número formatado em texto, 14px em `--foreground`, 4px abaixo do rótulo, com o símbolo e a unidade ao lado, "R$ 1.234,56" ou "74 kg"; valor longo quebra a linha, nunca rola (decidido em 20/12/2026); sem os botões de mais e menos, e as setas não mudam o valor; vazio, "Não informado" em `--muted-foreground`; medidas na ficha do Input).

## Validação

- **O mínimo e o máximo não cortam o que a pessoa digitou.** Ao sair do campo, a tela valida o número com o mínimo, o máximo e o formato, e mostra o resultado no erro do Field. O campo não corta sozinho no limite ao sair (decidido em 17/12/2026).
- As setas nunca passam do mínimo e do máximo.
- O erro some assim que o valor fica válido (decisão 14).

## Comportamento

- **Digitação livre:** entram dígitos, o separador decimal e o de milhar do idioma e o sinal de menos (só quando o mínimo aceita negativo, ou não há mínimo). O resto não entra. Ao sair do campo, o texto volta formatado.
- **Separador do outro idioma:** em pt-BR, "12.5" é lido como 12,5, porque um ponto que não fecha 3 dígitos não é milhar. "1.234" continua 1.234.
- **Setas para cima e para baixo** somam e tiram o passo (padrão 1). Campo vazio começa do 0, ou do mínimo quando ele é maior que 0.
- **Envio nativo:** com nome no formulário, o formulário envia o número com ponto decimal ("1234.5"), que qualquer servidor lê.
- **Valor:** o que entra e sai do campo é um número. Campo vazio é "sem valor".

## Responsivo

- Texto de 16px abaixo de 768px; campo na largura toda no celular.
- Teclado numérico com decimal (`inputmode="decimal"`), ou só numérico (`inputmode="numeric"`) quando as casas decimais máximas são 0.
- **Botões de mais e menos:** opcionais, para quantidades pequenas, em que somar de um em um é mais rápido que digitar. Eles somam e tiram o passo e nunca passam do mínimo e do máximo, como as setas (decidido em 17/12/2026).

## Acessibilidade

- O campo é um `role="spinbutton"`, com `aria-valuenow`, `aria-valuemin` e `aria-valuemax`: o leitor de tela anuncia o valor, o mínimo e o máximo, e as setas funcionam como ele espera.
- O valor lido (`aria-valuetext`) vem formatado com o símbolo e a unidade em texto ("R$ 1.234,50", "74 kg").
- Rótulo, ajuda e erro ligados pelo Field, como em todo campo; o erro é anunciado quando aparece.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Unidade "kg" no sufixo e o rótulo "Peso" | Rótulo "Peso (kg)" e o número sem unidade no campo |
| Formato `percentual` com 12,5 | Pedir 0,125 para dizer 12,5% |
| Idioma do produto para separador e símbolo | Trocar vírgula por ponto no texto da tela |
| Masked input para CEP e CPF | Number input para um código, que perde o zero à esquerda |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/number-input.tsx`, em cima do `Input` (o símbolo e a unidade são o `prefix` e o `suffix` dele). Formatação e validação em `registry/cit/lib/br/numeros.ts`.

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel` |
| Campo | `FieldControl` com o `NumberInput` dentro |
| Símbolo ou sinal | `prefix` ou `suffix` do `Input`, calculado pelo idioma |
| Unidade | `unidade`, vira `suffix` |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |
| Valor do envio | `<input type="hidden">`, criado pelo `name` |

**Props:** `formato` (`"decimal"`, `"moeda"`, `"percentual"`), `locale` (padrão `"pt-BR"`), `moeda` (padrão `"BRL"`), `casasMinimas`, `casasMaximas`, `min`, `max`, `step` (padrão 1), `unidade`, `name`, `size` (`"default"` ou `"sm"`), `value` e `defaultValue` (número), `onValueChange(valor | undefined)`, `stepButtons` (mostra os botões de mais e menos no fim do campo; padrão `false`), `incrementLabel` e `decrementLabel` (nomes acessíveis dos botões; padrão "Aumentar" e "Diminuir").

Os botões de mais e menos usam a mesma regra das setas, se desabilitam no mínimo e no máximo e ficam fora da ordem do Tab, como no padrão de spinbutton da WAI-ARIA: pelo teclado, as setas fazem o mesmo.

```tsx
<NumberInput formato="moeda" min={1} max={100000} value={valor} onValueChange={setValor}
  onBlur={() => setErro(validarNumero(valor, { minimo: 1, maximo: 100000, formato: "moeda" }))} />
<NumberInput unidade="kg" casasMaximas={1} />
<NumberInput formato="percentual" />
```

## O que muda no código

Nada pendente.
