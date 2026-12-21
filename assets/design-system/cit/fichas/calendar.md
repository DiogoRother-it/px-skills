# Calendar

**Para que serve:** mostrar um mês e deixar a pessoa escolher um dia, vários dias ou um período, clicando na grade.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

O Calendar é a peça de dentro dos seletores de data. Em formulário, quase sempre ele aparece dentro de um **Date Picker**, **Date Range Picker** ou **Date Time Picker**, e não solto.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A grade do mês fica sempre aberta na tela: painel da escala de plantão do grupo, janela de mudanças da semana | A data é um campo de formulário (prazo do chamado, data de nascimento do solicitante) → **Date Picker** |
| Um filtro lateral escolhe o dia para listar os chamados dele | O valor é um período (abertos entre duas datas) → **Date Range Picker** |
| Você está montando um seletor de data novo, que ainda não existe no DS | O valor é data e hora (agendar o atendimento) → **Date Time Picker** |
| | A data só é exibida e nunca editada → texto comum, formatado no idioma da tela |
| | Cada dia precisa mostrar compromissos ou chamados dentro da célula → o Calendar não é agenda. Componente de agenda fica fora do DS até um produto pedir (decidido em 17/12/2026) |

**Parecidos:** a família Date Picker (Date Picker, Date Range Picker, Date Time Picker).

## Qual usar (família Date Picker)

Não há guia numerado para datas. Vale o "Qual usar?" da documentação antiga:

| Situação | Use |
|---|---|
| Uma data só, num campo | Date Picker (fecha ao escolher) |
| Início e fim | Date Range Picker (dois meses, atalhos e Aplicar) |
| Data e hora | Date Time Picker (dia, hora e Aplicar) |
| Grade aberta na tela, fora de campo | **Calendar** |

Datas bloqueadas (prazo no passado, nascimento no futuro) entram no tipo escolhido, pelas datas bloqueadas dos seletores ou do Calendar.

## Variantes

O Calendar não tem variante visual. O que muda é o modo de seleção e o cabeçalho.

| Forma | Identificador | Quando usar |
|---|---|---|
| Um dia | `single` | O caso comum. É o que o Date Picker e o Date Time Picker usam |
| Vários dias soltos | `multiple` | Fora do DS até um produto pedir (decidido em 17/12/2026). Nenhum seletor do DS usa hoje |
| Período | `range` | Início e fim. É o que o Date Range Picker usa |
| Dois meses lado a lado | dois meses | Período. Abaixo de 768px, os meses ficam um embaixo do outro |
| Cabeçalho com listas de mês e ano | `dropdown` (ou `dropdown-months`, `dropdown-years`); o padrão é `label` | Quando a data pode estar a mais de um ano do mês atual (nascimento, contrato), em que navegar mês a mês seria longo (decidido em 17/12/2026) |
| Número da semana | número da semana | Não usar: o DS não mostra o número da semana (decidido em 17/12/2026) |
| Sem os dias dos meses vizinhos | sem dias vizinhos | Só com dois meses, para o mesmo dia não aparecer duas vezes (documentação antiga). No resto, os dias vizinhos aparecem (padrão) |

## Tamanhos

| Tamanho | Identificador | Célula a partir de 768px | Abaixo de 768px | Quando usar |
|---|---|---|---|---|
| Padrão | `default` | 32px | 44px | Dentro dos seletores de data |
| Grande | `lg` | 40px | 44px | Calendar aberto na tela, fora de campo |

Abaixo de 768px, os dois ficam com a célula de 44px (área de toque, decisão 18). O `lg` é opção do componente, com 40px a partir de 768px (decidido em 17/12/2026).

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Navegação: botões anterior e próximo, no estilo `ghost`, com seta de 16px | Sim |
| 2 | Título do mês: texto, ou listas de mês e ano | Sim |
| 3 | Dias da semana | Sim |
| 4 | Grade de dias, com um botão por dia | Sim |
| 5 | Número da semana (não usar (decidido em 17/12/2026)) | Não |
| 6 | Rodapé, anunciado ao leitor de tela | Não |

### Medidas

Medidas do tamanho padrão. No `lg`, a célula do dia mede 40px a partir de 768px; o resto não muda.

| Medida | Valor | Origem |
|---|---|---|
| Célula do dia (e botões de navegação, altura do título) | 32px; 44px abaixo de 768px | `--cell-size` = `--spacing(8)`, `--spacing(11)` |
| Padding em volta | 16px | `p-4` |
| Espaço entre o título e a grade, e entre dois meses | 16px | `gap-4` |
| Espaço entre as semanas | 8px | `mt-2` |
| Raio do dia e das pontas do período | 8px | `rounded-md` = `--radius` |
| Seta de navegação | 16px | `size-4` |
| Largura com sete dias de 44px | 340px | |
| Listas de mês e ano | 8px entre elas; caixa com borda de 1px e raio de 8px; texto a 32px de altura, 8px à esquerda e 4px à direita, seta de 14px | `gap-2`, `border`, `rounded-md`, `h-8`, `ps-2 pe-1`, `size-3.5` |

