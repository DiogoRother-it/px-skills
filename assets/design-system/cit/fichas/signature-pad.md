# Signature pad

**Para que serve:** capturar uma assinatura feita à mão, com o mouse, a caneta ou o dedo, e guardar como imagem.
**Status:** `beta` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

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
4. **Limpar**: Button `outline`, tamanho `sm`, embaixo à direita. Obrigatório enquanto o campo é editável.
5. **Ajuda**: opcional, no Field. Para dizer o que a assinatura confirma.
6. **Erro**: só com erro. Hoje o componente não recebe (ver "O que muda no código").

### Medidas

Medidas do código. As geradas pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda estão **a gerar**.

| Parte | Medida | Origem |
|---|---|---|
| Quadro | 160px de altura, largura toda | altura padrão do componente, `w-full` |
| Borda do quadro | 1px | `border` |
| Raio do quadro | 8px | `rounded-md` (`--radius`) |
| Traço | 2px, pontas redondas | espessura fixa do desenho |
| Resolução do desenho | a densidade da tela (pixels por ponto do aparelho) | |
| Entre o quadro e o Limpar | 8px | `gap-2` |
| Limpar | 32px de altura | Button `sm` |

### Cores

| Parte | Cor |
|---|---|
| Borda do quadro | `--border` |
| Fundo do quadro | transparente |
| Traço | preto (`#000000`), em qualquer tema |
| Instrução | `--muted-foreground` |
| Limpar | as do Button `outline` |

### Tipografia

- Instrução: `text-body` (14px).
- Limpar: a do Button.

## Conteúdo

- **Rótulo** diz quem assina, como substantivo: "Assinatura do solicitante". Sem dois-pontos.
- **Instrução no quadro:** "Assine no quadro" (padrão). Troque só para o idioma.
- **Ajuda** diz o que a assinatura confirma, quando não é óbvio: "Confirma o recebimento do notebook do chamado 4521." Uma frase.
- **Botão:** "Limpar". Verbo no infinitivo, sem ícone.
- **Nome acessível do quadro:** "Quadro de assinatura" (padrão), trocável para o idioma.
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo. Se a assinatura é obrigatória é regra do produto.
- **Erro específico:** "Assine no quadro para confirmar o recebimento.", e não "Campo obrigatório".
- **O traço é sempre preto**, mesmo no tema escuro, porque a imagem sai do produto e é vista em fundo branco. Não há escolha de cor nem de espessura.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Borda `--border`, fundo transparente, instrução no meio, Limpar desabilitado | Antes do primeiro traço |
| Assinando | Cursor em cruz, traço preto de 2px | Mouse, caneta ou dedo no quadro |
| Assinado | O traço fica; Limpar habilitado | Depois do primeiro traço |
| Foco | Hoje não existe: o quadro não recebe foco | Ver "Acessibilidade" |
| Erro | Hoje não existe no componente | Assinatura obrigatória e quadro vazio ao enviar |
| Desabilitado | Quadro sem traço, com as cores de desabilitado dos campos (decisão 18) | Campo que não se aplica agora |
| Somente leitura | Mostra o traço legível, esconde a instrução e o Limpar, cursor comum | Assinatura já gravada |

**Desabilitado e somente leitura são estados separados** (decidido em 17/12/2026). Assinatura já gravada é somente leitura: o traço precisa continuar legível. Um quadro que não se aplica agora, sem traço, é desabilitado e, como campo, usa as cores de desabilitado (decisão 18).

## Comportamento

- **Assinar:** pressionar e arrastar no quadro. O traço continua se a mão sair do quadro no meio.
- **O valor é uma imagem PNG**, com fundo transparente (texto `data:image/png;base64,…`). A tela recebe a imagem quando cada traço termina, e não a cada ponto. Limpar entrega valor vazio.
- **Limpar** apaga o quadro todo, na hora, sem confirmação e sem desfazer. Desfazer só o último traço não existe.
- **Mudar o tamanho da janela** redesenha a assinatura no novo tamanho.
- **Teclado:** o quadro em si não se usa pelo teclado; Tab passa direto por ele e chega ao Limpar. A alternativa para quem não usa ponteiro é um campo "Digite seu nome completo", e o nome digitado vale como assinatura (decidido em 17/12/2026).
- **Tema escuro:** quem exibe a assinatura gravada no escuro inverte a cor na exibição (filtro de inversão), e não na gravação.

