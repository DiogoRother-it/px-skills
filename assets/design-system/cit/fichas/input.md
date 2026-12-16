# Input

**Para que serve:** receber um valor curto e livre que a pessoa digita, numa linha só: nome, e-mail, código, valor em reais.
**Status:** `stable` · **Código:** `registry/cit/ui/input.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor é livre e cabe numa linha | O texto tem várias linhas → **Textarea** (Guia 6) |
| Não existe lista de opções | O valor sai de uma lista → **Select** ou **Combobox** (Guia 1) |
| A pessoa digita um valor em reais → **CurrencyInput** (abaixo) | A pessoa digita vários valores (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | O valor é uma data ou período → **Date Picker** |
| | O texto precisa de negrito, listas ou links → **Rich Text Editor** (Guia 6) |
| | O valor só é exibido e nunca editado → texto comum, sem campo |

**Parecidos:** Guias 1 (escolher valores) e 6 (texto longo).

## Anatomia

Todo Input de formulário vai dentro de um **Field**, que monta as partes e liga a acessibilidade sozinho.

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Campo | `FieldControl` com o `Input` dentro | Sim |
| Ajuda | `FieldDescription` | Não. Embaixo do campo |
| Erro | prop `error` do `Field` (vira `FieldError`) | Só com erro. Embaixo do campo, no lugar da ajuda |
| Contador | `showCount` com `maxLength` | Não. Embaixo, à direita |

Vários campos em sequência vão num `FieldGroup`. Um grupo com título vai num `FieldSet` com `FieldLegend`.

## Variantes

O Input não tem variante visual. O que muda é o que vai nas pontas e o tipo do valor.

| Forma | Nome no código | Quando usar |
|---|---|---|
| Campo puro | `Input` | O caso comum |
| Com ícone | `startIcon`, `endIcon` | Ícone que ajuda a reconhecer o campo (lupa na busca) ou um botão pequeno na ponta (limpar) |
| Com prefixo ou sufixo | `prefix`, `suffix` | Texto fixo que faz parte do valor e a pessoa não digita: "R$", "%", "dias", ".com.br" |
| Senha | `type="password"` | Ganha sozinho o botão de mostrar e ocultar a senha, na ponta direita |
| Valor em reais | `CurrencyInput` | Valor em dinheiro. Ver abaixo |
| Com contador | `showCount` com `maxLength` | Quando há limite de caracteres e a pessoa pode chegar perto dele |

**CurrencyInput.** Campo de dinheiro com máscara: os dígitos entram da direita para a esquerda, como numa calculadora. Digitar 12312321 mostra 123.123,21. O valor nunca fica inválido e o cursor não pula. O prefixo "R$", o separador de milhar e o decimal saem do `locale` e do `currencyPrefix`, e não do texto da tela. Abre o teclado numérico no celular.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `size="sm"` | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | padrão | Formulários. A mesma altura do Select e do Button padrão |

O `sm` vale para o campo puro e para o campo com ícones, prefixo e sufixo, e passa para o PasswordInput e o CurrencyInput. Muda só a altura, como no Select: o padding e o texto ficam iguais. Altura pelos tokens `--control-h-sm` e `--control-h-md`. Um número em `size` continua sendo o atributo do HTML (largura em caracteres).

## Conteúdo

- **Rótulo sempre visível**, acima do campo. Curto, um substantivo: "E-mail", "Grupo solucionador". Sem dois-pontos no fim.
- **Placeholder não substitui o rótulo.** Use para um exemplo de formato ("nome@empresa.com.br") ou deixe vazio.
- **Ajuda** só quando o formato não é óbvio ou a pessoa precisa saber para que serve o dado. Uma frase.
- **Erro específico**, que diz o que corrigir: "CPF inválido. Confira os 11 números.", e não "Campo inválido".
- **Obrigatório:** asterisco vermelho depois do rótulo (`required` no `Field`), em todo campo obrigatório, em qualquer formulário (decisão da UX, 2026-11-26). Os opcionais não ganham marca.
- **Ícone de 16px** nas pontas (decisão 7). O `startIcon` e o `endIcon` já levam o ícone a 16px; um ícone com `size-*` próprio fica com o dele.
- **Largura:** no formulário, o campo ocupa a coluna do grid. Valor curto e de formato fixo (CEP, data, código) fica numa coluna menor do grid, nunca com largura solta.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo transparente | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18) | Campo com o cursor |
| Erro | Borda `destructive` sólida, mensagem embaixo | Valor que não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, no claro e no escuro. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, cursor comum; o foco continua visível. O texto continua legível e copiável | O valor existe e é mostrado no formulário, mas a pessoa não pode mudar |
| Limite do contador | Contador em `destructive-ink` | O texto chegou ao `maxLength` |

**Desabilitado ou somente leitura?** Somente leitura mostra um dado que vale, e que a pessoa pode ler e copiar (número do chamado, quem abriu). Desabilitado é um campo que não se aplica agora, e o valor nem conta. Se a pessoa vai se perguntar por que não pode editar, a ajuda do campo diz o motivo.

## Validação

Da documentação antiga, que continua valendo:
- Erro sempre perto do campo, nunca só no topo.
- Formato conhecido (e-mail, CPF): valida ao sair do campo.
- Regra de negócio: valida ao salvar.
- Vários erros ao salvar: um Alert com o resumo no topo, além do erro em cada campo.

Não mostre erro antes de a pessoa terminar de digitar e sair do campo. Depois que o erro aparece, ele some assim que o valor fica válido, sem esperar a pessoa sair do campo.

## Comportamento

- **Teclado:** Tab entra e sai. Enter dentro de um formulário envia o formulário.
- **Clicar no rótulo** leva o cursor ao campo.
- **Senha:** o botão de mostrar entra na ordem do Tab, depois do campo.
- **Contador:** conta enquanto a pessoa digita e não deixa passar do limite.

## Responsivo

- No celular, o texto do campo sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, o campo ocupa a largura toda.
- O botão de mostrar a senha (16px) tem área de toque de 44 × 44px abaixo de 768px (decisão 18), por o utilitário `touch-target` do tema.
- O `sm` (32) é para uso denso no computador. Um `<input>` não aceita a área invisível; no celular, prefira o tamanho padrão.
- Use o tipo certo (`email`, `tel`, `url`) para abrir o teclado certo. O CurrencyInput já abre o numérico.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre. O `Field` faz isso: liga rótulo, ajuda e erro ao campo e marca obrigatório e erro para o leitor de tela.
- **Campo sem rótulo visível** (busca numa barra de ferramentas): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- O botão de mostrar senha tem nome ("Mostrar senha", "Ocultar senha").
- O contador é anunciado sem interromper a pessoa.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Rótulo "E-mail" acima, exemplo no placeholder | Placeholder "Digite seu e-mail" e nenhum rótulo |
| "CPF inválido. Confira os 11 números." | "Campo inválido" |
| CurrencyInput para valores em reais | Input com "R$" digitado pela pessoa |
| `prefix="R$"` ou `suffix="%"` | Ícone solto posicionado por cima do campo |
| Somente leitura para o número do chamado | Desabilitado para um dado que a pessoa precisa ler e copiar |
| Tag input para vários e-mails | Input com e-mails separados por vírgula |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: altura de 40px (32px no `sm`), padding lateral de 16px, raio de 8px (`--radius-md`), borda de 1px (`--input`), texto de 16px no celular e 14px a partir de 768px, espaço de 8px entre o campo e as partes das pontas. Rótulo de 14px peso 500. Ajuda e erro de 14px (erro em peso 500). Contador de 12px. Espaço de 8px entre rótulo, campo e ajuda; 16px entre campos do `FieldGroup`.

## O que muda no código

- O `disabled-*` e o `destructive-ink` só existem na marca `centralit` (o Tag input já trata isso com reserva).
- A documentação antiga não cita prefixo, sufixo, senha, somente leitura nem CurrencyInput. Esta ficha passa a ser a regra.
