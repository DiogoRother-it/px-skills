# Time picker

**Para que serve:** receber um horário de 24 horas (hh:mm) digitado do jeito que a pessoa escreve: "930", "9:30" e "9h30" viram 09:30.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha. A leitura e a validação da hora são as da ficha [Validações BR](validacoes-br.md).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Só a hora importa: início de expediente, horário de uma janela de manutenção, hora de corte | Data e hora juntas → **Date Time Picker** |
| A pessoa sabe a hora e quer digitar rápido | A hora tem que sair de uma lista fechada (horários livres de uma agenda) → **Select** ou **Combobox** |
| | Uma duração em horas e minutos ("2h30 de atendimento") → **Masked input** com a predefinição `duracao`; com uma unidade só ("30 minutos") → **Number input** com unidade |

## Variantes

Uma só. O ícone na ponta esquerda segue o calendário do Date Picker.

## Tamanhos

Os do Input (decisão 18):

| Identificador | Altura | Uso |
|---|---|---|
| `default` | 40px | Formulário (padrão) |
| `sm` | 32px | Uso denso no computador |

## Especificação

### Anatomia

1. **Rótulo**: obrigatório, sempre visível.
2. **Ícone de relógio**: na ponta esquerda, 16px. Sim por padrão; a tela pode trocar o ícone ou tirar.
3. **Campo**: o Input com a hora.
4. **Ajuda**: opcional. "Digite 930, 9:30 ou 9h30." ajuda quem usa pela primeira vez.
5. **Erro**: só com erro.
6. **Valor do envio**: campo escondido (`<input type="hidden">`) com "hh:mm", só quando o campo tem nome no formulário (atributo `name`).

### Medidas

As do [Input](input.md) com ícone:

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura | 40px | 32px | `--control-h-md` e `--control-h-sm` |
| Espaçamento horizontal | 16px | 16px | `px-4` |
| Ícone | 16px | 16px | `size-4` |
| Distância do ícone ao texto | 8px | 8px | `gap-2` |
| Raio | 8px | 8px | `rounded-md` (`--radius`) |
| Borda | 1px | 1px | `border` |

### Cores

| Estado | Fundo | Borda | Texto | Ícone |
|---|---|---|---|---|
| Padrão | `--background` | `--input` | `--foreground`; placeholder `--muted-foreground` | `--muted-foreground` |
| Foco | `--background` | contorno de 2px `--ring` afastado 2px | `--foreground` | `--muted-foreground` |
| Erro | `--background` | `--destructive` | `--foreground` | `--muted-foreground` |
| Desabilitado | `--disabled-bg` | `--disabled-border` | `--disabled-text` | `--disabled-text` |
| Somente leitura | nenhum | nenhuma, sem sombra | `--foreground`; vazio ("Não informado") em `--muted-foreground` | sem ícone (decidido em 20/12/2026) |

### Tipografia

- Hora e placeholder: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.

### Regras mensuráveis

- **Caracteres aceitos na digitação:** dígitos, ":" e "h" (também "H"), até 5 caracteres.
- **Faixa:** de 00:00 a 23:59, sempre 24 horas, em todos os idiomas, também no inglês (decidido em 17/12/2026).
- **Saída:** "hh:mm", com dois dígitos em cada parte.

## Conteúdo

- **Placeholder** "hh:mm" (padrão), o mesmo do campo de hora do Date Time Picker.
- **Erro** pela validação de hora: "Hora inválida. Use hh:mm, de 00:00 a 23:59."

## Como lê o que foi digitado

A regra completa está na ficha [Validações BR](validacoes-br.md), seção Hora.

| Digitado | Vira |
|---|---|
| 9, 09, 9h, 9: | 09:00 |
| 930, 0930, 9:30, 9h30 | 09:30 |
| 1430, 14:30 | 14:30 |
| 24:00, 9:75, 14:3 | inválida (14:3 pode ser 14:03 ou 14:30) |

## Estados

