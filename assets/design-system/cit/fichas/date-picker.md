# Date Picker

**Para que serve:** escolher num campo de formulário uma data, um período (início e fim) ou uma data com hora, olhando o mês num calendário que abre embaixo do campo.
**Status:** `stable` (0.0.0), nos três: `date-picker`, `date-range-picker` e `date-time-picker` · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro seguem a ficha do [Field](field.md); a grade do mês segue a do [Calendar](calendar.md); as datas, o período e a hora seguem as [Validações BR](validacoes-br.md).

Esta ficha cobre a família: o Date Picker (uma data), o Date Range Picker (período) e o Date Time Picker (data e hora). Os três têm o mesmo campo; muda o que abre embaixo dele.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A data é perto de hoje e o dia da semana importa: prazo do chamado, data de entrega, dia da visita | A pessoa já sabe a data de cor e ela pode estar longe de hoje (nascimento, data de um documento) → **Masked input**, predefinição `data` |
| O valor é um período: abertos entre duas datas, vigência de um contrato | Só a hora importa (início de expediente, hora de corte) → **Time picker** |
| O valor é um momento: agendar o atendimento num dia e numa hora | A grade do mês fica sempre aberta na tela, fora de campo → **Calendar** |
| | A data só é exibida e nunca editada → texto comum, formatado no idioma (ficha [Formatos regionais](formatos-regionais.md)) |
| | Uma duração com uma unidade só ("3 dias") → **Number input** com unidade; em horas e minutos ("2h30") → **Masked input** com a predefinição `duracao` |

**Parecidos:** Calendar, Masked input (data digitada) e Time picker.

## Qual usar

Não há guia numerado para datas. Vale o "Qual usar?" da documentação antiga:

| Situação | Use |
|---|---|
| Uma data só | `date-picker`: escolhe e fecha |
| Início e fim | `date-range-picker`: dois meses, atalhos, contador de dias e Aplicar |
| Data e hora | `date-time-picker`: o dia, a hora e Aplicar |
| Há limites de negócio (prazo no passado, nascimento no futuro) | O tipo escolhido, com as datas bloqueadas |

Nunca monte um período com dois Date Picker soltos, nem um momento com um Date Picker e um Time picker soltos.

## Variantes e tamanhos

| Variante | Identificador | O que abre | Confirma |
|---|---|---|---|
| Uma data | `date-picker` | Um mês (Calendar `single`) e, se o campo pode voltar ao vazio, o rodapé com "Limpar" | Ao escolher o dia: escolhe e fecha |
| Período | `date-range-picker` | Coluna de atalhos à esquerda, dois meses lado a lado (Calendar `range`, sem os dias dos meses vizinhos) e o rodapé com "Limpar", o contador de dias e "Aplicar" | No "Aplicar" |
| Data e hora | `date-time-picker` | Um mês (Calendar `single`), o campo de hora embaixo e o rodapé com "Limpar" e "Aplicar" | No "Aplicar", ou Enter no campo de hora |

| Tamanho | Altura do campo | Identificador | Quando usar |
|---|---|---|---|
| Médio | 40px | `default` | Formulários. A mesma altura do Input, do Select e do Button padrão |
| Pequeno | 32px | `sm` | Filtros acima de tabela, barra de ferramentas, cabeçalho de card. Uso denso no computador (decisão 18) |

O tamanho muda só a altura do campo. O que abre embaixo é igual nos dois.

**Cabeçalho do mês com listas de mês e ano:** a ficha do Calendar manda usar as listas quando a data pode estar a mais de um ano do mês atual (contrato, vencimento distante). Os três seletores oferecem, com o primeiro e o último mês que as listas alcançam.

## Especificação

### Anatomia

Campo, igual nas três variantes:

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível (ou nome acessível, fora de formulário) |
| 2 | Campo, com a borda: um botão que abre o painel | Sim |
| 3 | Ícone de calendário, à esquerda | Sim |
| 4 | Valor formatado ou placeholder | Sim |
| 5 | Ajuda ou erro (do Field) | Não. Embaixo do campo; o erro no lugar da ajuda |

