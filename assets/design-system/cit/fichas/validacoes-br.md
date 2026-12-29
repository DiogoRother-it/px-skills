# Validações BR

**Para que serve:** validar e formatar os dados brasileiros de um formulário (CPF, CNPJ, CEP, telefone, datas, números, moeda, senha e arquivo) com as mesmas regras e as mesmas mensagens em qualquer tela, em qualquer stack.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tela valida um campo ao sair dele ou ao enviar | A pessoa precisa ver a máscara enquanto digita → **Masked input**, **Number input** ou **Time picker**, que já usam estas regras |
| O back-end, um script ou outra stack precisa da mesma regra do front | |
| A tela mostra um dado formatado fora de campo (um CPF numa tabela, um valor num card) | |

As regras não dependem de tela nem de framework: são algoritmos que rodam no navegador, no servidor e em qualquer linguagem. Esta ficha descreve cada um com o detalhe necessário para outra stack reimplementar igual, com o mesmo resultado e a mesma mensagem.

## O que tem

Cada dado tem quatro operações:

| Operação | O que faz |
|---|---|
| **Normalizar** | Devolve o valor que vai para o servidor: só dígitos; no CNPJ, letras maiúsculas e dígitos; data em ISO (aaaa-mm-dd); hora em hh:mm |
| **Formatar** | Aplica a máscara, também ao valor pela metade, para a máscara acompanhar a digitação |
| **Conferir** | Diz se o valor é válido: sim ou não |
| **Validar** | Devolve a mensagem de erro, pronta para o erro do Field, ou nada quando o valor está certo |

Os dados cobertos: CPF, CNPJ (numérico e alfanumérico), CPF ou CNPJ, CEP, telefone, data, período, hora, duração, número (decimal, moeda e percentual), senha e arquivo (tipo e tamanho). Além disso, o preenchimento assistido busca o endereço pelo CEP e a empresa pelo CNPJ, pelo fornecedor do produto.

## Como a validação responde

- **Devolve a mensagem ou nada.** A mensagem vai direto para o erro do Field.
- **Campo vazio não é erro**, a menos que o campo seja obrigatório; aí a mensagem é a de obrigatório ("Informe o CPF."). O asterisco do obrigatório continua no Field. Vazio é o texto que, sem os espaços das pontas, não tem nada.
- **Mensagens trocáveis:** o produto pode trocar uma ou mais mensagens (para traduzir, por exemplo). As que citam um número ou uma data recebem esse valor já formatado e o colocam no texto.
- **Formatar e normalizar descartam o que não cabe:** caractere fora do alfabeto do dado e o que passa do tamanho máximo.

## Especificação

### Máscaras

Na máscara, `9` é um dígito, `A` é uma letra (A a Z, sem acento) ou um dígito, e qualquer outro caractere é fixo (ponto, traço, barra, parênteses, espaço).

| Dado | Máscara | Valor normalizado | Tamanho |
|---|---|---|---|
| CPF | `999.999.999-99` | só dígitos | 11 |
| CNPJ | `AA.AAA.AAA/AAAA-99` | letras maiúsculas e dígitos | 14 |
| CEP | `99999-999` | só dígitos | 8 |
| Telefone fixo | `(99) 9999-9999` | DDD e número, só dígitos | 10 |
| Celular | `(99) 99999-9999` | DDD e número, só dígitos | 11 |
| Data | `99/99/9999` | aaaa-mm-dd | 8 dígitos digitados |
| Hora | `99:99` | hh:mm | 4 dígitos digitados |
| Duração | `9:99` a `999:99`, os dois últimos dígitos são os minutos | h:mm | até 5 dígitos digitados |

**Como a máscara é aplicada:** percorre a máscara da esquerda para a direita, com um ponteiro no valor limpo. Posição `9` ou `A`: se o próximo caractere do valor serve, ele entra e o ponteiro anda; se não serve, a máscara para ali. Posição fixa: o caractere fixo entra. Quando o valor acaba, a máscara para, sem fixo pendurado no fim. Exemplos com `99999-999`: "12345678" vira "12345-678"; "1234" fica "1234"; "123456" vira "12345-6".

**Antes de aplicar:** o CPF, o CEP e o telefone tiram tudo que não é dígito; o CNPJ passa as letras para maiúsculas e tira tudo que não é letra sem acento ou dígito. Depois corta no tamanho máximo.

**Telefone:** usa a máscara do fixo até 10 dígitos e troca para a do celular quando chega o 11º.

