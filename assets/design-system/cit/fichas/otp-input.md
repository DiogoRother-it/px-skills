# OTP Input

**Para que serve:** receber um código de uso único que a pessoa recebeu por SMS, e-mail ou aplicativo (segundo fator, confirmação de telefone ou de e-mail), com uma casa por caractere.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor é um código curto, de tamanho fixo, que a pessoa copia de outro lugar (4 a 8 caracteres) | O valor tem tamanho livre → **Input** |
| O código pode chegar por SMS e o celular deve oferecer o preenchimento | É uma senha ou um PIN que a pessoa escolhe e guarda → **Input** de senha (`type="password"`) |
| | O código tem formato com máscara (CPF, CEP, telefone) → **Input** com a máscara |

**Parecidos:** o Input (ficha [`input.md`](input.md)). O OTP Input é um Input de tamanho fixo desenhado em casas.

## Variantes

| Forma | Identificador | Quando usar |
|---|---|---|
| Só números | `numeric` (padrão) | O caso comum. Abre o teclado numérico no celular |
| Letras e números | `alphanumeric` | Código com letras ("A7K2Q9"). As letras aparecem em maiúscula |
| Em grupos | tamanho do grupo (por exemplo, 3) | Código que a pessoa lê em grupos ("482 913"): um respiro de 8px entre os grupos, sem traço |

O tamanho do código é o número de casas (padrão 6).

## Tamanhos

| Tamanho | Identificador | Casa | Quando usar |
|---|---|---|---|
| Pequeno | `sm` | 32 × 32px | Uso denso no computador (decisão 18) |
| Médio | `default` | 40 × 40px (48 de altura × 44 de largura no celular) | Telas de acesso e formulários |

## Especificação

### Anatomia

Todo OTP Input de formulário vai dentro de um **Field**, como o Input.

1. **Rótulo**: obrigatório, sempre visível ("Código de verificação").
2. **Campo**: um campo de texto só (`<input>`), transparente, por cima das casas. É o que o teclado, o leitor de tela, o colar e o preenchimento do celular enxergam.
3. **Casas**: uma por caractere, só desenho (`aria-hidden="true"`).
4. **Cursor desenhado**: na casa da vez, quando ela está vazia e o campo tem o foco.
5. **Ajuda**: opcional, embaixo do campo.
6. **Erro**: só com erro, embaixo do campo, no lugar da ajuda.

### Medidas

Medidas do código. As geradas pelo script de medidas da `px-handoff` sobre a vitrine do @cit (prancha 11) ainda estão **a gerar**.

| Medida | `sm` | `default` (computador) | `default` (abaixo de 768px) | Origem |
|---|---|---|---|---|
| Casa (largura × altura) | 32 × 32px | 40 × 40px | 44 × 48px | `w-8` e `--control-h-sm`; `w-10` e `--control-h-md`; `w-11` e `h-12` |
| Entre as casas | 8px | 8px | 8px | `gap-2` |
| Respiro a mais entre grupos | 8px | 8px | 8px | `me-2` |
| Raio | 8px | 8px | 8px | `rounded-md` (`--radius`) |
| Borda | 1px | 1px | 1px | `border` |
| Cursor desenhado | 1 × 16px | 1 × 16px | 1 × 16px | `w-px` e `h-4` |

Numa coluna mais estreita que o campo, as casas encolhem por igual (o campo não passa da largura da coluna).

### Cores

| Estado | Fundo da casa | Borda da casa | Texto |
|---|---|---|---|
| Padrão | `--background` | `--input` | `--foreground` |
| Foco (casa da vez) | `--background` | contorno de 2px `--ring`, afastado 2px; cursor desenhado em `--foreground` | `--foreground` |
| Erro | `--background` | `--destructive`, em todas as casas | `--foreground` |
| Desabilitado | `--disabled-bg` | `--disabled-border` | `--disabled-text`, sem opacidade |
| Somente leitura | `--muted` | `--input` | `--foreground` |

### Tipografia

- Caractere da casa: 16px, peso 500, números de largura igual (`text-base font-medium tabular-nums`). Não há estilo da escala com esse tamanho e peso.
- O campo transparente usa 16px, para o celular não dar zoom ao focar.
- Rótulo, ajuda e erro: os do Field.

## Conteúdo