Painel, que abre embaixo do campo, alinhado ao começo dele:

| # | Parte | `date-picker` | `date-range-picker` | `date-time-picker` |
|---|---|---|---|---|
| 6 | Coluna de atalhos | Não | Sim, à esquerda | Não |
| 7 | Mês (Calendar) | Um | Dois, lado a lado | Um |
| 8 | Campo de hora, com o rótulo "Hora" e a seta que abre a lista de horários | Não | Não | Sim |
| 9 | Lista de horários | Não | Não | Abre embaixo do campo de hora |
| 10 | Rodapé | Só "Limpar", à direita, e só com data escolhida | "Limpar" à esquerda, contador de dias no meio, "Aplicar" à direita | "Limpar" à esquerda, "Aplicar" à direita |

### Medidas do campo

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura | 40px | 32px | `h-10`, `h-8` (tamanhos do Button) |
| Padding | 16px nas laterais, 8px em cima e embaixo | 16px nas laterais | `px-4`, `py-2` |
| Espaço entre o ícone e o valor | 8px | 8px | `gap-2` |
| Ícone | 16px | 16px | `size-4` (decisão 7) |
| Raio | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Sombra | `--sh-flat` | `--sh-flat` | `shadow-flat` |
| Largura | a toda | a toda | `w-full` |
| Fonte | 14px, peso 400 | igual | `text-sm`, `font-normal` |

### Medidas do painel

| Medida | Valor | Origem |
|---|---|---|
| Distância do campo | 4px abaixo, alinhado ao começo | deslocamento 4, alinhamento `start` |
| Painel | largura do conteúdo, sem padding próprio; borda de 1px, raio de 8px | `w-auto`, `p-0`, `border`, `rounded-md` |
| Grade do mês | a do Calendar `default`: célula de 32px, 44px abaixo de 768px, padding de 16px | ficha do Calendar |
| Coluna de atalhos | 160px de largura, padding de 8px, 4px entre os atalhos, borda de 1px do lado do mês | `w-40`, `p-2`, `gap-1`, `border-e` |
| Atalho | padding de 8px, raio de 8px, texto alinhado ao começo | `px-2 py-2`, `rounded-md`, `text-start` |
| Área do campo de hora | padding de 16px, 8px entre rótulo, campo e erro, borda de 1px em cima | `p-4`, `gap-2`, `border-t` |
| Campo de hora | o Input `default` (40px), com a seta de 16px na ponta direita | ficha do Input |
| Lista de horários | a largura do campo de hora (no mínimo 128px), 4px abaixo dele, altura máxima de 256px (ou o espaço que houver), padding de 4px, raio de 8px | `w-(--anchor-width)`, `min-w-32`, `max-h-[min(var(--available-height),16rem)]`, `p-1`, `rounded-md` |
| Horário da lista | padding de 8px, raio de 4px; no mínimo 44px de altura abaixo de 768px | `px-2 py-2`, `rounded-sm`, `max-md:min-h-11` |
| Rodapé do `date-range-picker` e do `date-time-picker` | padding de 16px, 16px entre as partes, borda de 1px em cima; botões no tamanho `default` (40px) | `p-4`, `gap-4`, `border-t` |
| Rodapé do `date-picker` | padding de 8px, borda de 1px em cima; botão no tamanho `sm` (32px) | `p-2`, `border-t` |

### Cores por estado

Campo:

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | `--foreground`; placeholder em `--muted-foreground` | `--input` |
| Hover | sem fundo de hover no claro; no escuro, `--input` a 50%, igual ao Select, ao Combobox e ao Input (decidido em 18/12/2026) | igual ao padrão | `--input` |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, também o placeholder e o ícone | `--disabled-border`, sem sombra |
| Somente leitura | nenhum | `--foreground`; vazio ("Não informado") em `--muted-foreground` | nenhuma, sem sombra (decidido em 20/12/2026) |

Painel:

