# Field e Label

**Para que serve:** montar um campo de formulário completo (rótulo, campo, ajuda e erro) e ligar a acessibilidade entre as partes. É a casa das regras gerais de campo, que valem para Input, Textarea, Select, Combobox, Multi-select, Date Picker e os demais.
**Status:** `stable` (Field e Label, versão 0.0.0) · **Código:** `registry/cit/ui/field.tsx` (montagem e agrupamento) e `registry/cit/ui/label.tsx` (o rótulo)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Todo campo de formulário: Input, Textarea, Select, Combobox, Date Picker | O campo fica numa barra de ferramentas, sem rótulo visível (busca, filtro rápido) → o campo sozinho com `aria-label` |
| Um grupo de opções que responde a uma pergunta (Radio, vários Checkbox) → `FieldSet` com `FieldLegend` | O dado só é exibido e nunca editado → texto comum, em pares de rótulo e valor |
| Uma seção de formulário com título (Endereço, Dados do contrato) → `FieldSet` com `FieldLegend` | O título é de uma seção da página, e não de um grupo de campos → título comum da página |
| Checkbox ou Switch com o rótulo ao lado → `Field` em linha | É ligar algo com efeito imediato, fora de formulário → **Switch** sozinho com rótulo (Guia 2) |

**Parecidos:** Guias 1 (escolher valores), 2 (ligar e escolher) e 6 (texto longo). As fichas de cada campo apontam para esta nas regras de rótulo, ajuda, erro, obrigatório e validação.

## Partes

Todo campo de formulário vai dentro de um **Field**. Ele gera os ids e liga rótulo, ajuda e erro ao campo sozinho.

| Parte | Nome no código | Obrigatória | O que é |
|---|---|---|---|
| Campo completo | `Field` | Sim | Envolve as partes. Recebe `required`, `error` e `orientation` |
| Rótulo | `FieldLabel` (usa o `Label`) | Sim, sempre visível | O nome do campo. Com `required`, ganha o asterisco |
| Controle | `FieldControl` com o campo dentro | Sim | Liga o campo ao rótulo, à ajuda e ao erro. Aceita um campo só |
| Ajuda | `FieldDescription` | Não | Uma frase embaixo do campo |
| Erro | prop `error` do `Field` (vira `FieldError`) | Só com erro | Embaixo do campo, no lugar da ajuda |
| Sequência de campos | `FieldGroup` | Não | Empilha vários `Field` com espaço padrão |
| Grupo com título | `FieldSet` com `FieldLegend` | Não | Seção de formulário ou grupo de opções |
| Título e texto ao lado do controle | `FieldContent` com `FieldTitle` e `FieldDescription` | Não | Checkbox ou Switch com rótulo e explicação em duas linhas |
| Divisória | `FieldSeparator` | Não | Linha entre blocos do mesmo formulário, com texto opcional no meio ("ou") |

O **Label** é o rótulo puro. Dentro de formulário, use sempre o `FieldLabel`, que já sabe o id do campo e o obrigatório. `Label` solto só para um controle que não cabe no `Field`.

## Variantes

| Forma | Nome no código | Quando usar |
|---|---|---|
| Empilhado | `orientation="vertical"` (padrão) | Todo campo de texto, lista, data ou upload. Rótulo acima, campo, ajuda ou erro embaixo |
| Em linha | `orientation="horizontal"` | Só Checkbox, Switch e item de Radio, com o rótulo à direita do controle |
| Legenda de seção | `FieldLegend` padrão (`variant="legend"`), 16px | Título de uma seção de formulário (Endereço, Dados do contrato) |
| Legenda de pergunta | `FieldLegend variant="label"`, 14px | A pergunta de um grupo de Radio ou Checkbox ("Prioridade", "Canais de aviso"). Fica com cara de rótulo de campo |

**Empilhado ou em linha?** Campo que recebe valor é sempre empilhado: o rótulo fica acima do campo, nunca à esquerda, nem em tela de configurações. Em linha é só para o controle pequeno que se marca, em que o rótulo ao lado é o próprio alvo do clique.

## Tamanhos

O Field não tem tamanho. A altura vem do campo de dentro (40px no Input e no Select). A legenda tem os dois tamanhos acima.

## Conteúdo

