# Validações BR

**Para que serve:** validar e formatar os dados brasileiros de um formulário (CPF, CNPJ, CEP, telefone, datas, números, moeda, senha e arquivo) com as mesmas regras e as mesmas mensagens em qualquer tela, em qualquer stack.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/lib/br/` (funções puras) e `registry/cit/hooks/use-preenchimento.ts` (preenchimento assistido na tela)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela valida um campo ao sair dele ou ao enviar | A pessoa precisa ver a máscara enquanto digita → **Masked input**, **Number input** ou **Time picker**, que já usam estas funções |
| O back-end, um script ou outra stack precisa da mesma regra do front | |
| A tela mostra um dado formatado fora de campo (um CPF numa tabela, um valor num card) | |

As funções não têm React nem dependência: rodam no navegador, no Node e em qualquer framework. Instale com `npx shadcn add @cit/validacoes-br`; elas chegam em `@/lib/br/`.

## O que tem

| Arquivo | Funções |
|---|---|
| `documentos.ts` | CPF, CNPJ (numérico e alfanumérico), CPF ou CNPJ, CEP e telefone: `formatarX`, `normalizarX`, `xValido`, `validarX`; `somenteDigitos`, `aplicarMascara`, `tipoCpfCnpj`, `DDDS_VALIDOS` |
| `datas.ts` | `lerData` (dd/mm/aaaa ou ISO), `dataValida`, `validarData` (mínima, máxima, idade mínima e máxima), `calcularIdade`, `validarPeriodo`, `lerHora` ("930" e "9:30"), `validarHora`, `formatarData`, `formatarHora`, `dataParaIso` |
| `numeros.ts` | `formatarNumero`, `formatarMoeda` (BRL padrão), `formatarPercentual`, `lerNumero`, `validarNumero` (mínimo, máximo, inteiro), `separadores`, `simboloMoeda` |
| `regras.ts` | `validarSenha` e `conferirSenha` (as regras do PasswordInput), `validarArquivo` (tipo e tamanho), `formatarTamanho`, `KB`, `MB`, `GB` |
| `preenchimento.ts` | `buscarCep`, `buscarCnpj` e os tipos `FornecedorCep`, `FornecedorCnpj`, `Endereco` e `Empresa` |

## Como as funções respondem

- **`validarX(valor, opcoes)`** devolve a mensagem de erro, pronta para o `error` do `Field`, ou `undefined` quando o valor está certo.
- **Campo vazio não é erro**, a menos que `obrigatorio: true`. O asterisco do obrigatório continua no `Field` (`required`).
- **Mensagens trocáveis:** `mensagens` troca uma ou mais. As que citam um número ou uma data são funções: `{ idadeMinima: (anos) => \`Minimum age: ${anos}.\` }`. As padrão estão em `DEFAULT_MENSAGENS_DOCUMENTOS`, `DEFAULT_MENSAGENS_DATAS`, `DEFAULT_MENSAGENS_NUMEROS` e `DEFAULT_MENSAGENS_REGRAS`.
- **`normalizarX`** devolve o valor que vai para o servidor: só dígitos; no CNPJ, letras maiúsculas e dígitos; data em ISO.
- **`formatarX`** formata também o valor pela metade, para a máscara acompanhar a digitação.

## Regras de cada formato

| Formato | Válido quando |
|---|---|
| CPF | 11 dígitos, os 2 verificadores certos, nem todos iguais |
| CNPJ | 14 caracteres; as 12 primeiras posições aceitam letra e dígito (CNPJ alfanumérico, Receita, julho de 2026); os 2 verificadores são dígitos e certos (cada caractere vale o código ASCII menos 48) |
| CEP | 8 dígitos, não todos zero. Se o CEP existe, só o fornecedor sabe |
| Telefone | DDD em uso (Anatel) e o número: fixo com 8 dígitos começando de 2 a 5; celular com 9 dígitos começando por 9. O código do país (55) é tirado. `tipo`: `fixo`, `celular` ou `qualquer` (padrão) |
| Data | Existe no calendário (29/02 só em ano bissexto), ano com 4 dígitos |
| Período | As duas datas existem e o início não é depois do fim. Mesmo dia é aceito; `permitirMesmoDia: false` recusa |
| Hora | De 00:00 a 23:59. "14:3" é recusada, porque pode ser 14:03 ou 14:30 |
| Número | Lido no idioma ("1.234,5" em pt-BR); dentro do mínimo e do máximo |
| Senha | Padrão do PasswordInput: 8 caracteres, uma maiúscula, um número e um caractere especial. `minuscula: true` liga a minúscula |
| Arquivo | Tipo no formato do `accept` (".pdf", "application/pdf", "image/*") e tamanho em bytes, base 1024 (`5 * MB`) |

## Mensagens padrão

| Caso | Mensagem |
|---|---|
| CPF | "CPF inválido. Confira os 11 números." |
| CNPJ | "CNPJ inválido. Confira os 14 caracteres." |
| CPF ou CNPJ | "CPF ou CNPJ inválido. Confira os números." |
| CEP | "CEP inválido. Confira os 8 números." |
| Telefone | "Telefone inválido. Use o DDD e o número." |
| DDD | "DDD inválido. Confira os 2 primeiros números." |
| Celular | "Celular inválido. Use o DDD e os 9 números, começando por 9." |
| Fixo | "Telefone fixo inválido. Use o DDD e os 8 números." |
| Data | "Data inválida. Use dd/mm/aaaa." |
| Data mínima e máxima | "A data precisa ser a partir de 01/02/2026." · "A data precisa ser até 01/02/2026." |
| Idade | "É preciso ter pelo menos 18 anos." · "A idade precisa ser de até 120 anos." |
| Período | "O início precisa ser antes do fim." · "Informe o início e o fim do período." |
| Hora | "Hora inválida. Use hh:mm, de 00:00 a 23:59." |
| Número | "Valor inválido. Use só números." · "O valor precisa ser a partir de 1." · "O valor precisa ser até R$ 100.000,00." · "Use um número inteiro, sem casas decimais." |
| Senha | A primeira regra não cumprida: "A senha precisa ter pelo menos 8 caracteres." e as demais |
| Arquivo | "Tipo de arquivo não aceito. Use PDF, imagem." · "O arquivo passa de 5 MB. Escolha um arquivo menor." |
| Obrigatório | "Informe o CPF.", "Informe a data.", "Escolha um arquivo." e assim por diante |

Os textos são proposta do código, no tom das fichas ("diz o que corrigir"); **A decidir pela UX** a redação final.

## Quando validar

A regra da decisão 14 e da ficha do [Input](input.md): o erro aparece quando a pessoa sai do campo; depois disso, some assim que o valor fica válido; ao enviar, valida tudo e mostra o resumo. As funções não decidem quando: a tela chama no `onBlur`, no `onValueChange` (só para limpar o erro) e no envio.

## Preenchimento assistido

O endereço a partir do CEP e a razão social a partir do CNPJ.

- **O @cit não chama nenhum serviço.** O produto escolhe o fornecedor (o serviço de endereço do próprio produto, os Correios, a ViaCEP, a BrasilAPI, um cadastro interno) e passa uma função que busca e devolve `Endereco` ou `Empresa`, ou `null` quando não existe. Quem recebe o CEP e o CNPJ digitados, o contrato com o serviço e a chave de acesso ficam com o produto.
- **Função:** `buscarCep(cep, fornecedor, { signal })` e `buscarCnpj(cnpj, fornecedor, { signal })`. Só chamam o fornecedor com o documento completo, e mandam o valor limpo.
- **Hook:** `useBuscaCep(cep, fornecedor, { onEncontrado })` e `useBuscaCnpj(cnpj, fornecedor, { onEncontrado })` buscam quando o valor fica completo (no CNPJ, só com os verificadores certos), cancelam a busca anterior, não buscam de novo a mesma chave e devolvem `status` (`ocioso`, `buscando`, `encontrado`, `nao-encontrado`, `erro`), `dados` e `tentarDeNovo`. `usePreenchimento` é a versão genérica.
- **O hook não tem texto.** A tela diz "Buscando o endereço…" e "CEP não encontrado. Preencha o endereço.", e os campos continuam editáveis: o preenchimento ajuda, não trava.

Exemplo de fornecedor, escrito no produto:

```ts
const fornecedorCep: FornecedorCep = async (cep, { signal }) => {
  const r = await fetch(`/api/enderecos/${cep}`, { signal })
  if (r.status === 404) return null
  if (!r.ok) throw new Error("falha ao buscar o CEP")
  const e = await r.json()
  return { cep, logradouro: e.rua, bairro: e.bairro, cidade: e.cidade, uf: e.uf }
}
```

**A decidir pela UX:** onde e como a tela mostra a busca (ajuda embaixo do CEP, carregando dentro do campo); se o que chega sobrescreve o que a pessoa já digitou nos campos do endereço; e o que fazer com o foco depois de preencher (ir para o número, por exemplo).

## Acessibilidade

- As mensagens vão no `error` do `Field`, que liga o erro ao campo e anuncia quando aparece.
- O texto da busca ("Buscando o endereço…") vai numa região que o leitor de tela anuncia sem interromper (`aria-live="polite"`), como na prancha 09.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `validarCpf(valor)` no front e no back | Uma regex de CPF escrita na tela |
| `mensagens` para traduzir ou ajustar um texto | Trocar a mensagem com `if` depois da função |
| O fornecedor de CEP do produto, passado ao hook | Chamar um serviço público direto do componente |
| `formatarMoeda(valor)` numa tabela | Montar "R$ " + valor com `toFixed(2)` |

## O que muda no código

- **A decidir pela UX:** a redação final das mensagens padrão.
- **A decidir pela UX:** como a tela mostra o preenchimento assistido (ver a seção).
- **A decidir pela UX:** tamanho de arquivo em base 1024 (como hoje, "5 MB" = 5.242.880 bytes) ou 1000.
- **A decidir pela UX:** onde mora o erro do período: no início, no fim ou embaixo dos dois. A prancha 09 mostra no início.
