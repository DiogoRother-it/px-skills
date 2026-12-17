# Input

**Para que serve:** receber um valor curto e livre que a pessoa digita, numa linha só: nome, e-mail, código, valor em reais.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro seguem a ficha do [Field](field.md)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor é livre e cabe numa linha | O texto tem várias linhas → **Textarea** (Guia 6) |
| Não existe lista de opções | O valor sai de uma lista → **Select** ou **Combobox** (Guia 1) |
| A pessoa digita um valor em reais → **campo de moeda** (abaixo) | A pessoa digita vários valores (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | O valor é uma data ou período → **Date Picker** |
| | O texto precisa de negrito, listas ou links → **Rich Text Editor** (Guia 6) |
| | O valor só é exibido e nunca editado → texto comum, sem campo |

**Parecidos:** Guias 1 (escolher valores) e 6 (texto longo).

## Variantes

O Input não tem variante visual. O que muda é o que vai nas pontas e o tipo do valor.

| Forma | Identificador | Quando usar |
|---|---|---|
| Campo puro | padrão | O caso comum |
| Com ícone | ícone inicial, ícone final | Ícone que ajuda a reconhecer o campo (lupa na busca) ou um botão pequeno na ponta (limpar) |
| Com prefixo ou sufixo | prefixo, sufixo | Texto fixo que faz parte do valor e a pessoa não digita: "R$", "%", "dias", ".com.br" |
| Senha | `type="password"` | Ganha sozinho o botão de mostrar e ocultar a senha, na ponta direita |
| Valor em reais | campo de moeda | Valor em dinheiro. Ver abaixo |
| Com contador | contador, com `maxlength` | Quando há limite de caracteres e a pessoa pode chegar perto dele |

**Campo de moeda.** Campo de dinheiro com máscara: os dígitos entram da direita para a esquerda, como numa calculadora. Digitar 12312321 mostra 123.123,21. O valor nunca fica inválido e o cursor não pula. O prefixo "R$", o separador de milhar e o decimal saem do idioma (pt-BR por padrão) e do símbolo configurado, e não do texto da tela. Abre o teclado numérico no celular. O valor que sai do campo é um número em reais (ou vazio).

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | `default` | Formulários. A mesma altura do Select e do Button padrão |

O `sm` vale para o campo puro e para o campo com ícones, prefixo e sufixo, e passa para o campo de senha e o de moeda. Muda só a altura, como no Select: o padding e o texto ficam iguais. Altura pelos tokens `--control-h-sm` e `--control-h-md`.

## Especificação

### Anatomia

Todo Input de formulário vai dentro de um **Field** (rótulo, ajuda e erro: ver a ficha do Field).

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Contêiner, com a borda | Sim |
| 3 | Ícone inicial | Não |
| 4 | Prefixo | Não |
| 5 | Texto digitado ou placeholder | Sim |
| 6 | Sufixo | Não |
| 7 | Ícone final ou botão de mostrar a senha | Não. No campo de senha, entra sozinho |
| 8 | Ajuda ou erro (do Field) | Não. Embaixo do campo; o erro no lugar da ajuda |
| 9 | Contador | Não. Embaixo, à direita |

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura | 40px | 32px | `--control-h-md`, `--control-h-sm` |
| Padding lateral | 16px | 16px | `px-4` |
| Padding vertical (campo puro) | 4px | 4px | `py-1` |
| Espaço entre as partes das pontas e o texto | 8px | 8px | `gap-2` |
| Raio | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Ícone das pontas | 16px | 16px | `size-4` (decisão 7) |
| Fonte do texto digitado | 16px abaixo de 768px, 14px a partir de 768px | igual | `text-base`, `md:text-sm` |
| Fonte do prefixo e do sufixo | 14px | 14px | `text-sm` |
| Contador | 12px, 4px abaixo do campo | igual | `text-xs`, `gap-1` |
| Sombra | `--sh-flat` | `--sh-flat` | `shadow-flat` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda o texto da página (`--foreground`); placeholder em `--muted-foreground` | `--input` |
| Hover | igual ao padrão | igual ao padrão | igual ao padrão. O campo não muda no hover: a borda e o foco já mostram onde ele está (decidido em 17/12/2026) |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text` (também ícones, prefixo e sufixo) | `--disabled-border`, sem sombra |
| Somente leitura | `--muted` | igual ao padrão | `--input` |

Outras cores: ícones, prefixo e sufixo em `--muted-foreground`; o botão de mostrar a senha vai a `--foreground` no hover. Texto selecionado: fundo `--primary`, texto `--primary-foreground`. Contador em `--muted-foreground`, e em `--destructive-ink` ao chegar ao limite.

### Tipografia

- Texto digitado: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Prefixo e sufixo: `text-body` (14px).
- Contador: `text-body-sm` (12px).
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo. Curto, um substantivo: "E-mail", "Grupo solucionador". Sem dois-pontos no fim.
- **Placeholder não substitui o rótulo.** Use para um exemplo de formato ("nome@empresa.com.br") ou deixe vazio.
- **Ajuda** só quando o formato não é óbvio ou a pessoa precisa saber para que serve o dado. Uma frase.
- **Erro específico**, que diz o que corrigir: "CPF inválido. Confira os 11 números.", e não "Campo inválido".
- **Obrigatório:** asterisco vermelho depois do rótulo, em todo campo obrigatório, em qualquer formulário (decisão da UX, 2026-11-26). Os opcionais não ganham marca.
- **Ícone de 16px** nas pontas (decisão 7). Um ícone com tamanho próprio fica com o dele.
- **Largura:** no formulário, o campo ocupa a coluna do grid. Valor curto e de formato fixo (CEP, data, código) fica numa coluna menor do grid, nunca com largura solta.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo `--background` (no escuro, `--input` a 30%) | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18) | Campo com o cursor |
| Erro | Borda `destructive` sólida, mensagem embaixo | Valor que não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, no claro e no escuro. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, cursor comum; o foco continua visível. O texto continua legível e copiável | O valor existe e é mostrado no formulário, mas a pessoa não pode mudar |
| Limite do contador | Contador em `destructive-ink` | O texto chegou ao `maxlength` |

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
- **Só letras** (decidido em 17/12/2026): campo de nome ou de cidade pode ligar a opção "só letras", que não deixa dígitos entrarem enquanto a pessoa digita (letras com acento, espaço, hífen e apóstrofo entram). Texto livre, como descrição e endereço, aceita tudo. Campo só de números usa o Number Input ou o Masked Input, que já não deixam letras entrar.

## Responsivo

- No celular, o texto do campo sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, o campo ocupa a largura toda.
- O botão de mostrar a senha (16px) tem área de toque de 44 × 44px abaixo de 768px (decisão 18), por uma área invisível que não muda o desenho.
- O `sm` (32) é para uso denso no computador. Um `input` não aceita a área invisível; no celular, prefira o tamanho padrão.
- Use o tipo certo (`email`, `tel`, `url`) para abrir o teclado certo. O campo de moeda já abre o numérico (`inputmode="decimal"`).

## Acessibilidade

- **Rótulo ligado ao campo**, sempre. O Field faz isso: liga rótulo, ajuda e erro ao campo e marca obrigatório e erro para o leitor de tela.
- **Campo sem rótulo visível** (busca numa barra de ferramentas): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- O botão de mostrar senha tem nome ("Mostrar senha", "Ocultar senha").
- O contador é anunciado sem interromper a pessoa (`aria-live="polite"`).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Rótulo "E-mail" acima, exemplo no placeholder | Placeholder "Digite seu e-mail" e nenhum rótulo |
| "CPF inválido. Confira os 11 números." | "Campo inválido" |
| Campo de moeda para valores em reais | Input com "R$" digitado pela pessoa |
| Prefixo "R$" ou sufixo "%" do próprio campo | Ícone solto posicionado por cima do campo |
| Somente leitura para o número do chamado | Desabilitado para um dado que a pessoa precisa ler e copiar |
| Tag input para vários e-mails | Input com e-mails separados por vírgula |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/input.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro).

| Contrato | No React |
|---|---|
| Rótulo, controle, ajuda, erro | `FieldLabel`, `FieldControl` com o `Input` dentro, `FieldDescription`, prop `error` do `Field` (vira `FieldError`) |
| Vários campos, grupo com título | `FieldGroup`; `FieldSet` com `FieldLegend` |
| Ícone inicial e final | `startIcon`, `endIcon` |
| Prefixo e sufixo | `prefix`, `suffix` |
| Contador | `showCount` com `maxLength` |
| Tamanho | `size="sm"` ou `size="default"` (padrão). Um número em `size` continua sendo o atributo do HTML (largura em caracteres), com a altura padrão |
| Somente leitura | `readOnly` |
| Obrigatório | `required` no `Field` |
| Campo de moeda | `CurrencyInput`, controlado por número em reais (`value`, `defaultValue`, `onValueChange(valor ou undefined)`), com `locale` (padrão `"pt-BR"`) e `currencyPrefix` (padrão `"R$"`) |
| Nomes do botão de senha | `showPasswordLabel` (padrão "Mostrar senha") e `hidePasswordLabel` (padrão "Ocultar senha") |

O que o React já faz sozinho:
- Com qualquer afixo, o campo vira um invólucro flex que leva borda, foco, desabilitado e erro, e o `<input>` fica sem borda dentro. Sem afixo, é o `<input>` puro.
- `type="password"` ganha o botão de mostrar (ícones `Eye` e `EyeOff`), a menos que venha um `endIcon` próprio. O botão usa o utilitário `touch-target` do tema.
- O `startIcon` e o `endIcon` levam o ícone a 16px; um ícone com `size-*` próprio fica com o dele.
- Somente leitura é pela prop, e não pelo pseudo `:read-only`, que também casaria o desabilitado.

```tsx
<Field error={erro} required>
  <FieldLabel>Valor</FieldLabel>
  <FieldControl>
    <CurrencyInput value={valor} onValueChange={setValor} />
  </FieldControl>
</Field>

<Input size="sm" startIcon={<Search />} placeholder="Buscar" aria-label="Buscar" />
```

## O que muda no código

- O `disabled-*` e o `destructive-ink` só existem na marca `centralit` (o Tag input já trata isso com reserva).
- A documentação antiga não cita prefixo, sufixo, senha, somente leitura nem CurrencyInput. Esta ficha passa a ser a regra.
- **Só letras:** criar a opção no Input que bloqueia dígitos ao digitar (decidido em 17/12/2026).
