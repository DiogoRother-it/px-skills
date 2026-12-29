# Masked input

**Para que serve:** receber um valor brasileiro de formato fixo (CPF, CNPJ, CEP, telefone, data, hora, duração), com a máscara aparecendo enquanto a pessoa digita e o valor limpo saindo do campo.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha. As máscaras e as validações são as da ficha [Validações BR](validacoes-br.md).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor tem formato fixo e conhecido: CPF, CNPJ, CPF ou CNPJ, CEP, telefone | O valor é livre (nome, e-mail, código sem formato) → **Input** |
| A data é digitada, sem calendário: data de nascimento, data de um documento | A pessoa escolhe a data olhando o mês → **Date Picker** |
| A hora tem que ser exatamente hh:mm, com os quatro dígitos | A pessoa digita a hora do jeito dela ("930", "9h30") → **Time Picker** |
| É uma duração em horas e minutos: prazo de SLA, tempo de atendimento (8:30, 128:00) | A duração tem uma unidade só ("3 dias", "30 minutos") → **Number Input** com unidade |
| | O valor é um número, dinheiro ou percentual → **Number Input** ou **Currency Input** |
| | O formato é de outro país → **Input**, ou uma máscara própria (uma regra de formatar e uma de normalizar, ver Variantes) |

**Parecidos:** Guia 1 (escolher valores). Data digitada ou Date Picker: digitada quando a pessoa já sabe a data de cor e ela pode estar longe de hoje (nascimento); Date Picker quando a data é perto de hoje e o dia da semana importa.

## Variantes

Uma por formato. O identificador é o nome da predefinição em qualquer stack.

| Identificador | Na tela | Valor que sai | Teclado do celular (`inputmode`) |
|---|---|---|---|
| `cpf` | 529.982.247-25 | `52998224725` | `numeric` |
| `cnpj` | 12.ABC.345/01DE-35 | `12ABC34501DE35` (letras em maiúsculas) | `text`, por causa das letras |
| `cpf-cnpj` | a do CPF até 11 dígitos; a do CNPJ com letra ou a partir do 12º caractere | o do documento | `text` |
| `cep` | 01310-100 | `01310100` | `numeric` |
| `telefone` | (11) 3456-7890 ou (11) 98765-4321, pela quantidade de dígitos | `11987654321` | `tel` |
| `data` | 16/12/2026 | `2026-12-16` (ISO), só com a data completa | `numeric` |
| `hora` | 09:30 | `09:30`, só com os quatro dígitos | `numeric` |
| `duracao` | 8:30 ou 128:00, até 999:59 | `8:30` (h:mm), sempre completo | `numeric` |
| máscara própria | o texto pela regra de formatar | o valor pela regra de normalizar | o da máscara (padrão `numeric`) |

**Máscara própria:** para um formato que não está nas predefinições, o produto entrega duas regras: **formatar** (o texto digitado, também pela metade, vira o texto da tela) e **normalizar** (o texto da tela vira o valor que sai). Opcionais: **exibir** (o texto da tela a partir do valor que entra; padrão: formatar), **completar** (o texto da tela ao sair do campo; padrão: fica como foi digitado), o teclado do celular e o preenchimento automático do navegador.

**Formato de outros países:** fora por enquanto. Data e telefone saem só no formato brasileiro; o formato de outro país usa o Input ou uma máscara própria (decidido em 17/12/2026).

**CNPJ alfanumérico.** A partir de julho de 2026 a Receita emite CNPJ com letras nas 12 primeiras posições; os 2 dígitos verificadores seguem numéricos. O `cnpj` e o `cpf-cnpj` aceitam os dois. Letra minúscula vira maiúscula.

## Tamanhos

Os do Input (decisão 18):

| Identificador | Altura | Uso |
|---|---|---|
| `default` | 40px | Formulário (padrão) |
| `sm` | 32px | Uso denso no computador |

## Especificação

### Anatomia

Igual à do [Input](input.md): vai dentro de um **Field**.

1. **Rótulo**: obrigatório, sempre visível.
2. **Campo**: o Input com a máscara.
3. **Ajuda**: opcional, para dizer o que o campo aceita (por exemplo, o CNPJ com letras).
4. **Erro**: só com erro, embaixo do campo.
5. **Valor do envio**: um campo escondido (`<input type="hidden">`) com o valor limpo, só quando o campo tem nome no formulário (atributo `name`).

### Medidas