| Parte | Fundo | Texto | Borda e sombra |
|---|---|---|---|
| Painel | `--popover` | `--popover-foreground` | borda `--border`; sombra `--sh-priority` |
| Dias do mês | os da ficha do Calendar | | |
| Atalho | transparente; `--accent` no hover | `--foreground` | |
| Atalho ativo (o período escolhido é o do atalho) | `--primary`; `--primary-hover` no hover | `--primary-foreground` | |
| Contador de dias | | `--primary-ink` (decidido em 21/12/2026) | |
| Horário destacado na lista | `--accent` | `--accent-foreground` | pelo teclado, contorno de 2px em `--ring` por dentro, como a opção do Select (corrigido em 21/12/2026) |
| Lista de horários | `--popover` | `--popover-foreground` | borda `--border`; sombra `--sh-priority` |
| Erro da hora | | `--destructive-ink` (decisão 6) | |
| Divisões (coluna de atalhos, área da hora, rodapé) | | | `--border` |

Os botões do rodapé seguem a ficha do Button: "Limpar" é a variante Link e "Aplicar" é a Primário.

### Tipografia

- Valor e placeholder do campo: `text-body` (14px).
- Atalho e contador de dias: `text-label` (14px, peso 500).
- Rótulo "Hora": o do Field. Horários da lista: `text-body` (14px), com números de largura igual.
- Erro da hora: `text-label` (14px, peso 500).
- Grade do mês: ver a ficha do Calendar.

## Conteúdo

- **Rótulo sempre visível**, acima do campo. Curto, um substantivo: "Prazo", "Período de abertura", "Agendado para". Sem dois-pontos no fim.
- **Formato do valor:** sai do idioma, nunca do texto da tela. Em pt-BR, dd/mm/aaaa no `date-picker`, "dd/mm/aaaa a dd/mm/aaaa" no `date-range-picker` e "dd/mm/aaaa hh:mm" (24 horas) no `date-time-picker`.
- **Placeholder padrão:** "Selecionar data", "Selecionar período" e "Selecionar data e hora". O placeholder não substitui o rótulo.
- **Atalhos do período**, nesta ordem: Hoje, Ontem, Últimos 7 dias, Este mês, Mês anterior, Este trimestre, Trimestre anterior, Este ano. "Este mês", "Este trimestre" e "Este ano" vão do começo do período até hoje. Modelo herdado do seletor de período anterior, mantido por já estar validado com quem usa.
- **Contador de dias:** "1 dia selecionado", "15 dias selecionados", com o plural do idioma. Conta o início e o fim.
- **Campo de hora:** rótulo "Hora", placeholder "hh:mm", seta com o nome "Mostrar horários". A lista de horários vai de 30 em 30 minutos. Sem valor, a hora começa em 00:00.
- **Botões do rodapé:** "Limpar" e "Aplicar".
- **Mensagens de erro:** as das Validações BR. Data: "Data inválida. Use dd/mm/aaaa."; período: "Informe o início e o fim do período." e "O início precisa ser antes do fim."; hora: "Hora inválida. Use hh:mm, de 00:00 a 23:59."; obrigatório: "Informe a data.".
- **Datas bloqueadas:** sem explicação só quando o motivo é óbvio (dia que já passou). Se não for, a ajuda do campo diz o motivo ("Sem atendimento aos fins de semana").
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo (decisão 14).
- **Largura:** o campo ocupa a coluna do grid. O `date-picker` cabe numa coluna menor; o `date-range-picker` e o `date-time-picker` pedem uma coluna maior, para o valor não cortar.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Placeholder em `--muted-foreground` | Sem valor |
| Preenchido | O valor no formato do idioma | Com valor aplicado |
| Aberto | O painel embaixo do campo | Depois do clique, Enter ou Espaço |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18) | Campo com o foco do teclado |
| Erro | Borda `--destructive` sólida, mensagem embaixo (do Field) | Valor que não passou na validação. No período, o erro fica embaixo do campo inteiro, que tem o início e o fim |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto e ícone `--disabled-text`, sem sombra. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Sem caixa: a data, o período ("01/12/2026 a 05/12/2026") ou a data e hora formatados em texto comum, 14px em `--foreground`, 4px abaixo do rótulo, sem o ícone do calendário. Vazio: "Não informado" em `--muted-foreground`. Cursor comum; o texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto. Não abre (decidido em 20/12/2026; medidas na ficha do Input) | O valor existe e é mostrado, mas a pessoa não pode mudar |
| Atalho ativo | Fundo `--primary` no atalho | O período escolhido no mês é igual ao de um atalho, mesmo escolhido à mão |
| Aplicar desabilitado | O botão Primário desabilitado | `date-time-picker` sem dia escolhido, ou com a hora inválida; `date-range-picker` com só o início escolhido (decidido em 18/12/2026). No período sem nada escolhido, o "Aplicar" continua ativo, para o "Limpar" esvaziar o campo (decidido em 18/12/2026) |