**CPF ou CNPJ no mesmo campo:** se o valor limpo tem alguma letra ou mais de 11 caracteres, é CNPJ; senão, é CPF. A máscara, a normalização e a validação seguem o tipo detectado.

**Data e hora digitadas:** só dígitos, até 8 na data e 4 na hora. Na data, a barra entra depois do 2º e do 4º dígito, quando há dígito depois dela ("1612" vira "16/12"). Na hora, os dois pontos entram depois do 2º dígito, quando há dígito depois.

### CPF

1. O texto, sem os espaços das pontas, só pode ter dígitos, ponto, traço e espaço. Qualquer outro caractere: inválido.
2. Tira o que não é dígito. Precisa ter 11 dígitos, e não podem ser todos iguais (000.000.000-00 a 999.999.999-99 são recusados).
3. **1º verificador:** multiplica os 9 primeiros dígitos pelos pesos 10, 9, 8, 7, 6, 5, 4, 3 e 2 e soma. Resto = (soma × 10) mod 11. Se o resto é 10, o verificador é 0; senão, é o resto.
4. **2º verificador:** a mesma conta com os 10 primeiros dígitos (os 9 e o 1º verificador) e os pesos 11 a 2.
5. Válido quando os dois verificadores calculados são iguais ao 10º e ao 11º dígito.

### CNPJ (numérico e alfanumérico)

A partir de julho de 2026 a Receita emite CNPJ alfanumérico: as 12 primeiras posições aceitam letras e dígitos e os 2 verificadores continuam sendo dígitos. O CNPJ só com números continua valendo e passa pela mesma conta.

1. O texto, sem os espaços das pontas, só pode ter letras, dígitos, ponto, traço, barra e espaço. Qualquer outro caractere: inválido.
2. Passa as letras para maiúsculas e tira o que não é letra ou dígito. Precisa ter 14 caracteres: os 12 primeiros letras (A a Z) ou dígitos, os 2 últimos dígitos. Não podem ser todos iguais.
3. **Valor de cada caractere:** o código ASCII menos 48. Os dígitos valem o próprio número (0 a 9); as letras valem A = 17, B = 18, e assim até Z = 42.
4. **1º verificador:** sobre os 12 primeiros caracteres, da direita para a esquerda, multiplica cada valor pelos pesos 2, 3, 4, 5, 6, 7, 8, 9 e recomeça em 2. Soma tudo. Resto = soma mod 11. Se o resto é 0 ou 1, o verificador é 0; senão, é 11 menos o resto.
5. **2º verificador:** a mesma conta sobre os 12 caracteres seguidos do 1º verificador (13 caracteres).
6. Válido quando os dois verificadores calculados são iguais ao 13º e ao 14º caractere.

### CEP

1. O texto só pode ter dígitos, ponto, traço e espaço.
2. Precisa ter 8 dígitos e não pode ser 00000000.
3. Se o CEP existe, só o fornecedor de endereço sabe (ver Preenchimento assistido).

### Telefone

1. O texto só pode ter dígitos, parênteses, sinal de mais, ponto, traço e espaço. Qualquer outro caractere: "Telefone inválido".
2. Tira o que não é dígito. Se sobram 12 ou 13 dígitos começando por 55, tira o 55 (código do país: "+55 11 98765-4321").
3. Precisa ter 10 ou 11 dígitos. Se não tem, a mensagem depende do tipo pedido: celular, fixo ou a geral.
4. Os 2 primeiros são o DDD, que precisa estar na lista da Anatel abaixo. Se não está: "DDD inválido".
5. O resto é o número. **Celular:** 9 dígitos, começando por 9. **Fixo:** 8 dígitos, começando por 2, 3, 4 ou 5.
6. O tipo pedido decide o que passa: `celular` só celular, `fixo` só fixo, `qualquer` (padrão) os dois.

DDDs em uso (Anatel): 11 a 19; 21, 22, 24, 27, 28; 31 a 35, 37, 38; 41 a 49; 51, 53, 54, 55; 61 a 69; 71, 73, 74, 75, 77, 79; 81 a 89; 91 a 99.

### Data

