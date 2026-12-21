# Signature pad

**Para que serve:** capturar uma assinatura feita à mão, com o mouse, a caneta ou o dedo, e guardar como imagem.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

O componente é só o campo. Quem assina, quando, e se a assinatura é obrigatória são regras do produto, e moram na tela que usa.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa precisa deixar a assinatura dela, à mão, num registro: o solicitante assina o recebimento de um equipamento no atendimento presencial | Basta a pessoa concordar com um termo → **Checkbox** ("Li e aceito") |
| A assinatura vai sair do produto como imagem (relatório de atendimento, PDF) | A aprovação é uma ação no sistema (aprovar a mudança, aprovar a requisição) → **Button**, com o registro de quem aprovou |
| | É preciso assinatura com validade jurídica (certificado digital) → o Signature pad não serve. Fica fora do DS: é fluxo de certificado digital do produto (decidido em 17/12/2026) |
| | A pessoa precisa enviar um documento já assinado → **Upload** |
| | A pessoa só digita o nome → **Input** |

**Parecidos:** nenhum no DS. O Signature pad não tem guia de escolha.

## Tamanhos

Um só: altura de 160px, que serve a uma assinatura em linha. A largura é a da coluna. Não há outras alturas oficiais (decidido em 17/12/2026).

## Especificação

### Anatomia

1. **Rótulo**: fora do componente, no Field. Obrigatório, sempre visível.
2. **Quadro**: a área de desenho (`<canvas>`), com borda.
3. **Instrução**: no meio do quadro vazio. Obrigatória; some no primeiro traço.
4. **Limpar**: Button `secondary`, tamanho `sm`, embaixo à direita. Obrigatório enquanto o campo é editável.
5. **Digitar o nome**: Button `secondary`, tamanho `sm`, à esquerda do Limpar. Troca o quadro pelo campo de nome completo; no campo de nome, o mesmo botão diz "Desenhar a assinatura" e volta ao quadro (decidido em 18/12/2026).
6. **Campo de nome completo**: um Input no lugar do quadro, só depois de "Digitar o nome". O nome digitado é a assinatura (decidido em 18/12/2026). O produto pode desligar o nome digitado onde a assinatura precisa ser desenhada; aí o botão "Digitar o nome" não aparece (decidido em 20/12/2026).
7. **Ajuda**: opcional, no Field. Para dizer o que a assinatura confirma.
8. **Erro**: só com erro, no Field. O quadro (ou o campo de nome) fica com a borda de erro.

### Medidas

Medidas do código; bastam para a ficha, sem a tabela gerada pela `px-handoff` (decidido em 21/12/2026).

| Parte | Medida | Origem |
|---|---|---|
| Quadro | 160px de altura, largura toda | altura padrão do componente, `w-full` |
| Borda do quadro | 1px | `border` |
| Raio do quadro | 8px | `rounded-md` (`--radius`) |
| Traço | 2px, pontas redondas | espessura fixa do desenho |
| Resolução do desenho | a densidade da tela (pixels por ponto do aparelho) | |
| Entre o quadro e o Limpar | 8px | `gap-2` |
| Limpar e Digitar o nome | 32px de altura, 8px entre os dois | Button `sm`, `gap-2` |
| Campo de nome completo | 40px de altura, largura toda | o do Input |

### Cores

| Parte | Cor |
|---|---|
| Borda do quadro | `--input`, como os campos; com erro, `--destructive`; desabilitado, `--disabled-border` |
| Fundo do quadro | `--background` (no escuro, `--input` a 30%), como os campos; somente leitura, `--muted`; desabilitado, `--disabled-bg` |
| Traço | preto (`#000000`) na imagem, em qualquer tema; no tema escuro, a tela exibe o quadro invertido, e o traço aparece claro sobre o fundo escuro do campo, enquanto a imagem gravada continua preta (decidido em 18/12/2026) |
| Instrução | `--muted-foreground` |
| Limpar e Digitar o nome | as do Button `secondary` |
| Campo de nome completo | as do Input |

### Tipografia

- Instrução: `text-body` (14px).
- Limpar: a do Button.

## Conteúdo