- **Rótulo sempre visível**, acima do campo. Curto, um substantivo: "E-mail", "Grupo solucionador". Sem dois-pontos no fim. Primeira letra maiúscula, o resto minúsculo.
- **Rótulo numa linha só.** Se não cabe, a explicação vai na ajuda, e não no rótulo.
- **Placeholder não substitui o rótulo.** Serve para um exemplo de formato ("nome@empresa.com.br") ou fica vazio.
- **Ajuda** só quando o formato não é óbvio ou a pessoa precisa saber para que serve o dado. Uma frase. Limite de caracteres também vai na ajuda ("Até 500 caracteres") quando a pessoa precisa saber antes de digitar.
- **Erro específico**, que diz o que corrigir: "CPF inválido. Confira os 11 números.", e não "Campo inválido". Campo obrigatório vazio: "Informe o e-mail", "Escolha a prioridade", com o verbo da ação.
- **Obrigatório:** asterisco vermelho depois do rótulo (`required` no `Field`), em todo campo obrigatório, em qualquer formulário (decisão da UX, 2026-11-26). Os opcionais não ganham marca, nem "(opcional)".
- **Grupo obrigatório** (Radio, Checkbox): o asterisco vai na legenda da pergunta. O código ainda não faz isso (ver "O que muda no código").
- **Legenda de seção:** substantivo curto, sem número de etapa e sem dois-pontos.

## Agrupamento e largura

- **Ordem:** a do preenchimento natural. Os campos mais importantes e simples primeiro. Não peça dado que não é necessário.
- **Formulário longo:** divida em seções com título, cada uma num `FieldSet` com `FieldLegend`.
- **Campos em sequência:** num `FieldGroup`, com o espaço padrão entre eles. Não ajuste esse espaço campo a campo.
- **Largura:** no formulário, todo campo ocupa a coluna do grid. Valor curto e de formato fixo (CEP, data, código) fica numa coluna menor do grid, nunca com largura solta. No celular, largura toda.
- **Colunas:** uma coluna por padrão. Duas colunas só para campos curtos que andam juntos (Cidade e Estado, Início e Fim), e nunca com a ordem de leitura saltando de coluna.
- **Divisória:** `FieldSeparator` só entre caminhos alternativos ("Entrar com e-mail" ou "ou entrar com SSO"). Entre seções, use o `FieldSet`, e não uma linha.

## Validação

Regra da UX (decisão 14, 2026-11-26), para todo campo:
- **O erro aparece quando a pessoa sai do campo**, nunca enquanto ela digita.
- **O erro some assim que o valor fica válido**, sem esperar a pessoa sair do campo.
- **Em tempo real, só a máscara** (CPF, telefone, valor em reais).
- **Ao enviar, valida tudo:** cada campo com erro mostra a mensagem, e um Alert no topo do formulário traz o resumo.
- Formato conhecido (e-mail, CPF): valida ao sair do campo. Regra de negócio: valida ao salvar.
- **Erro sempre perto do campo**, embaixo dele, no lugar da ajuda. Nunca só no topo.

**Resumo de erros ao enviar:** o Alert diz quantos campos precisam de correção e lista cada um pelo rótulo; o foco vai para o Alert, e cada item leva ao campo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Rótulo em `--foreground`, 14px peso 500; ajuda em `--muted-foreground` | Sempre |
| Obrigatório | Asterisco vermelho depois do rótulo | Campo que precisa de valor para enviar |
| Erro | O campo com borda e anel `destructive`; a mensagem embaixo, no lugar da ajuda | Valor que não passou na validação |
| Desabilitado | O campo com as cores próprias de desabilitado (decisão 4). Rótulo e ajuda também em `--disabled-text` (decisão da UX, 2026-11-26) | O campo não se aplica agora |
| Somente leitura | Rótulo normal; o campo segue a regra do componente (fundo `--muted`, texto legível e copiável) | O valor existe e é mostrado, mas a pessoa não pode mudar |

**Rótulo do campo desabilitado:** o rótulo e a ajuda passam a `--disabled-text`, como o campo, para o bloco todo mostrar que está fora de uso (decisão da UX, 2026-11-26). Hoje, dentro do Field, o rótulo fica com a cor normal (ver "O que muda no código").

**Desabilitado ou somente leitura?** Somente leitura mostra um dado que vale, e que a pessoa pode ler e copiar. Desabilitado é um campo que não se aplica agora. Se a pessoa vai se perguntar por que não pode editar, a ajuda do campo diz o motivo. Detalhe na ficha do Input.

## Comportamento

- **Clicar no rótulo** leva o cursor ao campo. No Checkbox e no Switch em linha, clicar no rótulo marca o controle.
- **Teclado:** o Field não entra na ordem do Tab; só o campo de dentro entra.
- O erro aparece e some conforme "Validação". A mensagem não pisca nem troca de lugar quando o valor muda.
- `FieldControl` aceita um campo só. Um grupo de Radio ou de Checkbox vai num `FieldSet`, e não num `FieldControl`.

## Responsivo