1. Aceita dd/mm/aaaa, com ou sem as barras ("16/12/2026" ou "16122026"), ou ISO aaaa-mm-dd ("2026-12-16"). Ano sempre com 4 dígitos. Os espaços das pontas saem.
2. Mês de 1 a 12, dia de 1 a 31, e a data precisa existir no calendário: 31/04 não existe, 29/02 só em ano bissexto (divisível por 4 e não por 100, ou divisível por 400).
3. A data vale como o dia, sem hora e sem fuso. Vai ao servidor em ISO.
4. **Mínima e máxima:** as duas incluídas. Antes da mínima ou depois da máxima é erro, e a mensagem cita o limite formatado no idioma.
5. **Idade:** em anos completos na data de referência (padrão: hoje). É a diferença entre os anos, menos 1 se o aniversário ainda não chegou no ano de referência (o aniversário conta no próprio dia). Idade mínima e máxima incluídas.
6. **Ordem das verificações:** vazio; data que não existe; antes da mínima; depois da máxima; idade mínima; idade máxima. A primeira que falha dá a mensagem.

### Período

1. Início e fim vazios: passa, a menos que o período seja obrigatório ("Informe o início e o fim do período.").
2. Só um dos dois preenchido: erro, mesmo sem obrigatório ("Informe o início e o fim do período.").
3. Qualquer das duas datas que não existe: "Data inválida. Use dd/mm/aaaa."
4. Início depois do fim: "O início precisa ser antes do fim."
5. Mesmo dia: aceito por padrão. Quando a tela pede dias diferentes, o mesmo dia é erro ("O início e o fim precisam ser em dias diferentes.").
6. **Onde aparece o erro:** embaixo dos dois campos, o do início e o do fim (decidido em 17/12/2026).

### Hora

1. Tira os espaços e lê sem diferenciar maiúscula. Aceita:
   - 1 ou 2 dígitos de hora, opcionalmente seguidos de ":" ou "h" e de 2 dígitos de minuto: "9", "09", "9h", "9:30", "9h30".
   - 3 ou 4 dígitos sem separador, em que os 2 últimos são os minutos: "930", "0930", "1430".
2. Hora de 0 a 23 e minuto de 0 a 59. Sai sempre como hh:mm com dois dígitos ("930" vira "09:30"; "9h" vira "09:00").
3. Recusa "24:00", "9:75" e "14:3" (pode ser 14:03 ou 14:30).

### Duração

1. **Enquanto digita:** só dígitos, até 5. A partir do 3º, os dois últimos são os minutos e os dois pontos entram antes deles ("830" é 8:30; "12800" é 128:00). Os minutos não são corrigidos aqui.
2. **Completa:** um ou dois dígitos são horas ("8" vira 8:00); minutos acima de 59 viram 59 (1:90 vira 1:59); o zero à esquerda das horas sai (08:30 vira 8:30). O valor normalizado é sempre o completo.
3. **Em minutos:** horas vezes 60 mais os minutos (2:30 é 150), nos dois sentidos.
4. **Validação:** vazio passa, a menos que seja obrigatório. 0:00 passa, a menos que a tela não aceite zero.

### Número, moeda e percentual

**Leitura do que a pessoa digitou** (no idioma; padrão pt-BR, decimal "," e milhar "."):

1. Negativo quando o texto está entre parênteses ou tem "-" ou "−" em qualquer lugar.
2. Tira tudo que não é dígito, separador decimal ou separador de milhar do idioma (símbolo da moeda, "%", espaços).
3. Se não há separador decimal e há um único separador de milhar que não fecha 3 dígitos depois dele, a pessoa usou o separador do outro idioma como decimal: "12.5" em pt-BR é 12,5. Senão, os separadores de milhar saem: "1.234" é 1234.
4. O separador decimal vira ponto. O que sobra precisa ser dígitos com no máximo um ponto; senão, é inválido.
5. Exemplo: "R$ 1.234,56" em pt-BR é 1234,56.

**Escrita** (pelos dados CLDR do idioma, os mesmos do padrão Intl do navegador e do servidor):

| Formato | Casas decimais (mínimo e máximo) | Exemplo pt-BR |
|---|---|---|
| Decimal | 0 e 3 | 1.234.567,89 |
| Moeda | 2 e 2 | R$ 1.234,50 |
| Percentual | 0 e 2 | 12,5% |

