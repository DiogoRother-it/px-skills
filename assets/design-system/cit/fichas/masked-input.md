# Masked input

**Para que serve:** receber um valor brasileiro de formato fixo (CPF, CNPJ, CEP, telefone, data, hora), com a máscara aparecendo enquanto a pessoa digita e o valor limpo saindo do campo.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/masked-input.tsx` (campo), `registry/cit/lib/br/` (máscaras e validações, ficha [Validações BR](validacoes-br.md))

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor tem formato fixo e conhecido: CPF, CNPJ, CPF ou CNPJ, CEP, telefone | O valor é livre (nome, e-mail, código sem formato) → **Input** |
| A data é digitada, sem calendário: data de nascimento, data de um documento | A pessoa escolhe a data olhando o mês → **Date Picker** |
| A hora tem que ser exatamente hh:mm, com os quatro dígitos | A pessoa digita a hora do jeito dela ("930", "9h30") → **Time Picker** |
| | O valor é um número, dinheiro ou percentual → **Number Input** ou **CurrencyInput** |
| | O formato é de outro país → **Input**, ou uma máscara própria (`mask={{ formatar, normalizar }}`) |

**Parecidos:** Guia 1 (escolher valores). Data digitada ou Date Picker: digitada quando a pessoa já sabe a data de cor e ela pode estar longe de hoje (nascimento); Date Picker quando a data é perto de hoje e o dia da semana importa.

## Anatomia

Igual à do [Input](input.md): vai dentro de um **Field**, com `FieldLabel`, `FieldControl`, `FieldDescription` e o `error` do `Field`.

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Campo | `FieldControl` com o `MaskedInput` dentro | Sim |
| Ajuda | `FieldDescription` | Não. Para dizer o que o campo aceita (por exemplo, o CNPJ com letras) |
| Erro | prop `error` do `Field` | Só com erro |
| Valor do envio | `<input type="hidden">`, criado pelo `name` | Só com `name` |

## Variantes

Uma por formato, pela prop `mask`:

| `mask` | Na tela | Valor que sai | Teclado do celular |
|---|---|---|---|
| `cpf` | 529.982.247-25 | `52998224725` | numérico |
| `cnpj` | 12.ABC.345/01DE-35 | `12ABC34501DE35` (letras em maiúsculas) | texto, por causa das letras |
| `cpf-cnpj` | a do CPF até 11 dígitos; a do CNPJ com letra ou a partir do 12º caractere | o do documento | texto |
| `cep` | 01310-100 | `01310100` | numérico |
| `telefone` | (11) 3456-7890 ou (11) 98765-4321, pela quantidade de dígitos | `11987654321` | telefone |
| `data` | 16/12/2026 | `2026-12-16` (ISO), só com a data completa | numérico |
| `hora` | 09:30 | `09:30`, só com os quatro dígitos | numérico |
| máscara própria | `formatar(texto)` | `normalizar(texto)` | `inputMode` da máscara |

**CNPJ alfanumérico.** A partir de julho de 2026 a Receita emite CNPJ com letras nas 12 primeiras posições; os 2 dígitos verificadores seguem numéricos. O `cnpj` e o `cpf-cnpj` aceitam os dois. Letra minúscula vira maiúscula.

## Tamanhos

Os do Input (decisão 18): médio (40, padrão) para formulário e `size="sm"` (32) para uso denso no computador.

## Conteúdo

- **Rótulo** com o nome do documento: "CPF", "CNPJ", "CEP", "Celular". "CPF ou CNPJ" quando aceita os dois.
- **Placeholder** com o formato ("000.000.000-00") ou vazio. O componente não traz um padrão, exceto onde a tela passar; **A decidir pela UX** se as predefinições vêm com o exemplo.
- **Erro específico** pelo validador do formato: "CPF inválido. Confira os 11 números.", "CEP inválido. Confira os 8 números.", "DDD inválido. Confira os 2 primeiros números." As mensagens padrão estão na ficha [Validações BR](validacoes-br.md) e todas são trocadas por parâmetro.
- **Ajuda no CNPJ** quando o produto já recebe CNPJ alfanumérico: "Aceita letras nas 12 primeiras posições."

## Estados

Os do Input: padrão, foco (2px `--ring` afastado 2px), erro (borda `destructive`), desabilitado (`--disabled-*`, sem opacidade) e somente leitura (fundo `--muted`, valor formatado legível e copiável).

## Validação

- **Em tempo real, só a máscara** (decisão 14). A máscara não valida: um CPF com o dígito errado fica formatado e sem erro até a pessoa sair do campo.
- **Ao sair do campo**, a tela chama o validador do formato (`validarCpf`, `validarCnpj`, `validarCpfCnpj`, `validarCep`, `validarTelefone`, `validarData`, `validarHora`) e passa o resultado ao `error` do `Field`.
- **Depois que o erro aparece**, ele some assim que o valor fica válido, sem esperar sair de novo.
- **Data pela metade** sai vazia (`""`). Para dizer "Data inválida" ao sair, valide o texto da tela (o segundo argumento do `onValueChange`), e não o valor vazio.

## Comportamento

- **O que não cabe na máscara não entra:** letras no CPF, o 12º dígito no CPF, a 9ª posição no CEP.
- **Colar** um valor com ou sem pontuação funciona: "529.982.247-25", "52998224725" e "+55 11 98765-4321" viram o mesmo valor.
- **Cursor:** digitar ou apagar no meio mantém o cursor no lugar. Backspace logo depois de um ponto ou traço apaga o dígito antes dele, e não só o separador.
- **Envio nativo:** com `name`, o formulário envia o valor limpo, e o campo visível não entra no envio.
- **Controlado:** `value` e `onValueChange(valor, formatado)` são o valor limpo. Sem `value`, use `defaultValue` (também limpo).

## Responsivo

- Os do Input: texto de 16px abaixo de 768px, campo na largura toda no celular.
- O teclado certo abre sozinho pela predefinição: numérico no CPF, no CEP, na data e na hora; telefone no telefone; texto no CNPJ, que tem letras.
- O campo não tem botão; o `sm` é só para o computador.

## Acessibilidade

- Tudo o que o `Field` faz no Input: rótulo ligado, ajuda e erro em `aria-describedby`, `aria-invalid` e `aria-required`. O erro é anunciado quando aparece (`role="alert"` do `FieldError`).
- O leitor de tela lê o valor com a máscara, com os pontos, como a pessoa vê.
- `autoComplete` do navegador: `postal-code` no CEP e `tel-national` no telefone; nos outros, desligado.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `mask="cpf"` e o valor `52998224725` no servidor | Guardar "529.982.247-25" com a pontuação |
| Validar ao sair do campo com `validarCpf` | Mostrar "CPF inválido" a cada dígito |
| `mask="cpf-cnpj"` quando o cadastro aceita pessoa física e jurídica | Dois campos, um para cada, com um seletor antes |
| `mask="cnpj"` aceitando letras desde já | Bloquear letras no CNPJ: o CNPJ alfanumérico já está valendo |
| Date Picker para a data de entrega | `mask="data"` para uma data perto de hoje |

## Medidas

As do [Input](input.md). Nenhuma medida própria.

## O que muda no código

- **A decidir pela UX:** placeholder padrão em cada predefinição ("000.000.000-00", "dd/mm/aaaa").
- **A decidir pela UX:** máscara de data e de telefone de outros países (hoje só o formato brasileiro; em outro idioma, use uma máscara própria).
- **A decidir pela UX:** exibir o CPF com parte oculta na leitura (LGPD).