As do [Input](input.md). Nenhuma medida própria.

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura | 40px | 32px | `--control-h-md` e `--control-h-sm` |
| Espaçamento horizontal | 16px | 16px | `px-4` |
| Raio | 8px | 8px | `rounded-md` (`--radius`) |
| Borda | 1px | 1px | `border` |

### Cores

As do Input:

| Estado | Fundo | Borda | Texto |
|---|---|---|---|
| Padrão | `--background` | `--input` | `--foreground`; placeholder `--muted-foreground` |
| Foco | `--background` | `--input`, com contorno de 2px `--ring` afastado 2px | `--foreground` |
| Erro | `--background` | `--destructive` | `--foreground` |
| Desabilitado | `--disabled-bg` | `--disabled-border` | `--disabled-text`, sem opacidade |
| Somente leitura | nenhum | nenhuma, sem sombra | `--foreground`; vazio ("Não informado") em `--muted-foreground` (decidido em 20/12/2026) |

### Tipografia

- Valor e placeholder: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Rótulo, ajuda e erro: os do Field.

### Máscaras

As máscaras, os tamanhos e o valor limpo de cada predefinição estão na ficha [Validações BR](validacoes-br.md), seção Especificação. Data e hora pela metade saem vazias. Duração sai sempre completa ("8" sai como `8:00`).

## Conteúdo

- **Rótulo** com o nome do documento: "CPF", "CNPJ", "CEP", "Celular". "CPF ou CNPJ" quando aceita os dois.
- **Placeholder** com o formato: cada predefinição já vem com o dela ("000.000.000-00" no CPF, "dd/mm/aaaa" na data, "hhh:mm" na duração). A tela pode trocar (decidido em 17/12/2026).
- **CPF na leitura** aparece com parte oculta ("***.456.789-**"), por causa da LGPD. Dentro do campo, nunca: quem digita ou edita vê o número inteiro (decidido em 17/12/2026).
- **Erro específico** pela validação do formato: "CPF inválido. Confira os 11 números.", "CEP inválido. Confira os 8 números.", "DDD inválido. Confira os 2 primeiros números." As mensagens padrão estão na ficha [Validações BR](validacoes-br.md) e todas são trocadas por parâmetro.
- **Ajuda no CNPJ** quando o produto já recebe CNPJ alfanumérico: "Aceita letras nas 12 primeiras posições."

## Estados

Os do Input: padrão, foco (2px `--ring` afastado 2px), erro (borda `--destructive`), desabilitado (`--disabled-*`, sem opacidade) e somente leitura (decidido em 20/12/2026: sem caixa, o valor formatado em texto, 14px em `--foreground`, 4px abaixo do rótulo, selecionável e copiável; valor longo quebra a linha, nunca rola (decidido em 20/12/2026); vazio, "Não informado" em `--muted-foreground`; medidas na ficha do Input).

## Validação

- **Em tempo real, só a máscara** (decisão 14). A máscara não valida: um CPF com o dígito errado fica formatado e sem erro até a pessoa sair do campo.
- **Ao sair do campo**, a tela valida pelo formato (CPF, CNPJ, CPF ou CNPJ, CEP, telefone, data, hora, da ficha [Validações BR](validacoes-br.md)) e mostra o resultado no erro do Field.
- **Depois que o erro aparece**, ele some assim que o valor fica válido, sem esperar sair de novo.
- **Data pela metade** sai vazia. Para dizer "Data inválida" ao sair, valide o texto da tela (o campo entrega o valor limpo e o texto formatado a cada mudança), e não o valor vazio.

## Comportamento

- **O que não cabe na máscara não entra:** letras no CPF, o 12º dígito no CPF, a 9ª posição no CEP.
- **Duração** (decidido em 29/12/2026, no modelo do Alterar SLA do ITSM): os dois pontos entram **durante** a digitação. Até 5 dígitos; a partir do 3º, os dois últimos são os minutos. "830" passa por 8, 83 e 8:30; "12800" passa por 1, 12, 1:28, 12:80 e 128:00. **Ao sair do campo**, o texto se completa: um ou dois dígitos são horas ("8" vira 8:00) e minutos acima de 59 viram 59 (1:90 vira 1:59). Os minutos nunca são corrigidos no meio da digitação: 12:80 viraria 12:59, e não daria para chegar a 128:00.
- **Colar** um valor com ou sem pontuação funciona: "529.982.247-25", "52998224725" e "+55 11 98765-4321" viram o mesmo valor.
- **Cursor:** digitar ou apagar no meio mantém o cursor no lugar. A conta: quantas letras e dígitos havia antes do cursor; depois da máscara, o cursor vai para depois do mesmo tanto de letras e dígitos. Backspace logo depois de um ponto ou traço apaga o dígito antes dele, e não só o separador.
- **Envio nativo:** com nome no formulário, o formulário envia o valor limpo, e o campo visível não entra no envio.
- **Valor:** o que entra e o que sai do campo é sempre o valor limpo; o texto com máscara é só da tela. A cada mudança, o campo entrega o valor limpo e o texto formatado.

