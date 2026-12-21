# Field e Label

**Para que serve:** montar um campo de formulário completo (rótulo, campo, ajuda e erro) e ligar a acessibilidade entre as partes. É a casa das regras gerais de campo, que valem para Input, Textarea, Select, Combobox, Multi-select, Date Picker e os demais.
**Status:** `stable` (Field e Label, versão 0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Todo campo de formulário: Input, Textarea, Select, Combobox, Date Picker | O campo fica numa barra de ferramentas, sem rótulo visível (busca, filtro rápido) → o campo sozinho com `aria-label` |
| Um grupo de opções que responde a uma pergunta (Radio, vários Checkbox) → grupo com título (`fieldset` com `legend`) | O dado só é exibido e nunca editado → texto comum, em pares de rótulo e valor |
| Uma seção de formulário com título (Endereço, Dados do contrato) → grupo com título (`fieldset` com `legend`) | O título é de uma seção da página, e não de um grupo de campos → título comum da página |
| Checkbox ou Switch com o rótulo ao lado → Field em linha | É ligar algo com efeito imediato, fora de formulário → **Switch** sozinho com rótulo (Guia 2) |

**Parecidos:** Guias 1 (escolher valores), 2 (ligar e escolher) e 6 (texto longo). As fichas de cada campo apontam para esta nas regras de rótulo, ajuda, erro, obrigatório e validação.

## Variantes

| Forma | Identificador | Quando usar |
|---|---|---|
| Empilhado | `vertical` (padrão) | Todo campo de texto, lista, data ou upload. Rótulo acima, campo, ajuda ou erro embaixo |
| Em linha | `horizontal` | Só Checkbox, Switch e item de Radio, com o rótulo à direita do controle |
| Legenda de seção | `legend` (padrão da legenda), 16px | Título de uma seção de formulário (Endereço, Dados do contrato) |
| Legenda de pergunta | `label`, 14px | A pergunta de um grupo de Radio ou Checkbox ("Prioridade", "Canais de aviso"). Fica com cara de rótulo de campo |

**Empilhado ou em linha?** Campo que recebe valor é sempre empilhado: o rótulo fica acima do campo, nunca à esquerda, nem em tela de configurações. Em linha é só para o controle pequeno que se marca, em que o rótulo ao lado é o próprio alvo do clique.

## Tamanhos

O Field não tem tamanho. A altura vem do campo de dentro (40px no Input e no Select). A legenda tem os dois tamanhos acima.

## Especificação

### Anatomia

Todo campo de formulário vai dentro de um **Field**. Ele gera os ids e liga rótulo, ajuda e erro ao campo sozinho.

| # | Parte | Obrigatória | O que é |
|---|---|---|---|
| 1 | Campo completo | Sim | Envolve as partes. Recebe obrigatório, erro e a forma (empilhado ou em linha) |
| 2 | Rótulo | Sim, sempre visível | O nome do campo. No campo obrigatório, ganha o asterisco |
| 3 | Asterisco | Só no obrigatório | Depois do rótulo, escondido do leitor de tela |
| 4 | Controle | Sim | O campo em si (Input, Select...), ligado ao rótulo, à ajuda e ao erro. Um campo só por Field |
| 5 | Ajuda | Não | Uma frase embaixo do campo. Com o contador do campo (Textarea, Tag input), ajuda à esquerda e contador à direita, na mesma linha (decidido em 21/12/2026) |
| 6 | Erro | Só com erro | Embaixo do campo, no lugar da ajuda |
| 7 | Sequência de campos | Não | Empilha vários Field com espaço padrão |
| 8 | Grupo com título (`fieldset` com `legend`) | Não | Seção de formulário ou grupo de opções. Pode ser obrigatório (asterisco na legenda) e ter erro (mensagem embaixo das opções) |
| 9 | Título e texto ao lado do controle | Não | Checkbox ou Switch com rótulo e explicação em duas linhas |
| 10 | Divisória | Não | Linha entre blocos do mesmo formulário, com texto opcional no meio ("ou") |

O **Label** é o rótulo puro. Dentro de formulário, use sempre o rótulo do Field, que já sabe o id do campo e o obrigatório. Label solto só para um controle que não cabe no Field.

### Medidas

O Field não tem tamanho; as medidas são de espaço entre as partes.

| Medida | Valor | Origem |
|---|---|---|
| Espaço entre rótulo, controle e ajuda ou erro | 8px | `gap-2` |
| Rótulo até o valor, no campo de texto somente leitura (decidido em 20/12/2026) | 4px: o valor sobe 4px; a ajuda continua 8px abaixo dele | `-mt-1` no valor |
| Espaço entre campos da sequência e dentro do grupo com título | 16px | `gap-4` |
| Asterisco até o texto do rótulo e da legenda | 4px (decidido em 21/12/2026) | `gap-2` do rótulo menos 4px no asterisco, `ms-1` na legenda |
| Espaço abaixo da legenda | 4px | `mb-1` |
| Espaço entre título e texto ao lado do controle | 4px | `gap-1` |
| Entrelinha do rótulo | 1 | `leading-none` |
| Entrelinha do título e texto ao lado do controle | 1,375 | `leading-snug` |
| Divisória | 1px de altura; texto do meio com 8px de cada lado | `h-px`, `px-2` |
| Raio, ícone | não se aplicam | |

### Cores por estado

| Estado | Rótulo e legenda | Ajuda | Erro | Asterisco |
|---|---|---|---|---|
| Padrão | herda o texto da página (`--foreground`) | `--muted-foreground` | | `--destructive-ink` (corrigido em 21/12/2026: o `--destructive` dava 3,81:1 no escuro) |
| Erro | igual ao padrão | sai da tela | `--destructive-ink` | `--destructive-ink` (corrigido em 21/12/2026) |
| Desabilitado (campo ou grupo) | `--disabled-text`, cursor de não permitido | `--disabled-text` | | `--destructive-ink` (corrigido em 21/12/2026) |

O controle (fundo, texto e borda) segue a ficha de cada campo. No somente leitura, o campo de texto não tem fundo nem borda: o valor é texto em `--foreground`, e o vazio, "Não informado", em `--muted-foreground` (decidido em 20/12/2026; detalhe na ficha do Input). Divisória: linha em `--border`; texto do meio em `--muted-foreground` sobre `--background`.

### Tipografia

| Parte | Estilo | Do código |
|---|---|---|
| Rótulo | `text-label`, com entrelinha 1 | 14px, peso 500 |
| Ajuda | `text-body` | 14px, peso 400 |
| Erro | `text-label` | 14px, peso 500 |
| Legenda de seção (`legend`) | nenhum estilo igual (o `text-title-4` tem peso 600) | 16px, peso 500 |
| Legenda de pergunta (`label`) | `text-label` | 14px, peso 500 |
| Título ao lado do controle | `text-label`, com entrelinha 1,375 | 14px, peso 500 |
| Texto da divisória | `text-body-sm` | 12px, peso 400 |

## Conteúdo

- **Rótulo sempre visível**, acima do campo. Curto, um substantivo: "E-mail", "Grupo solucionador". Sem dois-pontos no fim. Primeira letra maiúscula, o resto minúsculo.
- **Rótulo numa linha só.** Se não cabe, a explicação vai na ajuda, e não no rótulo.
- **Placeholder não substitui o rótulo.** Serve para um exemplo de formato ("nome@empresa.com.br") ou fica vazio.
- **Ajuda** só quando o formato não é óbvio ou a pessoa precisa saber para que serve o dado. Uma frase. Limite de caracteres também vai na ajuda ("Até 500 caracteres") quando a pessoa precisa saber antes de digitar.
- **Erro específico**, que diz o que corrigir: "CPF inválido. Confira os 11 números.", e não "Campo inválido". Campo obrigatório vazio: "Informe o e-mail", "Escolha a prioridade", com o verbo da ação.
- **Obrigatório:** asterisco vermelho depois do rótulo, em todo campo obrigatório, em qualquer formulário (decisão da UX, 2026-11-26). Os opcionais não ganham marca, nem "(opcional)".
- **Grupo obrigatório** (Radio, Checkbox): o asterisco vai na legenda da pergunta, e não em cada opção. O erro do grupo vai embaixo das opções.
- **Legenda de seção:** substantivo curto, sem número de etapa e sem dois-pontos.

## Agrupamento e largura

- **Ordem:** a do preenchimento natural. Os campos mais importantes e simples primeiro. Não peça dado que não é necessário.
- **Formulário longo:** divida em seções com título, cada uma num grupo com título (`fieldset` com `legend`).
- **Campos em sequência:** numa sequência de campos, com o espaço padrão entre eles. Não ajuste esse espaço campo a campo.
- **Largura:** no formulário, todo campo ocupa a coluna do grid. Valor curto e de formato fixo (CEP, data, código) fica numa coluna menor do grid, nunca com largura solta. No celular, largura toda.
- **Colunas:** uma coluna por padrão. Duas colunas só para campos curtos que andam juntos (Cidade e Estado, Início e Fim), e nunca com a ordem de leitura saltando de coluna.
- **Divisória:** só entre caminhos alternativos ("Entrar com e-mail" ou "ou entrar com SSO"). Entre seções, use o grupo com título, e não uma linha.

## Validação

Regra da UX (decisão 14, 2026-11-26), para todo campo:
- **O erro aparece quando a pessoa sai do campo**, nunca enquanto ela digita.
- **O erro some assim que o valor fica válido**, sem esperar a pessoa sair do campo.
- **Em tempo real, só a máscara** (CPF, telefone, valor em reais).
- **Ao enviar, valida tudo:** cada campo com erro mostra a mensagem, e um Alert no topo do formulário traz o resumo.
- Formato conhecido (e-mail, CPF): valida ao sair do campo. Regra de negócio: valida ao salvar.
- **Erro sempre perto do campo**, embaixo dele, no lugar da ajuda. Nunca só no topo. No Field em linha (Checkbox, Switch), o erro também vai embaixo, na linha de baixo, e não ao lado do rótulo. No grupo, embaixo das opções.

**Resumo de erros ao enviar:** o Alert diz quantos campos precisam de correção e lista cada um pelo rótulo; o foco vai para o Alert, e cada item leva ao campo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Rótulo em `--foreground`, 14px peso 500; ajuda em `--muted-foreground` | Sempre |
| Obrigatório | Asterisco vermelho depois do rótulo | Campo que precisa de valor para enviar |
| Erro | O campo com borda `destructive` sólida; a mensagem em `destructive-ink` embaixo, no lugar da ajuda (a ajuda sai da tela enquanto há erro) | Valor que não passou na validação |
| Desabilitado | O campo com as cores próprias de desabilitado; rótulo e ajuda também em `--disabled-text`, sem opacidade (decisão 18). Marcar o Field como desabilitado desabilita o controle | O campo não se aplica agora |
| Somente leitura | Rótulo normal. O campo de texto perde a caixa (sem borda, fundo, sombra, altura de campo nem padding): o valor é texto comum, 14px com 20px de linha, em `--foreground`, alinhado à esquerda do rótulo e 4px abaixo dele; a ajuda fica 8px abaixo do valor. Vazio: "Não informado" em `--muted-foreground`. O texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto (decidido em 20/12/2026). Checkbox, Radio, Switch, código de verificação e assinatura seguem a regra do próprio componente | O valor existe e é mostrado, mas a pessoa não pode mudar |

**Rótulo do campo desabilitado:** o rótulo e a ajuda passam a `--disabled-text`, como o campo, para o bloco todo mostrar que está fora de uso (decisão 18). O Field desabilitado desabilita o controle e pinta o rótulo e a ajuda; num grupo com título desabilitado (`fieldset` com `disabled`), a legenda, os rótulos e as ajudas também mudam.

**Desabilitado ou somente leitura?** Somente leitura mostra um dado que vale, e que a pessoa pode ler e copiar. Desabilitado é um campo que não se aplica agora. Se a pessoa vai se perguntar por que não pode editar, a ajuda do campo diz o motivo. Detalhe na ficha do Input.

**Ícones e complementos no somente leitura** (decidido em 20/12/2026). Vale para todo campo de texto. O teste: sem este elemento, a pessoa lê o valor do mesmo jeito? Se lê, ele sai; se não lê, ele fica, como texto.

| O quê | No somente leitura | Exemplo |
|---|---|---|
| O que só serve para digitar ou escolher: botões de mais e menos, seta da lista, calendário, relógio, mostrar senha, limpar, contador | Sai | "Quantidade de licenças: 25", sem os botões |
| Ícone que só ilustra o tipo do campo: envelope do e-mail, pessoa do responsável, lupa | Sai | "Responsável: Marina Alves", sem o ícone |
| Moeda, unidade e percentual (prefixo ou sufixo) | Fica, como texto colado ao valor, na cor do valor | R$ 12.450,00 · 2,4 kg · 30 dias · 15% |
| Ícone que diz algo que o texto não diz | Vira texto, no valor ou no rótulo | o cadeado de confidencial vira "Confidencial" ao lado do valor |

## Comportamento

- **Clicar no rótulo** leva o cursor ao campo. No Checkbox e no Switch em linha, clicar no rótulo marca o controle. No campo somente leitura, clicar no rótulo põe o foco no valor (corrigido em 20/12/2026).
- **Teclado:** o Field não entra na ordem do Tab; só o campo de dentro entra.
- O erro aparece e some conforme "Validação". A mensagem não pisca nem troca de lugar quando o valor muda.
- O controle do Field aceita um campo só. Um grupo de Radio ou de Checkbox vai num grupo com título (`fieldset`), e não no controle do Field.

## Responsivo

- No celular, o campo ocupa a largura toda e as colunas do grid viram uma.
- Campo empilhado continua empilhado. Checkbox e Switch em linha continuam em linha.
- Área de toque de no mínimo 44px no celular. No Checkbox e no Switch, o rótulo conta como área de toque.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre. O Field faz isso sozinho: liga rótulo, ajuda e erro ao campo (`for`/`id` e `aria-describedby`) e marca obrigatório e erro para o leitor de tela (`aria-required` e `aria-invalid`).
- **Campo sem rótulo visível** (busca numa barra de ferramentas): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela** (`aria-hidden`); quem informa o obrigatório é o `aria-required`.
- **O erro é anunciado assim que aparece** (`role="alert"`). Erro nunca só por cor: sempre há o texto.
- **Enquanto há erro, a ajuda sai da tela e da descrição do campo**; o `aria-describedby` aponta só para o erro.
- **Grupo de opções em `fieldset` com `legend`**, para o leitor de tela ler a pergunta antes de cada opção. O erro do grupo fica ligado ao `fieldset` por `aria-describedby`.
- **Grupo obrigatório:** o asterisco da legenda é escondido do leitor de tela. No Radio, o obrigatório vai também no grupo de rádio, que é quem leva o `aria-required` (o `fieldset` é um `group`, e o ARIA não prevê obrigatório nele).
- Uma pergunta, uma legenda: não repita a pergunta no rótulo de cada opção.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Rótulo "E-mail" acima, exemplo no placeholder | Placeholder "Digite seu e-mail" e nenhum rótulo |
| Rótulo acima do campo também em tela de configurações | Rótulo à esquerda de um campo de texto |
| Asterisco nos obrigatórios, nada nos opcionais | "(opcional)" ou asterisco só em alguns formulários |
| Erro embaixo do campo, no lugar da ajuda | Ajuda e erro empilhados, ou erro só no topo |
| Erro ao sair do campo, que some quando o valor fica válido | Erro vermelho na primeira letra digitada |
| Grupo de Radio num `fieldset` com legenda "Prioridade" | Radios soltos com um texto em negrito por cima |
| Seções com grupo com título e legenda em formulário longo | Vinte campos seguidos sem seção |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/field.tsx` (montagem e agrupamento) e `registry/cit/ui/label.tsx` (o rótulo).

| Parte | Componente ou prop |
|---|---|
| Campo completo | `Field`, com as props `required`, `error`, `disabled` e `orientation` (`"vertical"` ou `"horizontal"`) |
| Rótulo | `FieldLabel` (usa o `Label`), com `htmlFor` igual ao `id` do campo e id próprio `<id>-label`, para o controle que o `<label for>` não nomeia (Slider, Signature pad) se ligar por `aria-labelledby`. No clique, foca o elemento do `id` quando ele não é rotulável pelo HTML (o valor somente leitura, um `div` com `role="textbox"`), é focável e não está desabilitado |
| Controle | `FieldControl` com o campo dentro. Aceita um filho só |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` (vira `FieldError`) |
| Sequência de campos | `FieldGroup` |
| Grupo com título | `FieldSet` com `FieldLegend`. O `FieldSet` recebe `required` e `error`; a `FieldLegend` recebe `variant="legend"` (padrão) ou `variant="label"` |
| Título e texto ao lado do controle | `FieldContent` com `FieldTitle` e `FieldDescription` |
| Divisória | `FieldSeparator` |

O que o React já faz sozinho:
- O `Field` gera os ids. O `FieldControl` clona o filho e injeta `id`, `aria-invalid`, `aria-describedby`, `aria-required` e `disabled`; as props explícitas no filho ganham.
- Com `error`, o `FieldDescription` não renderiza e sai do `aria-describedby`; o `FieldError` renderiza com `role="alert"`.
- `<Field disabled>` passa o `disabled` ao controle do `FieldControl` e pinta o `FieldLabel` e o `FieldDescription`; num `<fieldset disabled>` (`FieldSet`), a legenda, os rótulos e as ajudas também mudam.
- Controle que descobre o próprio erro (o Tag input, com o valor recusado) o mostra pelo `Field` com `useFieldControlError(mensagem)`: o `Field` desenha o `FieldError`, tira a ajuda e marca o controle, como no `error`. O `error` do consumidor vence.
- No `Field` em linha com erro, a mensagem desce para a linha de baixo (`basis-full`).
- No `Field` em linha, o controle solto (sem `FieldControl`, com o `id` próprio) também recebe o id da ajuda ou do erro no `aria-describedby`, sem perder o que já tinha (corrigido em 21/12/2026). O `useFieldControlHint` devolve ainda o id do erro mostrado, para o controle que liga a própria descrição (o Tag Input).
- Controle com dica própria (o Tag input) a passa ao `Field` com `useFieldControlHint(dica)`: sem `FieldDescription`, o `Field` a mostra como ajuda, em 14px, ligada ao campo; com `FieldDescription`, ela não aparece (decidido em 21/12/2026).
- Controle com contador (Textarea, Tag input) marca o contador com `data-field-aside`: o `Field` empilhado põe ajuda ou erro à esquerda e o contador à direita, na mesma linha (decidido em 21/12/2026).
- Grupo obrigatório de Radio: passe também `required` ao `RadioGroup`, que leva o `aria-required`.
- O `Label` pinta o rótulo de `--disabled-text` ao lado de um controle desabilitado (`peer-disabled`, `peer-data-disabled`) e dentro de `fieldset:disabled`.

```tsx
<Field error={erro} required>
  <FieldLabel>E-mail</FieldLabel>
  <FieldControl><Input type="email" /></FieldControl>
  <FieldDescription>Usamos só para contato.</FieldDescription>
</Field>

<FieldSet required error={erroPrioridade}>
  <FieldLegend variant="label">Prioridade</FieldLegend>
  <RadioGroup required>...</RadioGroup>
</FieldSet>
```

## O que muda no código

Nada pendente.