- **Rótulo** diz quem assina, como substantivo: "Assinatura do solicitante". Sem dois-pontos.
- **Instrução no quadro:** "Assine no quadro" (padrão). Troque só para o idioma.
- **Ajuda** diz o que a assinatura confirma, quando não é óbvio: "Confirma o recebimento do notebook do chamado 4521." Uma frase.
- **Botões:** "Limpar" e "Digitar o nome"; no campo de nome, "Desenhar a assinatura" no lugar de "Digitar o nome". Verbo no infinitivo, sem ícone. Trocáveis para o idioma.
- **Nome acessível do campo de nome:** "Nome completo" (padrão), trocável para o idioma.
- **Nome acessível do quadro:** "Quadro de assinatura" (padrão), trocável para o idioma.
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo. Se a assinatura é obrigatória é regra do produto.
- **Erro específico:** "Assine no quadro para confirmar o recebimento.", e não "Campo obrigatório".
- **O traço gravado é sempre preto**, mesmo no tema escuro, porque a imagem sai do produto e é vista em fundo branco. Na tela escura, o traço aparece claro (decidido em 18/12/2026). Não há escolha de cor nem de espessura.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Borda `--input`, fundo de campo, instrução no meio, Limpar desabilitado | Antes do primeiro traço |
| Assinando | Cursor em cruz, traço preto de 2px | Mouse, caneta ou dedo no quadro |
| Assinado | O traço fica; Limpar habilitado | Depois do primeiro traço |
| Foco | O quadro não recebe foco; o campo de nome recebe, como o Input | Ver "Acessibilidade" |
| Erro | Borda `--destructive`; a mensagem é a do Field | Assinatura obrigatória e quadro vazio ao enviar |
| Desabilitado | Quadro sem traço, com as cores de desabilitado dos campos (decisão 18) | Campo que não se aplica agora |
| Somente leitura | Mostra o traço legível, esconde a instrução e o Limpar, cursor comum | Assinatura já gravada |
| Nome digitado | Campo de nome completo no lugar do quadro; o botão vira "Desenhar a assinatura". Somente leitura e desabilitado seguem o Input | Depois de "Digitar o nome", ou quando o valor gravado é um nome |

**Desabilitado e somente leitura são estados separados** (decidido em 17/12/2026). Assinatura já gravada é somente leitura: o traço precisa continuar legível. Um quadro que não se aplica agora, sem traço, é desabilitado e, como campo, usa as cores de desabilitado (decisão 18).

## Comportamento

- **Assinar:** pressionar e arrastar no quadro. O traço continua se a mão sair do quadro no meio.
- **O valor é uma imagem PNG**, com fundo transparente (texto `data:image/png;base64,…`). A tela recebe a imagem quando cada traço termina, e não a cada ponto. Limpar entrega valor vazio.
- **No campo de nome, o valor é o nome digitado** (decidido em 18/12/2026), entregue a cada tecla, junto com o tipo do valor (desenho ou nome). Um valor gravado que não é imagem abre no campo de nome.
- **Limpar** apaga o quadro todo, na hora, sem confirmação e sem desfazer. Desfazer só o último traço não existe.
- **Depois de limpar o quadro, o foco fica no Limpar**, agora desabilitado, até a pessoa sair dele; aí ele volta a ficar fora do Tab, como todo botão desabilitado (corrigido em 21/12/2026: o foco caía na página).
- **Mudar o tamanho da janela** redesenha a assinatura no novo tamanho.
- **Teclado:** o quadro em si não se usa pelo teclado; Tab passa direto por ele e chega ao "Digitar o nome" e ao Limpar. "Digitar o nome" troca o quadro por um campo de nome completo, e o foco vai para ele; o nome digitado é a assinatura (decidido em 18/12/2026). "Desenhar a assinatura" volta ao quadro, e o foco fica no botão.
- **Trocar de modo limpa o valor:** assinatura desenhada e nome digitado não convivem. Quem troca de modo depois de assinar começa de novo no outro.
- **Limpar no campo de nome** apaga o nome e devolve o foco ao campo.
- **Só desenho:** onde a regra do produto exige assinatura desenhada, o produto desliga o "Digitar o nome". Por padrão ele aparece.
- **Tema escuro:** quem exibe a assinatura gravada no escuro inverte a cor na exibição (filtro de inversão), e não na gravação.

## Responsivo