Os do Input: padrão, foco, erro, desabilitado e somente leitura. No somente leitura (decidido em 20/12/2026), a hora vira texto ("09:30"), 14px em `--foreground`, 4px abaixo do rótulo, sem caixa, sem o ícone de relógio e sem a seta da lista; quebra a linha se a coluna for estreita, nunca rola (decidido em 20/12/2026); vazio, "Não informado" em `--muted-foreground`. Medidas na ficha do Input.

## Validação

- **Em tempo real, só a limpeza:** entram dígitos, ":" e "h", até 5 caracteres.
- **Ao sair do campo**, a hora válida volta como hh:mm. A inválida fica como foi digitada, para a pessoa corrigir, e a tela mostra o erro: a cada mudança, o campo entrega a hora, o texto digitado e se o texto é uma hora (vazio conta como válido).
- O erro some assim que o valor fica válido (decisão 14).

## Comportamento

- **Valor:** o que entra e sai do campo é "hh:mm"; campo vazio ou inválido é "sem valor".
- **Envio nativo:** com nome no formulário, o formulário envia "hh:mm".
- **Lista de horários:** o campo oferece uma lista de horários com passo de 30 minutos, como no Date Time Picker. Digitar continua valendo (decidido em 17/12/2026).
- **Seta para baixo abre a lista na hora do campo** (ou na seguinte), e não em 00:00; sem hora, no primeiro horário (corrigido em 21/12/2026). Vale também no Date Time Picker.
- **Horário em destaque:** fundo `--accent` e, pelo teclado, o contorno de 2px em `--ring` por dentro, como a opção do Select e do Combobox (corrigido em 21/12/2026). Pelo ponteiro, só o fundo.

## Responsivo

- Texto de 16px abaixo de 768px; campo na largura toda no celular.
- Teclado numérico (`inputmode="numeric"`). Ele não tem ":", e por isso "930" funciona.

## Acessibilidade

- Rótulo, ajuda e erro ligados pelo Field; o erro é anunciado quando aparece.
- O ícone é decorativo; o nome do campo vem do rótulo.
- A lista de horários tem nome ("Horários") e a hora do campo é anunciada como a opção selecionada (corrigido em 21/12/2026).
- `autocomplete="off"`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Aceitar "930" e mostrar 09:30 ao sair | Exigir que a pessoa digite os dois pontos |
| Mostrar o erro ao sair do campo | Apagar a hora inválida que a pessoa digitou |
| Date Time Picker para agendar um dia e uma hora | Um Date Picker e um Time picker soltos para o mesmo momento |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/time-picker.tsx`, em cima do `Input`. A leitura da hora é o `lerHora` e a validação o `validarHora`, de `registry/cit/lib/br/datas.ts`.

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel` |
| Ícone de relógio | `startIcon` (padrão `Clock` do Lucide); `null` tira |
| Campo | `FieldControl` com o `TimePicker` dentro |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |
| Lista de horários | `Autocomplete` do Base UI, ancorado na caixa do campo: abre filtrada pelo que foi digitado, ou inteira pela seta (`ChevronDown`, nome em `timeListLabel`), rolada até a hora do campo. Sem seta no desabilitado, nem quando a tela passa o próprio `endIcon`. No somente leitura, o `Autocomplete` sai: fica só o `Input` com `readOnly`, que mostra a hora como texto que quebra a linha, sem relógio, e `emptyLabel` (padrão "Não informado") no vazio |
| Valor do envio | `<input type="hidden">`, criado pelo `name` |

**Props:** `value` e `defaultValue` em "hh:mm"; `onValueChange(valor, { texto, valido })`, com `valor` `undefined` quando vazio ou inválido; `placeholder` (padrão "hh:mm"); `size` (`"default"` ou `"sm"`); `name`; `timeStep` (minutos entre os horários da lista, padrão 30); `timeListLabel` (nome da seta, padrão "Mostrar horários"); `timeListName` (nome da lista, padrão "Horários", também no Date Time Picker).

```tsx
<Field label="Início do expediente" error={erro}>
  <FieldControl>
    <TimePicker value={hora} onValueChange={(v, { texto }) => { setHora(v); setTexto(texto) }}
      onBlur={() => setErro(validarHora(texto))} />
  </FieldControl>
</Field>
```

## O que muda no código

Nada pendente.
