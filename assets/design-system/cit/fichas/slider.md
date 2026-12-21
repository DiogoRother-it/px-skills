# Slider

**Para que serve:** escolher um valor, ou uma faixa entre dois valores, arrastando um marcador por uma trilha, quando ver a posição dentro da faixa ajuda mais que digitar o número.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro seguem a ficha do [Field](field.md).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor sai de uma faixa contínua e a precisão não importa: volume, opacidade, peso de um critério | O valor precisa ser exato (percentual de desconto, meta, reajuste) → **Number input** |
| Uma faixa com mínimo e máximo, para filtrar: prioridade entre 2 e 4, valor entre R$ 100 e R$ 500 | O valor é um dinheiro que a pessoa sabe de cor → **Number input** ou campo de moeda (ficha do Input) |
| Poucos valores fixos em passos iguais, que a pessoa compara pela posição: 0, 25, 50, 75, 100 | Poucas opções com nome, sem ordem numérica → **Radio Group** ou **Select** (Guia 1) |
| | Ligar ou desligar → **Switch** ou **Checkbox** (Guia 2) |
| | Mostrar um andamento que a pessoa não muda → **Progress** |

Regra da documentação antiga: use o Slider só quando a interação visual agrega valor. Para precisão crítica, use um campo de número.

## Qual usar

Não há guia numerado. Vale o "Qual usar?" da documentação antiga:

| Situação | Use |
|---|---|
| Um valor | Slider de um valor (`single`) |
| Um intervalo, com mínimo e máximo | Slider de faixa (`range`) |
| Valores discretos, com incremento definido | Slider com passo (`step`), e as marcas quando os valores precisam aparecer |

## Variantes e tamanhos

As três variantes são o mesmo componente: muda a quantidade de marcadores e o passo.

| Variante | Identificador | O que muda |
|---|---|---|
| Um valor | `single` | Um marcador. A trilha fica preenchida do mínimo até ele |
| Faixa | `range` | Dois marcadores. A trilha fica preenchida entre eles. Um não passa do outro: ao se encontrarem, o que está sendo arrastado empurra o outro |
| Com passo | `step` | O valor anda em incrementos fixos (de 10 em 10, por exemplo). Soma a `single` ou `range` |
| Com marcas | marcas | Traços e, se quiser, rótulos numa linha embaixo da trilha, nos valores escolhidos. Só na horizontal |
| Orientação | `horizontal` (padrão) ou `vertical` | Na vertical, a trilha fica em pé, com no mínimo 176px de altura. O vertical é só para controle de volume ou de nível dentro de um painel estreito; no formulário, sempre horizontal (decidido em 18/12/2026) |

Tamanho: um só.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Valor atual, ao lado do rótulo | Quando o número importa para a pessoa |
| 3 | Trilha | Sim |
| 4 | Faixa preenchida | Sim |
| 5 | Marcador: um no `single`, dois no `range` | Sim |
| 6 | Valor mínimo e máximo, nas pontas | Sim. São as marcas com rótulo nas duas pontas |
| 7 | Marcas: traço e rótulo opcional, embaixo da trilha | Não |
| 8 | Ajuda (do Field) | Não |

### Medidas

| Medida | Valor | Origem |
|---|---|---|
| Trilha | 6px de espessura, raio inteiro, a largura toda (na horizontal) | `h-1.5` (vertical `w-1.5`), `rounded-full`, `w-full` |
| Altura mínima na vertical | 176px | `min-h-44` |
| Marcador | 16px, redondo, borda de 1px | `size-4`, `rounded-full`, `border` |
| Sombra do marcador | `--sh-flat` | `shadow-flat` |
| Anel do marcador no hover | 2px | `ring-2` |
| Posição dos marcadores nas pontas | a borda do marcador encosta na ponta da trilha, sem passar dela | alinhamento `edge` |
| Área de toque do marcador | 44 × 44px abaixo de 768px | `touch-target` (decisão 18) |
| Linha das marcas | 8px abaixo da trilha, 16px de altura | `mt-2`, `h-4` |
| Traço da marca | 1px de largura, 4px de altura; 4px entre traço e rótulo | `w-px`, `h-1`, `gap-1` |
| Rótulo da marca | centrado no valor; o da ponta inicial alinha ao começo, o da ponta final, ao fim | |