## Responsivo

- Os do Input: texto de 16px abaixo de 768px, campo na largura toda no celular.
- O teclado certo abre sozinho pela predefinição: numérico no CPF, no CEP, na data, na hora e na duração; telefone no telefone; texto no CNPJ, que tem letras.
- O campo não tem botão; o `sm` é só para o computador.

## Acessibilidade

- Tudo o que o Field faz no Input: rótulo ligado, ajuda e erro em `aria-describedby`, `aria-invalid` e `aria-required`. O erro é anunciado quando aparece (`role="alert"`).
- O leitor de tela lê o valor com a máscara, com os pontos, como a pessoa vê.
- `autocomplete` do navegador: `postal-code` no CEP e `tel-national` no telefone; nos outros, `off`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Predefinição `cpf` e o valor `52998224725` no servidor | Guardar "529.982.247-25" com a pontuação |
| Validar ao sair do campo pela regra de CPF | Mostrar "CPF inválido" a cada dígito |
| Predefinição `cpf-cnpj` quando o cadastro aceita pessoa física e jurídica | Dois campos, um para cada, com um seletor antes |
| Predefinição `cnpj` aceitando letras desde já | Bloquear letras no CNPJ: o CNPJ alfanumérico já está valendo |
| Predefinição `duracao` para "2 horas e 30 minutos" | Predefinição `hora` ou Time Picker para uma duração: não passam de 23:59 |
| Date Picker para a data de entrega | Predefinição `data` para uma data perto de hoje |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/masked-input.tsx`, em cima do `Input` (`registry/cit/ui/input.tsx`). As máscaras vêm de `registry/cit/lib/br/`.

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel` |
| Campo | `FieldControl` com o `MaskedInput` dentro |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |
| Valor do envio | `<input type="hidden">`, criado pelo `name` |

**Props:**

- `mask`: a predefinição (`"cpf"`, `"cnpj"`, `"cpf-cnpj"`, `"cep"`, `"telefone"`, `"data"`, `"hora"`, `"duracao"`) ou uma máscara própria `{ formatar, normalizar, exibir?, completar?, inputMode?, autoComplete? }`. As predefinições estão em `MASCARAS`.
- `value` e `defaultValue`: o valor limpo.
- `onValueChange(valor, formatado)`: o valor limpo e o texto da tela, a cada mudança.
- `size`: `"default"` ou `"sm"`, do `Input`. Herda também `disabled`, `readOnly`, ícones e afixos do `Input`.
- `name`: cria o `<input type="hidden">` com o valor limpo.
- `inputMode` e `autoComplete` trocam os da predefinição.
- `placeholder`: troca o da predefinição. Padrões: "000.000.000-00" (CPF), "00.000.000/0000-00" (CNPJ), "00000-000" (CEP), "(00) 00000-0000" (telefone), "dd/mm/aaaa" (data), "hh:mm" (hora) e "hhh:mm" (duração). O CPF ou CNPJ não tem placeholder padrão: o formato depende do que se digita. Na máscara própria, o campo `placeholder` da máscara.
- `ocultarCpf(cpf)`: o CPF com parte oculta ("***.456.789-**") para exibir fora do campo, na leitura. Recebe o CPF formatado ou só com dígitos.

```tsx
<Field error={erro}>
  <FieldLabel>CPF</FieldLabel>
  <FieldControl>
    <MaskedInput
      mask="cpf"
      name="cpf"
      value={cpf}
      onValueChange={(valor) => setCpf(valor)}
      onBlur={() => setErro(validarCpf(cpf))}
    />
  </FieldControl>
</Field>
```

Validadores para o `onBlur`: `validarCpf`, `validarCnpj`, `validarCpfCnpj`, `validarCep`, `validarTelefone`, `validarData`, `validarHora`, `validarDuracao`. Para a data pela metade, valide o segundo argumento do `onValueChange`.

**Duração:** o valor é o texto h:mm. Se o servidor usa minutos, converta com `duracaoEmMinutos("2:30")` (150) e `minutosEmDuracao(150)` ("2:30"), de `@/lib/br/datas`.

## O que muda no código

Nada pendente.