- **Rótulo sempre visível**, como no Input: "Código de verificação", "Código do SMS".
- **Ajuda** diz de onde vem o código e quantos caracteres tem, quando não está no texto da tela.
- **Erro específico**: "Código incorreto. Confira e tente de novo.", "Digite os 6 números do código."
- Sem placeholder nas casas.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Casas com borda `--input`, fundo do campo | Sempre |
| Foco | A casa da vez ganha o contorno de 2px na cor `--ring`, afastado 2px (decisão 18), e um cursor desenhado quando está vazia | Campo com o cursor |
| Preenchida | O caractere em 16px, peso 500, `--foreground` | Cada casa com valor |
| Erro | Todas as casas com borda `--destructive`, mensagem embaixo | Código que não passou |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted` | O código é mostrado e não muda |

## Comportamento

- **Digitar** preenche a próxima casa. **Backspace** apaga a última. O cursor fica sempre no fim: não há edição no meio.
- **Colar** troca o valor inteiro: "123-456" e "123 456" viram "123456". O que não é aceito pela variante sai (em `numeric`, tudo que não é dígito; em `alphanumeric`, tudo que não é letra sem acento ou dígito, e as letras viram maiúsculas), e o que passa do tamanho é cortado.
- **Preenchimento do celular e do navegador:** `autocomplete="one-time-code"`, já no componente.
- **Código completo:** quando a última casa é preenchida, o campo avisa a tela. Enviar sozinho nesse momento é escolha da tela (ver [`telas-de-acesso.md`](telas-de-acesso.md)).
- **Teclado:** Tab entra e sai, como um campo só. Enter dentro de um formulário envia o formulário.
- **Clicar no rótulo ou em qualquer casa** leva o cursor ao campo.

## Responsivo

- No celular, as casas sobem para 48 de altura por 44 de largura, para o dedo (decisão 18), e o texto do campo fica em 16px, para o navegador não dar zoom.
- Numa coluna mais estreita que o campo, as casas encolhem por igual e o campo não vaza.
- O campo inteiro (todas as casas) é a área de toque.

## Acessibilidade

- **Um campo, um rótulo:** o leitor de tela ouve "Código de verificação, campo de texto", e não seis campos sem nome.
- O Field liga o rótulo, a ajuda e o erro ao campo (`aria-describedby`), e marca obrigatório e erro (`aria-required`, `aria-invalid`).
- As casas são `aria-hidden="true"`: o valor é lido do campo.
- Atributos do campo: `inputmode="numeric"` e `pattern="[0-9]*"` em `numeric`; `inputmode="text"`, `pattern="[0-9A-Za-z]*"` e `autocapitalize="characters"` em `alphanumeric`; `autocorrect="off"`, `spellcheck="false"` e `maxlength` igual ao tamanho.
- Erro nunca só por cor: a mensagem vem sempre junto.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Um OTP Input com rótulo "Código de verificação" | Seis Inputs separados, um por número |
| Deixar colar o código inteiro | Bloquear o colar |
| Variante `alphanumeric` quando o código tem letras | Teclado numérico para um código com letras |
| Mensagem de erro embaixo das casas | Só pintar as casas de vermelho |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/otp-input.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro).

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel` |
| Campo | `FieldControl` com o `OtpInput` dentro (`data-slot="otp-input-field"`) |
| Casas | `data-slot="otp-input-slot"`, geradas por `length` |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |

**Props:** `length` (padrão 6), `mode` (`"numeric"` ou `"alphanumeric"`), `groupSize`, `size` (`"default"` ou `"sm"`), `value`, `defaultValue`, `onValueChange(valor)` (o valor já filtrado), `onComplete(valor)` (todas as casas preenchidas), `disabled`, `readOnly`. Dentro de um `FieldControl`, recebe `id`, `aria-invalid`, `aria-describedby` e `aria-required` como qualquer campo.

```tsx
<Field label="Código de verificação" error={erro}>
  <FieldControl>
    <OtpInput length={6} groupSize={3} onComplete={(codigo) => verificar(codigo)} />
  </FieldControl>
</Field>
```

## O que muda no código

- **O proxy `input-otp`** (shadcn oficial) continua no catálogo gerado, com o visual do shadcn. Com o OTP Input do @cit, ele pode sair ou virar atalho para este. *Decidido em 17/12/2026: o `input-otp` vira atalho para o OTP Input do @cit.*
- O `disabled-*` só existe na marca `centralit`, como no Input.