### Cores por estado

| Estado do dia | Fundo | Texto |
|---|---|---|
| Padrão | transparente | herda (`--foreground`) |
| Hover | `--accent` | `--accent-foreground` |
| Hoje | `--accent` | `--accent-foreground`, peso 600 e ponto embaixo do número (decidido em 17/12/2026) |
| Selecionado (`single`, `multiple`) | `--primary` | `--primary-foreground` |
| Início e fim do período | `--primary` | `--primary-foreground` |
| Meio do período | `--accent`, sem raio | `--accent-foreground` |
| Fora do mês | transparente | `--muted-foreground` |
| Foco | igual ao estado | contorno de 2px em `--ring`, afastado 2px |
| Desabilitado | transparente | `--disabled-text` |

Calendar: fundo `--background` solto; transparente dentro de Card e Popover. Dias da semana e número da semana em `--muted-foreground`. Botão de navegação sem mês para ir: texto em `--disabled-text`. Listas de mês e ano: borda `--input`, sombra `--sh-flat`, foco com o contorno de `--ring`. **Erro e desabilitado iguais aos do Select** (decidido em 18/12/2026): no erro, borda `--destructive`; desabilitada, fundo `--disabled-bg`, borda `--disabled-border`, texto e seta `--disabled-text`, sem sombra e sem opacidade.

### Tipografia

- Número do dia: `text-body` (14px, peso 400), entrelinha 1. Hoje: peso 600 (decidido em 17/12/2026).
- Título do mês: `text-label` (14px, peso 500).
- Dias da semana e número da semana: 12px (`text-xs`), peso 400 (decidido em 18/12/2026), na escala.

## Conteúdo

- **Mês, dias da semana e datas saem do idioma (`locale`)**, nunca de texto da tela. Os seletores usam o idioma definido na raiz do app e, sem ele, pt-BR.
- **A semana começa no dia que o idioma diz.** Em pt-BR, domingo.
- **Rótulo:** o Calendar não tem rótulo próprio. Solto na tela, um título acima diz para que serve ("Escala de plantão"), e o Calendar recebe o nome acessível (`aria-label`).
- **Datas bloqueadas sem explicação** só quando o motivo é óbvio (dia já passou). Se não for, a ajuda ou o rodapé diz o motivo ("Fins de semana sem atendimento").

## Estados

Estados de cada dia:

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Número de 14px, fundo transparente | Sempre |
| Hover | Fundo `--accent` | Ponteiro em cima |
| Hoje | Fundo `--accent` no dia, número com peso 600 e ponto embaixo do número (decidido em 17/12/2026) | A data de hoje |
| Selecionado | Fundo `--primary`, texto `--primary-foreground` | Dia escolhido (`single` e `multiple`) |
| Início e fim do período | Fundo `--primary`, cantos arredondados só do lado de fora | `range` |
| Meio do período | Fundo `--accent`, sem raio | Dias entre o início e o fim |
| Fora do mês | Texto `--muted-foreground` | Dias dos meses vizinhos |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Desabilitado | Texto `--disabled-text`, sem opacidade (decisão 18) | Dia que não pode ser escolhido |

Navegação: o botão anterior ou próximo sem mês para ir fica com o texto em `--disabled-text`, sem opacidade (decisão 18).

Listas de mês e ano (decidido em 18/12/2026), com os estados do gatilho do Select:

| Estado | Como fica | Quando |
|---|---|---|
| Erro | Borda `--destructive` sólida | O Calendar está num campo com erro |
| Desabilitada | Fundo `--disabled-bg`, borda `--disabled-border`, texto e seta `--disabled-text`, sem sombra. Sem opacidade (decisão 18) | A navegação entre meses está travada |

**Hoje, hover e meio do período usam a mesma cor** (`--accent`). O que separa o hoje é o peso 600 e o ponto embaixo do número (decidido em 17/12/2026).

## Comportamento

- **Teclado:** Tab entra na grade, num ponto só (o dia selecionado ou hoje). Setas andam um dia ou uma semana. Page Up e Page Down trocam o mês; com Shift, o ano. Home e End vão ao começo e ao fim da semana. Enter ou Espaço escolhem o dia. Os botões de navegação e as listas de mês e ano são paradas de Tab à parte.
- **Período:** o primeiro clique marca o início e o segundo, o fim. Clicar antes do início troca a ordem sozinho.
- **Ao escolher**, o Calendar só avisa a tela. Fechar e aplicar são do seletor que o usa: o Date Picker fecha ao escolher; o Date Range Picker e o Date Time Picker esperam o Aplicar.
- **Trocar de mês** é anunciado ao leitor de tela (o título do mês é uma região `aria-live`).