### Cores por estado

| Parte | Padrão | Hover | Foco | Desabilitado |
|---|---|---|---|---|
| Trilha | `--muted` | igual | igual | `--disabled-border` |
| Faixa preenchida | `--primary` | igual | igual | `--disabled-fill` |
| Marcador | fundo `--background`, borda `--primary` | anel de 2px em `--border` | contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) | fundo `--disabled-bg`, borda `--disabled-fill` |
| Traço da marca | `--border` | | | |
| Rótulo da marca | `--muted-foreground` | | | |

Desabilitado em cores, sem opacidade (decisão 18), com o cursor de não permitido.

### Tipografia

- Rótulo das marcas: `text-body-sm` (12px).
- Rótulo do campo e valor atual: os do Field (`text-label`, 14px, peso 500).

## Conteúdo

- **Rótulo sempre visível**, acima da trilha: "Prioridade", "Faixa de valor".
- **Valor atual ao lado do rótulo** quando o número importa, no formato do idioma e com a unidade: "60%", "R$ 100 a R$ 500" (ficha [Formatos regionais](formatos-regionais.md)).
- **Mínimo e máximo à vista**, nas pontas, para a pessoa saber a escala.
- **Marcas** só nos valores que ajudam a ler a escala. Rótulo curto: o número com a unidade, ou uma palavra ("Baixa", "Alta").
- **Passo:** escolha um passo que divida a faixa em partes iguais (de 0 a 100, passo 10 ou 25).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Trilha `--muted`, faixa `--primary`, marcador branco com borda `--primary` | Sempre |
| Hover | Anel de 2px em `--border` no marcador | Ponteiro sobre o marcador |
| Arrastando | O marcador acompanha o ponteiro, preso aos passos | Arrastando o marcador ou tocando na trilha |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px, no marcador (decisão 18) | Marcador com o foco do teclado |
| Desabilitado | Trilha `--disabled-border`, faixa e borda do marcador `--disabled-fill`, fundo do marcador `--disabled-bg`. Sem opacidade (decisão 18) | O campo não se aplica agora |

O Slider não tem estado de erro: o valor sempre fica dentro da faixa e nos passos.

## Comportamento e teclado

- **Mouse e toque:** arrastar o marcador, ou tocar na trilha para levar o marcador mais próximo até ali.
- **Teclado:** Tab passa por cada marcador. Setas para a direita e para cima sobem um passo; para a esquerda e para baixo, descem. Page Up e Page Down (e Shift com as setas) andam 10 passos, ou seja, 10 vezes o passo, e sempre param num valor válido do passo; no mínimo e no máximo, param na ponta (decidido em 21/12/2026). Home e End vão ao mínimo e ao máximo; no `range`, até o outro marcador.
- **Faixa:** os dois marcadores não trocam de lugar. Arrastando um contra o outro, o arrastado empurra o outro.
- **Efeito:** dentro de formulário, o valor vale ao salvar, como os outros campos. Num filtro, segue a regra dos filtros (decisão 14): o rápido aplica na hora, o do painel de filtros avançados aplica com "Aplicar".

## Responsivo

- A trilha ocupa a largura do campo; no celular, a largura toda.
- Abaixo de 768px, cada marcador (16px) tem área de toque de 44 × 44px (decisão 18), sem mudar o desenho. No `range`, deixe a faixa larga o bastante para os dois marcadores não ficarem um em cima do outro.
- As marcas com rótulo precisam caber: no celular, use menos marcas, ou só as das pontas.

## Acessibilidade

