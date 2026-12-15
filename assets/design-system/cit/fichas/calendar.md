# Calendar

**Para que serve:** mostrar um mês e deixar a pessoa escolher um dia, vários dias ou um período, clicando na grade.
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/calendar.tsx` (sobre o `react-day-picker`, versão 10)

O Calendar é a peça de dentro dos seletores de data. Em formulário, quase sempre ele aparece dentro de um **Date Picker**, **Date Range Picker** ou **Date Time Picker**, e não solto.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A grade do mês fica sempre aberta na tela: painel da escala de plantão do grupo, janela de mudanças da semana | A data é um campo de formulário (prazo do chamado, data de nascimento do solicitante) → **Date Picker** |
| Um filtro lateral escolhe o dia para listar os chamados dele | O valor é um período (abertos entre duas datas) → **Date Range Picker** |
| Você está montando um seletor de data novo, que ainda não existe no DS | O valor é data e hora (agendar o atendimento) → **Date Time Picker** |
| | A data só é exibida e nunca editada → texto comum, formatado no `locale` |
| | Cada dia precisa mostrar compromissos ou chamados dentro da célula → o Calendar não é agenda. Componente de agenda: **A decidir pela UX** |

**Parecidos:** a família Date Picker (Date Picker, Date Range Picker, Date Time Picker).

## Qual usar (família Date Picker)

Não há guia numerado para datas. Vale o "Qual usar?" da documentação antiga:

| Situação | Use |
|---|---|
| Uma data só, num campo | Date Picker (fecha ao escolher) |
| Início e fim | Date Range Picker (dois meses, atalhos e Aplicar) |
| Data e hora | Date Time Picker (dia, hora e Aplicar) |
| Grade aberta na tela, fora de campo | **Calendar** |

Datas bloqueadas (prazo no passado, nascimento no futuro) entram no tipo escolhido, pelo `disabledDates` dos seletores ou pelo `disabled` do Calendar.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Navegação | botões anterior e próximo (`button_previous`, `button_next`), variante `ghost`, com seta de 16px | Sim |
| Título do mês | `caption_label` (texto) ou `dropdowns` (listas de mês e ano) | Sim |
| Dias da semana | `weekdays` | Sim |
| Grade de dias | `month_grid`, com uma `CalendarDayButton` por dia | Sim |
| Número da semana | `week_number`, com `showWeekNumber` | Não |
| Rodapé | `footer` do `react-day-picker` | Não. Anunciado ao leitor de tela |

## Variantes

O Calendar não tem variante visual. O que muda é o modo de seleção e o cabeçalho.

| Forma | Nome no código | Quando usar |
|---|---|---|
| Um dia | `mode="single"` | O caso comum. É o que o Date Picker e o Date Time Picker usam |
| Vários dias soltos | `mode="multiple"` | Quando usar: **A decidir pela UX**. Nenhum seletor do DS usa hoje |
| Período | `mode="range"` | Início e fim. É o que o Date Range Picker usa |
| Dois meses lado a lado | `numberOfMonths={2}` | Período. Abaixo de 768px, os meses ficam um embaixo do outro |
| Cabeçalho com listas de mês e ano | `captionLayout="dropdown"` (ou `dropdown-months`, `dropdown-years`) | Proposta: data longe do mês atual, em que navegar mês a mês seria longo. **A decidir pela UX** |
| Número da semana | `showWeekNumber` | **A decidir pela UX** |
| Sem os dias dos meses vizinhos | `showOutsideDays={false}` | Só com dois meses, para o mesmo dia não aparecer duas vezes (documentação antiga). No resto, os dias vizinhos aparecem (padrão) |

## Tamanhos

Um só no código: célula de 32px (`--cell-size`). A tela pode trocar a variável por classe; a vitrine do @cit usa 40px a partir de 768px. Um tamanho maior para o Calendar aberto na tela, como opção do componente: **A decidir pela UX**.

## Conteúdo

- **Mês, dias da semana e datas saem do `locale`**, nunca de texto da tela. Os seletores usam o `DateLocaleProvider` da raiz do app e, sem ele, `ptBR`.
- **A semana começa no dia que o `locale` diz.** Com `ptBR`, domingo.
- **Rótulo:** o Calendar não tem rótulo próprio. Solto na tela, um título acima diz para que serve ("Escala de plantão"), e o Calendar recebe o nome acessível (`aria-label`).
- **Datas bloqueadas sem explicação** só quando o motivo é óbvio (dia já passou). Se não for, a ajuda ou o rodapé diz o motivo ("Fins de semana sem atendimento").

## Estados

Estados de cada dia:

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Número de 14px, fundo transparente | Sempre |
| Hover | Fundo `--accent` | Ponteiro em cima |
| Hoje | Fundo `--accent` no dia | A data de hoje |
| Selecionado | Fundo `--primary`, texto `--primary-foreground` | Dia escolhido (`single` e `multiple`) |
| Início e fim do período | Fundo `--primary`, cantos arredondados só do lado de fora | `range` |
| Meio do período | Fundo `--accent`, sem raio | Dias entre o início e o fim |
| Fora do mês | Texto `--muted-foreground` | Dias dos meses vizinhos |
| Foco | Borda `--ring` e anel de 3px a 50% | Navegando pelo teclado |
| Desabilitado | Texto `--disabled-text`. Hoje também ganha opacidade de 50% do Button (ver "O que muda no código") | Dia que não pode ser escolhido |

Navegação: o botão anterior ou próximo sem mês para ir fica com **opacidade de 50%** (decisão 4: controles usam opacidade; a decisão está em revisão por causa da paleta da decisão 17, que pede estados sem opacidade).

**Hoje, hover e meio do período usam a mesma cor** (`--accent`). Ver "O que muda no código".

## Comportamento

- **Teclado** (do `react-day-picker`): Tab entra na grade, num ponto só (o dia selecionado ou hoje). Setas andam um dia ou uma semana. Page Up e Page Down trocam o mês; com Shift, o ano. Home e End vão ao começo e ao fim da semana. Enter ou Espaço escolhem o dia. Os botões de navegação e as listas de mês e ano são paradas de Tab à parte.
- **Período:** o primeiro clique marca o início e o segundo, o fim. Clicar antes do início troca a ordem sozinho.
- **Ao escolher**, o Calendar só avisa a tela (`onSelect`). Fechar e aplicar são do seletor que o usa: o Date Picker fecha ao escolher; o Date Range Picker e o Date Time Picker esperam o Aplicar.
- **Trocar de mês** é anunciado ao leitor de tela (o título do mês é uma região `aria-live`).

## Responsivo

- Abaixo de 768px, dois meses ficam um embaixo do outro.
- A célula de 32px fica abaixo dos 44px de área de toque no celular. Célula maior no celular: **A decidir pela UX**.
- Dentro de Popover, o Calendar precisa caber na largura da tela: com dois meses no celular, o seletor rola por dentro, nunca corta.

## Acessibilidade

- **Nome acessível** no Calendar solto (`aria-label`). Dentro dos seletores, quem nomeia é o campo.
- **Cada dia tem nome completo** ("segunda-feira, 15 de dezembro de 2026"), e não só o número.
- **Hoje e selecionado não só pela cor:** o nome do dia diz "hoje" e "selecionado". Hoje esses dois termos saem em inglês (ver "O que muda no código").
- Dia bloqueado continua no nome acessível, marcado como indisponível.
- Foco sempre visível no dia.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Date Picker no campo "Prazo" do chamado | Calendar solto dentro do formulário, ocupando a coluna |
| Date Range Picker para "Abertos entre" | Dois Calendar `single`, um para o início e outro para o fim |
| Bloquear os dias sem atendimento com `disabled` e dizer o motivo | Deixar escolher o dia e só recusar ao salvar |
| Mês e dias pelo `locale` do app | Nomes de mês escritos à mão na tela |
| Calendar aberto no painel da escala de plantão do grupo | Calendar como agenda, com chamados escritos dentro das células |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: célula de 32px (`--cell-size`, `--spacing(8)`); padding de 16px em volta; 16px entre o título e a grade e entre dois meses; 8px entre as semanas. Número do dia de 14px, peso 400; dias da semana de 12,8px (`0.8rem`) em `--muted-foreground`; título do mês de 14px, peso 500. Botões de navegação de 32px, variante `ghost`, seta de 16px. Raio de 8px (`--radius-md`) no dia e nas pontas do período. Fundo `--background` solto; transparente dentro de Card e Popover.

## O que muda no código

- **Dia desabilitado apagado duas vezes:** a classe `disabled` usa `text-disabled-text` (o comentário diz "cinza real, não opacidade"), mas o botão do dia usa `buttonVariants`, que tem `disabled:opacity-50`, e o `react-day-picker` põe `disabled` no botão. O dia fica com as duas coisas. Escolher uma, depois da revisão da decisão 4.
- **Hoje, hover e meio do período iguais:** os três usam `--accent`. Hoje precisa de uma marca própria (peso, ponto ou borda). Qual: **A decidir pela UX**.
- **Leitor de tela em inglês:** os seletores passam o `ptBR` do `date-fns`, que não traz os rótulos do `react-day-picker`. "Today", "selected", "Go to the Next Month" e os nomes das listas saem em inglês. O pacote tem um `pt-BR` próprio, em `react-day-picker/locale`, com os rótulos; ou os rótulos entram por prop (ADR-0014).
- **Calendar solto em inglês:** o Calendar não lê o `DateLocaleProvider`; só os seletores leem. Sem `locale` passado, a grade sai em inglês. A vitrine do @cit mostra isso (`preview-02/upcoming-payments.tsx`).
- **Lista de meses fora do `locale`:** o `formatMonthDropdown` usa `toLocaleString("default")`, a língua do navegador, e não o `locale` passado.
- **Tamanho dos dias da semana:** `text-[0.8rem]` (12,8px), número solto, fora da escala. O mesmo no número da semana.
- **Área de toque de 44px no celular:** nada no código garante.
- **Foco da lista de mês e ano:** usa `shadow-flat` e borda `--input`, como os campos, mas não há estado de erro nem de desabilitado para ela.
- **Exemplo na vitrine:** o único uso é a demonstração `preview-02`, em inglês. O script de medidas precisa de um exemplo do Calendar em pt-BR.

Diferenças entre a documentação e o código:
- A documentação antiga não tem entrada do Calendar, só da família Date Picker. Esta ficha passa a ser a regra do Calendar.
- A família Date Picker traz "Label (opcional)". A regra de campo é rótulo sempre visível (ficha do Field).