- No celular, o quadro ocupa a largura toda. Tocar e arrastar no quadro assina e não rola a página.
- O Limpar tem 32px de altura e, abaixo de 768px, a área de toque de 44 × 44px do Button, sem mudar o desenho (decisão 18).
- A tela não pede para girar o celular: o quadro usa a largura toda (decidido em 17/12/2026).

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field. O quadro tem nome acessível próprio ("Quadro de assinatura", em `aria-label`).
- **O quadro é anunciado como imagem** (`role="img"`), e o nome diz se já há assinatura ("Quadro de assinatura, assinado"). Quem usa leitor de tela assina pelo "Digitar o nome" (decidido em 18/12/2026).
- **O campo de nome** tem nome acessível próprio ("Nome completo") e recebe a ajuda, o erro e o obrigatório do Field.
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`, que vai no campo de nome. O quadro não o leva: o ARIA não prevê obrigatório numa imagem nem num grupo.
- O Limpar e o "Digitar o nome" têm nome em texto, sem depender de ícone.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Assinatura do solicitante", com a ajuda dizendo o que ele confirma | Quadro sem rótulo, só com "Assine no quadro" |
| Checkbox "Li e aceito os termos" para um aceite | Signature pad para concordar com um termo |
| Button "Aprovar" na aprovação da mudança | Pedir assinatura à mão para aprovar no sistema |
| Assinatura gravada exibida como imagem, legível | Quadro editável para uma assinatura que já foi gravada |
| Traço preto na imagem gravada, invertido só na exibição no escuro | Gravar a assinatura em branco para o tema escuro |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/signature-pad.tsx`.

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel`, fora do componente |
| Campo | um grupo (`role="group"`) com o `id`, ligado ao rótulo do Field (`<id>-label`) por `aria-labelledby`; dentro, a caixa com borda e fundo de campo |
| Quadro | `<canvas>` transparente com `role="img"`, `aria-label` de `labels.canvasLabel` (vazio) ou `labels.canvasSignedLabel` (assinado), `aria-describedby` e `aria-invalid` do Field; no escuro, `dark:invert` |
| Instrução | `labels.placeholder` |
| Limpar | `Button` `variant="secondary"` `size="sm"`, texto `labels.clear` |
| Digitar o nome | `Button` `variant="secondary"` `size="sm"` antes do Limpar, texto `labels.typeName`; no campo de nome, `labels.drawSignature`. Some com `allowTypedName={false}` |
| Campo de nome completo | `Input` com `lettersOnly`, `autoComplete="name"`, `aria-label` de `labels.typedNameLabel`, e o `aria-describedby`, `aria-invalid` e `aria-required` do Field |
| Ajuda | `FieldDescription` |

**Props:** `value` e `onChange(value, { type })`, `disabled` (o campo não se aplica: cores de desabilitado, sem traço novo), `readOnly` (assinatura gravada: o traço, ou o nome, sem instrução nem botões), `height` (padrão 160), `allowTypedName` (padrão `true`), `labels` (`placeholder`, `clear`, `canvasLabel`, `canvasSignedLabel`, `typeName`, `drawSignature`, `typedNameLabel`; padrão em `DEFAULT_SIGNATURE_PAD_LABELS`), `className`, `id`, `aria-invalid`, `aria-required`, `aria-describedby`, `aria-labelledby`.

**O valor e o tipo (decidido em 18/12/2026, API aditiva):**
- `onChange(value, { type })`, com `type` em `SignaturePadValueType` (`"drawing"` ou `"typed"`). O segundo argumento é novo; quem lê só o primeiro continua funcionando.
- `type: "drawing"`: `value` é o PNG em `data:image/png;base64,…`, no fim de cada traço, e `""` ao limpar.
- `type: "typed"`: `value` é o nome digitado, a cada tecla, e `""` ao limpar.
- Trocar de modo, com valor preenchido, dispara `onChange("", { type })` do modo novo.
- No `value`, o que começa com `data:image/` abre no quadro; qualquer outro texto não vazio abre no campo de nome. Quem grava a assinatura guarda o tipo junto, ou o deduz pelo prefixo.

- O traço usa `lineWidth = 2`, `strokeStyle = "#000000"` e pontas redondas; o bitmap é criado na escala de `devicePixelRatio`.
- No tema escuro, a tela exibe a assinatura gravada com a classe `invert`; o próprio quadro também (`dark:invert`), e a imagem gravada continua preta.
- O clique sem arrastar desenha um ponto do diâmetro do traço.
- O estado "vazio" acompanha o `value`: o valor que chega depois esconde a instrução e habilita o Limpar; limpar o valor por fora volta a instrução. Um valor não vazio também decide o modo (quadro ou nome).
- Ao voltar do campo de nome, o `<canvas>` é montado de novo e o bitmap é recriado no tamanho da caixa.
- No `resize`, a imagem é redesenhada mantendo a proporção, a partir do canto.

```tsx
<Field required>
  <FieldLabel>Assinatura do solicitante</FieldLabel>
  <FieldControl>
    <SignaturePad
      value={assinatura.valor}
      onChange={(valor, { type }) => setAssinatura({ valor, tipo: type })}
    />
  </FieldControl>
  <FieldDescription>Confirma o recebimento do notebook do chamado 4521.</FieldDescription>
</Field>
```

## O que muda no código

Nada pendente.