- Separador de milhar ligado por padrão. A moeda padrão é BRL, e a moeda é do dado, não do idioma.
- **Percentual:** o número é o que a pessoa lê. 12,5 quer dizer 12,5% (e não 0,125).
- Valor que não é número vira texto vazio.
- **Abreviado**, para indicador (card de número, eixo e rótulo de gráfico): a partir de 1.000, com as palavras do idioma (em pt-BR, mil, mi e bi) e uma casa decimal no máximo, sem o ",0". Abaixo de 1.000, e no percentual, o número sai completo. Quando abrevia, o número completo fica no Tooltip; em tabela e campo, o número é sempre completo ([Escrita e formatos](../escrita-e-formatos.md), seção 8).

| Valor | Abreviado | Completo |
|---|---|---|
| 1.234 | 1,2 mil | 1.234 |
| 1.000 | 1 mil | 1.000 |
| 1.950 | 2 mil | 1.950 |
| 3.400.000 | 3,4 mi | 3.400.000 |
| 2.100.000.000 | 2,1 bi | 2.100.000.000 |
| R$ 1.250.000,00 | R$ 1,3 mi | R$ 1.250.000,00 |
| 999 | 999 | 999 |

- **Arredondamento:** meio para cima, sem erro de ponto flutuante (1,005 com 2 casas dá 1,01).

**Validação:** vazio; não é número ("Valor inválido. Use só números."); não é inteiro quando a tela pede inteiro; abaixo do mínimo; acima do máximo. O mínimo e o máximo são incluídos, e a mensagem os cita no formato do campo ("O valor precisa ser até R$ 100.000,00.").

### Senha

As regras padrão são as mesmas do painel do Password Input, para o formulário validar no envio o mesmo que o painel mostra. Conferidas nesta ordem:

| Regra | Padrão | Cumprida quando |
|---|---|---|
| Tamanho mínimo | 8 | Tem pelo menos 8 caracteres, contando cada caractere Unicode como um |
| Maiúscula | ligada | Tem uma letra maiúscula (qualquer alfabeto, com acento) |
| Minúscula | desligada | Tem uma letra minúscula |
| Número | ligada | Tem um dígito de 0 a 9 |
| Especial | ligada | Tem um caractere que não é letra nem número (espaço conta) |

A validação devolve a mensagem da **primeira** regra não cumprida. Senha vazia: passa, ou "Informe a senha." quando é obrigatória.

### Arquivo

1. Sem arquivo: passa, ou "Escolha um arquivo." quando é obrigatório.
2. **Tipo:** a lista de aceitos segue o formato do atributo HTML `accept`, sem diferenciar maiúscula. Extensão (".pdf"): o nome do arquivo termina nela. Família ("image/*"): o tipo MIME do arquivo começa por "image/". Tipo MIME ("application/pdf"): igual ao do arquivo. Lista vazia aceita tudo.
3. **Tipos na mensagem:** extensão sem o ponto e em maiúsculas (PDF); família pelo nome (imagem, áudio, vídeo, texto); tipo MIME pelo subtipo em maiúsculas. Sem repetir, separados por vírgula: "Use PDF, imagem."
4. **Tamanho:** em bytes; erro quando passa do máximo (o máximo é aceito). Base 1024 (decidido em 17/12/2026): 1 kB = 1.024 bytes, 1 MB = 1.048.576 bytes, 1 GB = 1.073.741.824 bytes.
5. **Tamanho na mensagem:** a maior unidade que cabe (GB, MB, kB ou byte), unidade curta, até 1 casa decimal, no idioma: 5.242.880 bytes é "5 MB"; 1.536 é "1,5 kB".
6. Ordem: obrigatório, tipo, tamanho.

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
| Período | "O início precisa ser antes do fim." · "Informe o início e o fim do período." · "O início e o fim precisam ser em dias diferentes." |
| Hora | "Hora inválida. Use hh:mm, de 00:00 a 23:59." |
| Duração | "A duração precisa ser maior que zero." |
| Número | "Valor inválido. Use só números." · "O valor precisa ser a partir de 1." · "O valor precisa ser até R$ 100.000,00." · "Use um número inteiro, sem casas decimais." |
| Senha | A primeira regra não cumprida: "A senha precisa ter pelo menos 8 caracteres." · "A senha precisa ter pelo menos uma letra maiúscula." · "A senha precisa ter pelo menos uma letra minúscula." · "A senha precisa ter pelo menos um número." · "A senha precisa ter pelo menos um caractere especial (como !, @, #)." |
| Arquivo | "Tipo de arquivo não aceito. Use PDF, imagem." · "O arquivo passa de 5 MB. Escolha um arquivo menor." |
| Obrigatório | "Informe o CPF.", "Informe o CNPJ.", "Informe o CPF ou o CNPJ.", "Informe o CEP.", "Informe o telefone.", "Informe a data.", "Informe a hora.", "Informe a duração.", "Informe o valor.", "Informe a senha.", "Escolha um arquivo." |