## Responsivo

- No celular, o quadro ocupa a largura toda. Tocar e arrastar no quadro assina e não rola a página.
- O Limpar tem 32px de altura, abaixo dos 44px de toque no celular.
- A tela não pede para girar o celular: o quadro usa a largura toda (decidido em 17/12/2026).

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field. O quadro tem nome acessível próprio ("Quadro de assinatura", em `aria-label`).
- **O quadro é anunciado como imagem** (`role="img"`). Quem usa leitor de tela não sabe se já há assinatura nem consegue assinar. Ver "O que muda no código".
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`, que hoje o componente não recebe.
- O Limpar tem nome em texto, sem depender de ícone.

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
| Quadro | `<canvas>` com `role="img"` e `aria-label={labels.canvasLabel}` |
| Instrução | `labels.placeholder` |
| Limpar | `Button` `variant="outline"` `size="sm"`, texto `labels.clear` |
| Ajuda | `FieldDescription` |

**Props:** `value` e `onChange(base64)` (o PNG em `data:image/png;base64,…`; `onChange` dispara no fim do traço, e com `""` ao limpar), `disabled` (hoje também somente leitura), `height` (padrão 160), `labels` (`placeholder`, `clear`, `canvasLabel`; padrão em `DEFAULT_SIGNATURE_PAD_LABELS`), `className`, `id`.

- O traço usa `lineWidth = 2`, `strokeStyle = "#000000"` e pontas redondas; o bitmap é criado na escala de `devicePixelRatio`.
- No tema escuro, a tela exibe a assinatura gravada com a classe `invert`.

```tsx
<Field label="Assinatura do solicitante" description="Confirma o recebimento do notebook do chamado 4521." required>
  <FieldControl>
    <SignaturePad value={assinatura} onChange={setAssinatura} />
  </FieldControl>
</Field>
```

## O que muda no código

- **Assinatura invisível no tema escuro:** o traço é preto e o fundo do quadro é transparente. No escuro, a pessoa assina preto sobre fundo escuro e não vê o que faz. O quadro precisa de fundo claro na tela, sem mudar a imagem gravada.
- **Borda e fundo de campo:** usa `border` sem cor, que cai em `--border`. Os campos usam `--input` (`#71717a`, 3:1 pela decisão 17) e fundo `--background`. Passar ao padrão de campo.
- **Clique sem arrastar vira assinatura vazia:** apertar e soltar sem mover manda uma imagem PNG em branco para a tela. O valor deixa de ser vazio, e o obrigatório passa sem assinatura. E não desenha um ponto.
- **Valor que chega depois:** o estado "vazio" só é lido na montagem. Se o valor chega depois (assinatura carregada do servidor), a instrução fica por cima do traço e o Limpar fica desabilitado. O contrário também: limpar o valor por fora não volta a instrução.
- **Assinatura distorcida ao mudar o tamanho:** o redesenho estica a imagem para a nova largura e altura, sem manter a proporção.
- **Sem integração com o Field:** o componente só recebe `id`. Ignora `aria-invalid`, `aria-describedby` e `aria-required` que o `FieldControl` injeta: não mostra erro na borda nem liga a ajuda e o erro. E o `id` vai para o `<canvas>`, que tem `role="img"`: o rótulo aponta para uma imagem.
- **Sem foco e sem teclado:** o quadro não recebe foco nem anuncia se está assinado. Mínimo: dizer no nome acessível se há assinatura ("Quadro de assinatura, assinado").
- **Desabilitado e somente leitura juntos:** `disabled` documentado como "somente leitura". Falta separar os dois estados: somente leitura mostra o traço sem instrução nem Limpar; desabilitado usa as cores de desabilitado dos campos.
- **Alternativa por teclado:** falta implementar o campo "Digite seu nome completo", em que o nome digitado vale como assinatura.
- **Limpar:** variante `outline`, que passa a `secondary` (decisão 1). Tamanho `sm` sem área de toque de 44px no celular.
- **Exemplo na vitrine:** a vitrine do @cit não tem exemplo do Signature pad. O script de medidas precisa de um.

Diferenças entre a documentação e o código:
- A documentação de componentes não tem entrada do Signature pad; só o `component-status.md` o lista, como `beta`. Esta ficha passa a ser a regra.
