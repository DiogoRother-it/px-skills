# Time picker

**Para que serve:** receber um horário de 24 horas (hh:mm) digitado do jeito que a pessoa escreve: "930", "9:30" e "9h30" viram 09:30.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/time-picker.tsx` (campo), `registry/cit/lib/br/datas.ts` (`lerHora`, `validarHora`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Só a hora importa: início de expediente, horário de uma janela de manutenção, hora de corte | Data e hora juntas → **Date Time Picker** |
| A pessoa sabe a hora e quer digitar rápido | A hora tem que sair de uma lista fechada (horários livres de uma agenda) → **Select** ou **Combobox** |
| | Uma duração ("2h30 de atendimento") → **Number input** com `unidade` |

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Ícone de relógio | `startIcon` (padrão `Clock`, 16px) | Sim. Troque pelo `startIcon`, ou passe `null` para tirar |
| Campo | `FieldControl` com o `TimePicker` dentro | Sim |
| Ajuda | `FieldDescription` | Não. "Digite 930, 9:30 ou 9h30." ajuda quem usa pela primeira vez |
| Erro | prop `error` do `Field` | Só com erro |
| Valor do envio | `<input type="hidden">`, criado pelo `name` | Só com `name` |

## Variantes

Uma só. O ícone na ponta esquerda segue o calendário do Date Picker.

## Tamanhos

Os do Input (decisão 18): médio (40, padrão) e `size="sm"` (32).

## Conteúdo

- **Placeholder** "hh:mm" (padrão, `placeholder`), o mesmo do campo de hora do Date Time Picker.
- **Erro** pelo `validarHora`: "Hora inválida. Use hh:mm, de 00:00 a 23:59."

## Como lê o que foi digitado

| Digitado | Vira |
|---|---|
| 9, 09, 9h, 9: | 09:00 |
| 930, 0930, 9:30, 9h30 | 09:30 |
| 1430, 14:30 | 14:30 |
| 24:00, 9:75, 14:3 | inválida (14:3 pode ser 14:03 ou 14:30) |

## Estados

Os do Input: padrão, foco, erro, desabilitado e somente leitura.

## Validação

- **Em tempo real, só a limpeza:** entram dígitos, ":" e "h", até 5 caracteres.
- **Ao sair do campo**, a hora válida volta como hh:mm. A inválida fica como foi digitada, para a pessoa corrigir, e a tela mostra o erro: `onValueChange(valor, { texto, valido })` diz se o texto é uma hora.
- O erro some assim que o valor fica válido (decisão 14).

## Comportamento

- **Controlado:** `value` e `onValueChange` em "hh:mm"; `undefined` com o campo vazio ou inválido.
- **Envio nativo:** com `name`, o formulário envia "hh:mm".
- Sem lista de horários e sem passo (de 30 em 30 minutos, por exemplo): **A decidir pela UX**.

## Responsivo

- Texto de 16px abaixo de 768px; campo na largura toda no celular.
- Teclado numérico. Ele não tem ":", e por isso "930" funciona.

## Acessibilidade

- Rótulo, ajuda e erro ligados pelo `Field`; o erro é anunciado quando aparece.
- O ícone é decorativo; o nome do campo vem do rótulo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Aceitar "930" e mostrar 09:30 ao sair | Exigir que a pessoa digite os dois pontos |
| Mostrar o erro ao sair do campo | Apagar a hora inválida que a pessoa digitou |
| Date Time Picker para agendar um dia e uma hora | Um Date Picker e um Time picker soltos para o mesmo momento |

## Medidas

As do [Input](input.md) com ícone: ícone de 16px a 8px do texto.

## O que muda no código

- **A decidir pela UX:** lista de horários e passo, como no Date Time Picker.
- **A decidir pela UX:** formato de 12 horas (AM e PM) para o inglês. Hoje é sempre 24 horas.
- O Date Time Picker tem a própria leitura da hora; unificar com o `lerHora` (que aceita "930" e "9h30") é trabalho de código, sem mudança de regra.