Estes textos são a redação aprovada pela UX (decidido em 17/12/2026). O produto pode trocá-los pela troca de mensagens da validação.

## Quando validar

A regra da decisão 14 e da ficha do [Input](input.md): o erro aparece quando a pessoa sai do campo; depois disso, some assim que o valor fica válido; ao enviar, valida tudo e mostra o resumo. As regras não decidem quando: a tela valida ao sair do campo, a cada mudança de valor (só para limpar o erro) e no envio.

## Preenchimento assistido

O endereço a partir do CEP e a razão social a partir do CNPJ.

- **O @cit não chama nenhum serviço.** O produto escolhe o fornecedor (o serviço de endereço do próprio produto, os Correios, a ViaCEP, a BrasilAPI, um cadastro interno) e entrega uma função que busca e devolve o endereço ou a empresa, ou "não existe". Quem recebe o CEP e o CNPJ digitados, o contrato com o serviço e a chave de acesso ficam com o produto.
- **Contrato do fornecedor:** recebe a chave limpa (CEP com 8 dígitos; CNPJ com 14 caracteres, letras maiúsculas, sem pontuação) e um sinal para cancelar. Devolve os dados, ou "não existe" quando a chave não existe; falha do serviço é erro, não "não existe".
- **Endereço:** CEP, logradouro, complemento, bairro, cidade, UF (a sigla, como "SP") e o código IBGE do município quando o fornecedor traz. Só o CEP é garantido.
- **Empresa:** CNPJ, razão social (garantidos), nome fantasia, situação e endereço.
- **Quando busca:** só com a chave completa. CEP: 8 dígitos, não todos zero. CNPJ: 14 caracteres com os verificadores certos, para não gastar chamada com CNPJ errado. Quando a chave muda, cancela a busca anterior; a mesma chave não é buscada de novo, a menos que a tela peça "tentar de novo" (depois de um erro do serviço, por exemplo).
- **Estados da busca:** `ocioso` (sem chave completa), `buscando`, `encontrado`, `nao-encontrado` e `erro`. Quando os dados chegam, a tela recebe um aviso, uma vez, para preencher os campos.
- **A busca não tem texto.** A tela diz "Buscando o endereço…" e "CEP não encontrado. Preencha o endereço.", e os campos continuam editáveis: o preenchimento ajuda, não trava.

**Como a tela mostra a busca do CEP** (decidido em 17/12/2026):
- O carregando aparece dentro do campo do CEP.
- O endereço que chega preenche só os campos vazios. O que a pessoa já digitou não é sobrescrito.
- Depois de preencher, o foco vai para o campo Número.

## Acessibilidade

- As mensagens vão no erro do Field, que liga o erro ao campo (`aria-invalid` e `aria-describedby`) e anuncia quando aparece.
- O texto da busca ("Buscando o endereço…") vai numa região que o leitor de tela anuncia sem interromper (`aria-live="polite"`), como na prancha 09.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| A mesma regra de CPF no front e no back, pelo algoritmo desta ficha | Uma expressão regular de CPF escrita na tela |
| Trocar a mensagem pela troca de mensagens da validação | Trocar a mensagem com uma condição depois da validação |
| O fornecedor de CEP do produto, entregue à busca | Chamar um serviço público direto do componente |
| A formatação de moeda desta ficha numa tabela | Montar "R$ " + valor com duas casas à mão |

## Implementação React (@cit)

**Arquivos:** `registry/cit/lib/br/` (funções puras, sem React e sem dependência: rodam no navegador, no Node e em qualquer framework JavaScript) e `registry/cit/hooks/use-preenchimento.ts` (o preenchimento assistido na tela). Instale com `npx shadcn add @cit/validacoes-br`; as funções chegam em `@/lib/br/`.