- No celular, o campo ocupa a largura toda e as colunas do grid viram uma.
- Campo empilhado continua empilhado. Checkbox e Switch em linha continuam em linha.
- Área de toque de no mínimo 44px no celular. No Checkbox e no Switch, o rótulo conta como área de toque.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre. O `Field` faz isso sozinho: liga rótulo, ajuda e erro ao campo e marca obrigatório e erro para o leitor de tela.
- **Campo sem rótulo visível** (busca numa barra de ferramentas): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- **O erro é anunciado assim que aparece.** Erro nunca só por cor: sempre há o texto.
- **Grupo de opções em `FieldSet` com `FieldLegend`**, para o leitor de tela ler a pergunta antes de cada opção.
- Uma pergunta, uma legenda: não repita a pergunta no rótulo de cada opção.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Rótulo "E-mail" acima, exemplo no placeholder | Placeholder "Digite seu e-mail" e nenhum rótulo |
| Rótulo acima do campo também em tela de configurações | Rótulo à esquerda de um campo de texto |
| Asterisco nos obrigatórios, nada nos opcionais | "(opcional)" ou asterisco só em alguns formulários |
| Erro embaixo do campo, no lugar da ajuda | Ajuda e erro empilhados, ou erro só no topo |
| Erro ao sair do campo, que some quando o valor fica válido | Erro vermelho na primeira letra digitada |
| Grupo de Radio num `FieldSet` com legenda "Prioridade" | Radios soltos com um texto em negrito por cima |
| Seções com `FieldSet` e legenda em formulário longo | Vinte campos seguidos sem seção |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: rótulo de 14px peso 500, entrelinha 1; asterisco a 8px do texto do rótulo. Ajuda e erro de 14px (erro em peso 500). Espaço de 8px entre rótulo, campo e ajuda; 16px entre campos do `FieldGroup` e dentro do `FieldSet`. Legenda de 16px peso 500 (14px na variante `label`), com 4px abaixo. `FieldContent` com 4px entre título e texto; `FieldTitle` de 14px peso 500. `FieldSeparator` de 1px em `--border`, texto de 12px em `--muted-foreground`.

## O que muda no código

Diferenças entre esta ficha e o código atual:
- **Texto de erro em `-ink` (decisão 6):** o `FieldError` usa `text-destructive`. Passa a `text-destructive-ink`.
- **Erro no lugar da ajuda:** hoje o `Field` mostra a ajuda e o erro juntos. Com erro, a ajuda sai da tela (o `aria-describedby` pode continuar apontando para as duas).
- **Em linha com erro:** com `orientation="horizontal"`, o `FieldError` entra na mesma linha do controle. Deve ir embaixo.
- **Desabilitado:** o `Field` não tem `disabled`. O `Label` tem a regra de 50% de opacidade, mas ela depende de um `group` com `data-disabled` ou de um `peer` antes do rótulo, e o `Field` não oferece nenhum dos dois. Hoje o rótulo de campo desabilitado fica com a cor normal. Esperar a decisão da UX e dar ao `Field` um `disabled` que pinte rótulo e ajuda conforme ela.
- **Grupo obrigatório e com erro:** o `FieldLegend` não mostra asterisco, e o `FieldSet` não recebe `required` nem `error`. Faltam o asterisco na legenda, o erro do grupo embaixo das opções e a ligação dele ao grupo.
- **Asterisco a 8px do rótulo** (o `gap-2` do `Label`). Propor 4px.
- **Rótulo em duas linhas:** o `Label` usa entrelinha 1, e as linhas ficam coladas. Se o rótulo puder quebrar, usar entrelinha normal.
- O `disabled-*` e o `destructive-ink` só existem na marca `centralit`.

Diferenças entre a documentação e o código:
- `field` e `label` não têm entrada na documentação. Esta ficha passa a ser a regra.
- A anatomia dos campos na documentação traz "Label (opcional)". A regra é rótulo sempre visível; sem rótulo visível, só fora de formulário e com `aria-label`.
- O `ds-patterns.md` ainda diz "validação em tempo real para formatos conhecidos", "indicar campos opcionais quando a maioria é obrigatória" e "asterisco ou label explícito". A decisão 14 troca as três: erro ao sair do campo, nenhuma marca nos opcionais e sempre asterisco.
- O `ds-patterns.md` cita formulário em Drawer. O Drawer saiu: edição contextual usa o Sheet pela direita.

Das decisões da UX de 2026-11-26:
- Rótulo e ajuda do campo desabilitado em `--disabled-text`: o `Field` precisa propagar o desabilitado para o `FieldLabel` e o `FieldDescription`.
