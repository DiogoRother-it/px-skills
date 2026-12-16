# OTP Input

**Para que serve:** receber um código de uso único que a pessoa recebeu por SMS, e-mail ou aplicativo (segundo fator, confirmação de telefone ou de e-mail), com uma casa por caractere.
**Status:** `beta` · **Código:** `registry/cit/ui/otp-input.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor é um código curto, de tamanho fixo, que a pessoa copia de outro lugar (4 a 8 caracteres) | O valor tem tamanho livre → **Input** |
| O código pode chegar por SMS e o celular deve oferecer o preenchimento | É uma senha ou um PIN que a pessoa escolhe e guarda → **Input** com `type="password"` |
| | O código tem formato com máscara (CPF, CEP, telefone) → **Input** com a máscara |

**Parecidos:** o Input (ficha `input.md`). O OTP Input é um Input de tamanho fixo desenhado em casas.

## Anatomia

Todo OTP Input de formulário vai dentro de um **Field**, como o Input.

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível ("Código de verificação") |
| Campo | `FieldControl` com o `OtpInput` dentro | Sim |
| Casas | `data-slot="otp-input-slot"`, uma por caractere | Sim, geradas por `length` |
| Ajuda | `FieldDescription` | Não. Embaixo do campo |
| Erro | prop `error` do `Field` | Só com erro. Embaixo do campo, no lugar da ajuda |

Por baixo das casas existe **um campo só** (`<input>`), transparente e por cima delas. As casas são o desenho; o campo é o que o teclado, o leitor de tela, o colar e o preenchimento do celular enxergam.

## Variantes

| Forma | Nome no código | Quando usar |
|---|---|---|
| Só números | `mode="numeric"` (padrão) | O caso comum. Abre o teclado numérico no celular |
| Letras e números | `mode="alphanumeric"` | Código com letras ("A7K2Q9"). As letras aparecem em maiúscula |
| Em grupos | `groupSize` | Código que a pessoa lê em grupos ("482 913"): um respiro de 8px entre os grupos, sem traço |

O tamanho do código vem de `length` (padrão 6).

## Tamanhos

| Tamanho | Casa | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 × 32 | `size="sm"` | Uso denso no computador (decisão 18) |
| Médio | 40 × 40 (48 × 44 no celular) | padrão | Telas de acesso e formulários |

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
| Preenchida | O caractere em 16px, peso 500, `foreground` | Cada casa com valor |
| Erro | Todas as casas com borda `destructive`, mensagem embaixo | Código que não passou |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted` | O código é mostrado e não muda |

## Comportamento

- **Digitar** preenche a próxima casa. **Backspace** apaga a última. O cursor fica sempre no fim: não há edição no meio.
- **Colar** troca o valor inteiro: "123-456" e "123 456" viram "123456". O que não é aceito pelo `mode` sai, e o que passa do tamanho é cortado.
- **Preenchimento do celular e do navegador:** `autocomplete="one-time-code"`, já no componente.
- **`onComplete`** é chamado quando a última casa é preenchida. Enviar sozinho nesse momento é escolha da tela (ver `telas-de-acesso.md`).
- **Teclado:** Tab entra e sai, como um campo só. Enter dentro de um formulário envia o formulário.
- **Clicar no rótulo ou em qualquer casa** leva o cursor ao campo.

## Responsivo

- No celular, as casas sobem para 48 de altura por 44 de largura, para o dedo (decisão 18), e o texto do campo fica em 16px, para o navegador não dar zoom.
- Numa coluna mais estreita que o campo, as casas encolhem por igual e o campo não vaza.
- O campo inteiro (todas as casas) é a área de toque.

## Acessibilidade

- **Um campo, um rótulo:** o leitor de tela ouve "Código de verificação, campo de texto", e não seis campos sem nome.
- O `Field` liga o rótulo, a ajuda e o erro ao campo, e marca obrigatório e erro.
- As casas são `aria-hidden`: o valor é lido do campo.
- Erro nunca só por cor: a mensagem vem sempre junto.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Um OTP Input com rótulo "Código de verificação" | Seis Inputs separados, um por número |
| Deixar colar o código inteiro | Bloquear o colar |
| `mode="alphanumeric"` quando o código tem letras | Teclado numérico para um código com letras |
| Mensagem de erro embaixo das casas | Só pintar as casas de vermelho |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit (prancha 11).

Do código, hoje: casas de 40 × 40px (32 × 32 no `sm`; 48 × 44 abaixo de 768px), 8px entre as casas e mais 8px entre os grupos, raio de 8px (`--radius-md`), borda de 1px (`--input`), texto de 16px peso 500 com números de largura igual, cursor desenhado de 1 × 16px.

## O que muda no código

- **O proxy `input-otp`** (shadcn oficial) continua no catálogo gerado, com o visual do shadcn. Com o OTP Input do @cit, ele pode sair ou virar atalho para este. *Espera decisão: o destino do proxy `input-otp`.*
- O `disabled-*` só existe na marca `centralit`, como no Input.