| Arquivo | Funções |
|---|---|
| `documentos.ts` | CPF, CNPJ (numérico e alfanumérico), CPF ou CNPJ, CEP e telefone: `formatarX`, `normalizarX`, `xValido`, `validarX`; `somenteDigitos`, `somenteAlfanumericos`, `aplicarMascara`, `tipoCpfCnpj`, `DDDS_VALIDOS`, `PADRAO_CPF`, `PADRAO_CNPJ`, `PADRAO_CEP`, `PADRAO_TELEFONE_FIXO`, `PADRAO_TELEFONE_CELULAR` |
| `datas.ts` | `lerData` (dd/mm/aaaa ou ISO), `dataValida`, `validarData` (mínima, máxima, idade mínima e máxima), `calcularIdade`, `validarPeriodo`, `lerHora` ("930" e "9:30"), `horaValida`, `validarHora`, `formatarDataDigitada`, `formatarHoraDigitada`, `formatarDuracaoDigitada`, `completarDuracao`, `duracaoEmMinutos`, `minutosEmDuracao`, `validarDuracao` (aceita zero ou não), `formatarData`, `formatarHora`, `dataParaIso`, `dataParaTexto` |
| `numeros.ts` | `formatarNumero` e `formatarMoeda` (BRL padrão), as duas com `abreviar: true` para o abreviado (notação compacta do `Intl.NumberFormat`, `casasMaximas` padrão 1), `formatarPercentual`, `lerNumero`, `validarNumero` (mínimo, máximo, inteiro), `separadores`, `simboloMoeda`, `arredondar`, `limitar` |
| `regras.ts` | `validarSenha` e `conferirSenha` (as regras do PasswordInput), `validarArquivo` (tipo e tamanho), `tipoDeArquivoAceito`, `formatarTamanho`, `KB`, `MB`, `GB` |
| `preenchimento.ts` | `buscarCep`, `buscarCnpj`, `cepParaBusca`, `cnpjParaBusca`, `preencherVazios` (junta o que chegou só nos campos vazios) e os tipos `FornecedorCep`, `FornecedorCnpj`, `Endereco` e `Empresa` |

**Como as funções respondem:**

- `validarX(valor, opcoes)` devolve a mensagem de erro, pronta para o `error` do `Field`, ou `undefined` quando o valor está certo.
- `obrigatorio: true` liga a mensagem de obrigatório; o asterisco continua no `required` do `Field`.
- `mensagens` troca uma ou mais. As que citam um número ou uma data são funções: `{ idadeMinima: (anos) => \`Minimum age: ${anos}.\` }`. As padrão estão em `DEFAULT_MENSAGENS_DOCUMENTOS`, `DEFAULT_MENSAGENS_DATAS`, `DEFAULT_MENSAGENS_NUMEROS` e `DEFAULT_MENSAGENS_REGRAS`.
- Opções por função: `validarTelefone` recebe `tipo` (`fixo`, `celular`, `qualquer`); `validarData` recebe `minima`, `maxima`, `idadeMinima`, `idadeMaxima`, `referencia` e `locale`; `validarPeriodo` recebe `permitirMesmoDia` (padrão `true`); `validarNumero` recebe `minimo`, `maximo`, `inteiro` e as opções de formato (`locale`, `formato`, `moeda`, `casasMinimas`, `casasMaximas`, `agrupar`); `validarSenha` recebe `minimo`, `maiuscula`, `minuscula`, `numero` e `especial`; `validarArquivo` recebe `tipos`, `tamanhoMaximo` (em bytes, escrito como `5 * MB`) e `locale`.
- Datas e números são formatados por `Intl.DateTimeFormat` e `Intl.NumberFormat`.

**Quando validar:** a tela chama no `onBlur`, no `onValueChange` (só para limpar o erro) e no envio.

**Preenchimento assistido:**

- `buscarCep(cep, fornecedor, { signal })` e `buscarCnpj(cnpj, fornecedor, { signal })`. Só chamam o fornecedor com o documento completo, mandam o valor limpo e devolvem `null` quando não chamam.
- `useBuscaCep(cep, fornecedor, { onEncontrado })` e `useBuscaCnpj(cnpj, fornecedor, { onEncontrado })` buscam quando o valor fica completo, cancelam a busca anterior pelo `AbortController`, não buscam de novo a mesma chave e devolvem `status`, `dados`, `erro` e `tentarDeNovo`. `ativo: false` desliga a busca. `usePreenchimento` é a versão genérica.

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

**Faça e não faça no código:** `validarCpf(valor)` no front e no back, nunca uma regex na tela; `mensagens` para traduzir, nunca um `if` depois da função; `formatarMoeda(valor)` numa tabela, nunca `"R$ " + valor.toFixed(2)`.

Os testes das regras estão em `scripts/validacoes-br.test.mjs`.

## O que muda no código

Nada pendente.