- **Cada marcador é um controle deslizante** (`role="slider"`, com `aria-valuemin`, `aria-valuemax` e `aria-valuenow`), feito sobre o campo de faixa nativo do HTML.
- **Rótulo ligado**, pelo Field. No `range`, cada marcador tem nome próprio ("Valor mínimo", "Valor máximo"), e não o mesmo nome nos dois.
- **Valor com unidade para o leitor de tela** (`aria-valuetext`) quando o número sozinho não basta: "R$ 500", "60%", "Alta".
- **Orientação anunciada** na vertical (`aria-orientation="vertical"`).
- **As marcas são desenho:** escondidas do leitor de tela (`aria-hidden="true"`). O valor e os limites chegam pelo marcador.
- Foco sempre visível no marcador.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Slider de faixa para filtrar "valor entre" numa lista | Slider para o valor exato de um orçamento |
| Mostrar "60%" ao lado do rótulo | Deixar a pessoa adivinhar o número pela posição |
| Passo de 25 com as marcas 0, 25, 50, 75 e 100 | Passo de 7 numa faixa de 0 a 100 |
| Radio Group para Baixa, Média e Alta quando não há escala | Slider de três posições sem rótulo nenhum |
| Mínimo e máximo nas pontas | Trilha sem dizer a escala |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/slider.tsx`, sobre o `Slider` do Base UI (`@base-ui/react/slider`). Exporta `Slider` e o tipo `SliderMark`.

| Contrato | No React |
|---|---|
| `single` | `defaultValue={[50]}` ou `value={[n]}` (um marcador) |
| `range` | `defaultValue={[20, 80]}` ou `value={[a, b]}` (dois marcadores) |
| `step` | `step={10}`; passo grande com `largeStep` (padrão `10 * step`, decidido em 21/12/2026) |
| Faixa | `min` (padrão 0) e `max` (padrão 100) |
| Marcas | `marks`: lista de `{ value, label? }`. Só na horizontal |
| Orientação | `orientation="horizontal"` (padrão) ou `"vertical"` |
| Desabilitado | `disabled` |
| Mudança de valor | `onValueChange` (a cada movimento) e `onValueCommitted` (ao soltar) do Base UI |
| Formato do valor | `format` (opções do `Intl.NumberFormat`) e `locale` do Base UI |
| Nome e valor de cada marcador | `getAriaLabel(índice)` (no `range`: "Valor mínimo", "Valor máximo") e `getAriaValueText(valorFormatado, valor, índice)` (valor com unidade), repassados a cada `Slider.Thumb`; um `aria-label` vale para todos |
| Field | o `id` fica na raiz; os marcadores se ligam por `aria-labelledby` ao rótulo achado no DOM, o `<label for>` do `id` ou, sem ele, o rótulo do Field em volta, com o id que o rótulo já tem (corrigido em 21/12/2026: antes procurava `<id>-label`, que não é o id que o `FieldLabel` gera). Sem rótulo, use `aria-label`. A ajuda e o erro (`aria-describedby`) vão para cada marcador. O `aria-invalid` vai também ao campo de faixa de cada marcador (pelo `inputRef` do `Slider.Thumb`); o `aria-required` fica na raiz, porque o ARIA não prevê obrigatório no papel `slider` e o Slider sempre tem valor |
| Mínimo e máximo nas pontas | `marks` com o primeiro em `min` e o último em `max`, com rótulo no formato do idioma |
| Valor atual ao lado do rótulo | o produto monta: o `FieldLabel` e um texto com o valor formatado numa linha (`flex justify-between`), com o texto em `aria-hidden`, porque o valor já chega ao leitor de tela pelo marcador (`getAriaValueText`) |
| Demais | as props do `Slider.Root` do Base UI passam direto |

O que o React já faz sozinho:
- Teclado, arrastar, tocar na trilha e o empurrão entre os marcadores vêm do Base UI.
- Os marcadores ficam dentro da trilha nas pontas (`thumbAlignment="edge"`).
- Pinta cada parte no desabilitado pelo `data-disabled`, sem opacidade.
- Desenha as marcas numa linha abaixo da trilha, com a linha inteira (traços e rótulos) escondida do leitor de tela, e alinha os rótulos das pontas.
- O marcador usa o utilitário `touch-target` do tema e o `focus-ring`.

```tsx
<Field>
  <FieldLabel>Faixa de valor</FieldLabel>
  <Slider
    defaultValue={[100, 500]}
    min={0}
    max={1000}
    step={50}
    marks={[
      { value: 0, label: "R$ 0" },
      { value: 1000, label: "R$ 1.000" },
    ]}
  />
</Field>
```

## O que muda no código

Nada pendente.