## Responsivo

- Abaixo de 768px, dois meses ficam um embaixo do outro.
- Abaixo de 768px, a célula do dia (e as setas de mês) vai de 32 a 44px, para a área de toque de 44px (decisão 18). Os dias se encostam na grade, então uma área invisível maior que o dia cairia no vizinho: no Calendar quem cresce é a própria célula. Sete dias de 44px e o padding de 16px dão 340px de largura.
- Dentro de Popover, o Calendar precisa caber na largura da tela: com dois meses no celular, o seletor rola por dentro, nunca corta.

## Acessibilidade

- **Nome acessível** no Calendar solto (`aria-label`). Dentro dos seletores, quem nomeia é o campo.
- **Cada dia tem nome completo** ("segunda-feira, 15 de dezembro de 2026"), e não só o número.
- **Hoje e selecionado não só pela cor:** o nome do dia diz "hoje" e "selecionado", no idioma do Calendar.
- Dia bloqueado continua no nome acessível, marcado como indisponível.
- Foco sempre visível no dia.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Date Picker no campo "Prazo" do chamado | Calendar solto dentro do formulário, ocupando a coluna |
| Date Range Picker para "Abertos entre" | Dois Calendar `single`, um para o início e outro para o fim |
| Bloquear os dias sem atendimento e dizer o motivo | Deixar escolher o dia e só recusar ao salvar |
| Mês e dias pelo idioma do app | Nomes de mês escritos à mão na tela |
| Calendar aberto no painel da escala de plantão do grupo | Calendar como agenda, com chamados escritos dentro das células |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/calendar.tsx`, sobre o `DayPicker` do `react-day-picker` (versão 10). Exporta `Calendar`, `CalendarDayButton`, `DateLocaleProvider` e `useDateLocale`.

| Contrato | No React |
|---|---|
| Modo de seleção | `mode="single"`, `"multiple"` ou `"range"`, com `selected` e `onSelect` |
| Dois meses | `numberOfMonths={2}` |
| Cabeçalho | `captionLayout="label"` (padrão), `"dropdown"`, `"dropdown-months"` ou `"dropdown-years"` |
| Número da semana | `showWeekNumber` |
| Dias vizinhos | `showOutsideDays` (padrão `true`) |
| Datas bloqueadas | `disabled` no Calendar; `disabledDates` nos seletores |
| Idioma | `locale` do `date-fns`. Sem ele, o Calendar (solto ou nos seletores) lê o `DateLocaleProvider` da raiz e, sem provider, fica em pt-BR. Com um locale pt-BR sem rótulos (o `ptBR` do `date-fns`), os rótulos do leitor de tela vêm do `ptBR` de `react-day-picker/locale`; outro idioma passa um locale com `labels` ou a prop `labels` |
| Tamanho | `size="default"` (padrão; célula de 32px) ou `"lg"` (40px); abaixo de 768px, 44px nos dois |
| Estilo dos botões de navegação | `buttonVariant` (padrão `"ghost"`) |
| Erro das listas de mês e ano | `aria-invalid` no Calendar: marca `data-invalid` na raiz, e as listas ganham `border-destructive` |
| Listas de mês e ano desabilitadas | `disableNavigation` do `react-day-picker`, que marca `data-disabled="true"` na caixa da lista |
| Partes | `button_previous`, `button_next`, `caption_label`, `dropdowns`, `weekdays`, `month_grid`, `week_number`, `footer` (as chaves de `classNames` do `react-day-picker`); cada dia é um `CalendarDayButton` |

O que o React já faz sozinho:
- O teclado da grade vem do `react-day-picker`.
- O `CalendarDayButton` usa `buttonVariants({ variant: "ghost", size: "icon" })` direto, e não o `Button`: o dia é um número, e a regra de tooltip do botão só com ícone não se aplica. Leva o foco ao dia com `modifiers.focused`.
- O tamanho da célula é a variável `--cell-size`, que a tela troca por classe a partir de 768px.
- O hoje marca `data-today` no `CalendarDayButton`: número com peso 600 e um ponto de 4px na cor do texto, 4px acima da base da célula.
- A lista de meses usa o mês abreviado do idioma do Calendar (`formatMonthDropdown` com o `dateLib` do `react-day-picker`).
- Dias da semana e número da semana em `text-xs`.

```tsx
<Calendar
  mode="single"
  selected={dia}
  onSelect={setDia}
  locale={ptBR}
  disabled={{ dayOfWeek: [0, 6] }}
  aria-label="Escala de plantão"
/>
```

## O que muda no código

Nada pendente.