Desabilitado ou somente leitura: a mesma regra do Input.

## Comportamento e teclado

- **Abre** com clique, Enter ou Espaço no campo. O mês abre no mês do valor; sem valor, no mês de hoje. Ao abrir de novo, volta ao mês do valor, mesmo que a pessoa tenha navegado antes de fechar.
- **O foco vai para a grade** ao abrir, no dia escolhido ou em hoje. O teclado da grade é o da ficha do Calendar (setas, Page Up e Page Down, Home e End, Enter).
- **Fecha** com Esc ou clicando fora, e o foco volta ao campo.
- **`date-picker`:** escolher o dia aplica e fecha. "Limpar" só aparece com data escolhida e quando o campo pode ficar vazio; apaga a data e fecha.
- **`date-range-picker`:** o primeiro clique marca o início e o segundo, o fim; clicar antes do início troca a ordem sozinho. Até o segundo clique o fim fica vazio, o contador não aparece e o "Aplicar" fica desabilitado; com o período completo, o clique seguinte recomeça pelo início (corrigido em 21/12/2026). O mesmo dia pode ser início e fim, a menos que a tela peça dias diferentes. Um atalho preenche o período e leva o mês ao início dele. "Limpar" apaga a escolha e deixa o painel aberto. Nada vale até o "Aplicar"; fechar sem aplicar descarta a escolha. O "Aplicar" fica desabilitado com só o início escolhido, como no `date-time-picker` sem o dia; **sem nada escolhido, fica ativo**, e aplicar o vazio é como o "Limpar" esvazia o campo (decidido em 18/12/2026).
- **`date-time-picker`:** o dia escolhido e a hora só valem no "Aplicar". A hora é digitada do jeito que a pessoa escreve, como no Time picker: "930", "9:30" e "1430" viram 09:30 e 14:30. Só entram dígitos; os dois pontos entram sozinhos. A hora é conferida ao sair do campo, no Enter e no "Aplicar"; a mensagem de erro aparece só depois disso. A lista de horários abre filtrada pelo que foi digitado, ou inteira pela seta, já rolada até a hora do campo; aberta pela seta para baixo do teclado, o destaque começa na hora do campo (ou na seguinte), e não em 00:00. A lista tem nome ("Horários") e a hora do campo é anunciada como a opção selecionada (corrigido em 21/12/2026). Enter com um horário destacado na lista escolhe o horário; sem destaque, aplica. A hora pode ser digitada antes de escolher o dia, mas o "Aplicar" só funciona com o dia escolhido e a hora válida. "Limpar" apaga o dia e volta a hora a 00:00.
- **Ordem do Tab no painel:** a navegação do mês, a grade, os atalhos (no período), o campo de hora e a seta (na data e hora), e os botões do rodapé.
- **Datas bloqueadas** não podem ser escolhidas na grade.
- **Validação:** a da ficha do Field e das Validações BR. O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido (decisão 14).

## Responsivo

- No celular, o campo ocupa a largura toda.
- O painel precisa caber na largura da tela: se não couber, rola por dentro, nunca corta (ficha do Calendar).
- Abaixo de 768px, a célula do dia vai a 44px (ficha do Calendar), os atalhos e a seta do campo de hora ganham a área de toque de 44 × 44px e os horários da lista vão a 44px de altura (decisão 18).
- No `date-range-picker`, abaixo de 768px, os dois meses ficam um embaixo do outro. Os atalhos vão para cima dos meses, numa fila que rola de lado (decidido em 18/12/2026).
- O `sm` (32px) é para uso denso no computador; no celular, prefira o tamanho padrão.
- O campo de hora abre o teclado numérico no celular (`inputmode="numeric"`), no formato padrão hh:mm.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field. O campo é um botão (`button`) que anuncia que abre um painel (`aria-haspopup="dialog"`) e se está aberto (`aria-expanded`).
- **Campo sem rótulo visível** (filtro numa barra): nome acessível obrigatório (`aria-label`). O valor dentro do campo não vira nome.
- **Erro, ajuda e obrigatório** chegam ao leitor de tela pelo Field (`aria-invalid`, `aria-describedby`, `aria-required`). O asterisco é escondido do leitor de tela.
- **Somente leitura** é anunciado como tal (`aria-readonly`). O valor é um texto com papel de caixa de texto, que entra no Tab e leva o nome do rótulo (decidido em 20/12/2026).
- **Cada dia tem nome completo**, com "hoje" e "selecionado" (ficha do Calendar).
- **Atalho ativo:** anunciado como pressionado (`aria-pressed`), e não só pela cor.
- **Campo de hora:** rótulo "Hora" ligado ao campo; a seta tem nome ("Mostrar horários"); a hora inválida liga a mensagem ao campo (`aria-invalid`, `aria-describedby`) e é anunciada assim que aparece (`role="alert"`).
- **Contador de dias:** texto, não só cor.
- **O painel que abre tem nome,** nos três: o do campo (o rótulo ou o nome acessível dele), e não só "caixa de diálogo" (corrigido em 21/12/2026).
- Foco sempre visível, no campo, na grade, nos atalhos, no campo de hora e nos botões.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `date-range-picker` para "Abertos entre" | Dois `date-picker` soltos, um para o início e outro para o fim |
| `date-time-picker` para agendar o atendimento | Um `date-picker` e um Time picker soltos para o mesmo momento |
| Masked input para a data de nascimento | Fazer a pessoa navegar 40 anos mês a mês no calendário |
| Bloquear o fim de semana e dizer o motivo na ajuda | Deixar escolher o dia e só recusar ao salvar |
| "Limpar" antes, "Aplicar" por último, à direita | "Aplicar" à esquerda do "Limpar" |
| Rótulo "Prazo" acima do campo | Placeholder "Selecione o prazo" e nenhum rótulo |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/date-picker.tsx`, `registry/cit/ui/date-range-picker.tsx` e `registry/cit/ui/date-time-picker.tsx`, todos sobre `Popover` e `Calendar` (`registry/cit/ui/calendar.tsx`). O campo é um `Button` `variant="secondary"` com o `fieldTriggerClass` (borda e fundo de campo), de `registry/cit/lib/utils.ts`. No somente leitura, o campo vira um `div` com o `readOnlyValueClass` e o `readOnlyValueProps` do mesmo arquivo.

| Contrato | `DatePicker` | `DateRangePicker` | `DateTimePicker` |
|---|---|---|---|
| Valor | `value: Date`, `onChange(date)` | `value: DateRange` (`{ from, to }`), `onChange(range)` | `value: Date`, `onChange(date)` |
| Tamanho | `size="sm"` ou `"default"` (padrão) | igual | igual |
| Placeholder | `placeholder` (padrão "Selecionar data") | `placeholder` (padrão "Selecionar período") | `placeholder` (padrão "Selecionar data e hora") |
| Desabilitado, somente leitura | `disabled`, `readOnly` | igual | igual |
| Valor vazio no somente leitura | `emptyLabel` (padrão "Não informado") | igual | igual |
| Datas bloqueadas | `disabledDates` (matcher do `react-day-picker`) | `disabledDates` | `disabledDates` |
| Cabeçalho do mês | `captionLayout` (`"label"`, padrão, ou `"dropdown"`, `"dropdown-months"`, `"dropdown-years"`), com `startMonth` e `endMonth` | igual | igual |
| Field e nome acessível | `aria-invalid`, `aria-describedby`, `aria-required` (o `FieldControl` injeta), `aria-label` e `aria-labelledby`: vão para o botão do campo | igual | igual |
| Idioma | `locale` do `date-fns`; sem ele, o do `DateLocaleProvider`, senão `ptBR` | igual | igual |
| Formato | `dateFormat` (padrão `"dd/MM/yyyy"`) | `dateFormat` (padrão `"dd/MM/yyyy"`) e `rangeSeparator` (padrão `"a"`) | `dateFormat` (padrão `"dd/MM/yyyy HH:mm"`) |
| Limpar | `onClear` (sem ele, o rodapé não aparece) e `clearLabel` (padrão "Limpar") | `clearLabel` | `clearLabel` |
| Aplicar | | `applyLabel` (padrão "Aplicar") | `applyLabel` |
| Atalhos e contador | | `presetLabels` (parcial; chaves `hoje`, `ontem`, `7d`, `mes`, `mes-ant`, `tri`, `tri-ant`, `ano`), `dayCountLabel(dias)` | |
| Hora | | | `timeFormat` (padrão `"HH:mm"`, com máscara), `timeStep` (padrão 30), `timeLabel` ("Hora"), `timePlaceholder` ("hh:mm"), `timeListLabel` ("Mostrar horários"), `timeListName` (nome da lista, "Horários"), `invalidTimeLabel` ("Hora inválida. Use hh:mm, de 00:00 a 23:59.") |
| Identificador | `id` (vai no campo) | igual | igual; o campo de hora recebe `id` + `-time` |

O que o React já faz sozinho:
- Controla o mês exibido e volta ao mês do valor a cada abertura.
- Na data e hora, a hora digitada no formato padrão é lida pelo `lerHora` das Validações BR (`registry/cit/lib/br/datas.ts`), a mesma leitura do Time picker.
- No período e na data e hora, guarda a escolha num estado pendente e só chama o `onChange` no "Aplicar". Fechar sem aplicar descarta.
- No período, detecta o atalho ativo comparando as datas, e usa `numberOfMonths={2}` com `showOutsideDays={false}`.
- Na data e hora, mascara a hora (`HH:mm`), normaliza "930" para "09:30", valida ao sair, no Enter e no "Aplicar", e monta a lista de horários com o `Autocomplete` do Base UI.
- Somente leitura (decidido em 20/12/2026): o painel não abre, e o botão dá lugar a um `div` com `role="textbox"`, `aria-readonly`, `tabIndex` 0, o mesmo `id` e as ligações do `Field`; o nome vem do rótulo do `Field` (`aria-labelledby` para `<id>-label`), ou do `aria-label` passado. Com `disabled`, vale o botão desabilitado.
- O hover do campo é o do Select (`hover:bg-background`; no escuro, `dark:hover:bg-input/50`), por cima do hover do Button secundário.
- No período, o atalho ativo marca `aria-pressed`; abaixo de 768px a coluna de atalhos vira uma fila acima dos meses, que rola de lado; o "Aplicar" fica desabilitado com só o início escolhido. Sem nada escolhido ele continua ativo, porque é assim que o "Limpar" esvazia o campo.
- Os botões "Limpar" usam `variant="link"`.

```tsx
<Field error={erro} required>
  <FieldLabel>Prazo</FieldLabel>
  <FieldControl>
    <DatePicker
      value={prazo}
      onChange={setPrazo}
      disabledDates={{ before: new Date() }}
    />
  </FieldControl>
</Field>

<DateRangePicker size="sm" value={periodo} onChange={setPeriodo} aria-label="Período" />

<DateTimePicker value={agendamento} onChange={setAgendamento} timeStep={15} />
```

## O que muda no código

Nada pendente.
