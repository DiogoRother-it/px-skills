# Rich text editor

**Para que serve:** receber um texto de várias linhas com formatação mínima (negrito, itálico, listas e link), para um texto que será lido depois.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha
**O `stable` cobre a barra curta:** a barra completa é uma variante futura, e as decisões abertas sobre ela (D1 a D3 e D6 do `editor-rico-comparacao.md`) não seguram o editor em `beta` (decidido em 21/12/2026).

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O texto será lido depois e fica mais claro com negrito, listas e links: descrição do chamado, comunicado aos agentes | O texto não precisa de formatação (observação, justificativa, comentário) → **Textarea** (Guia 6) |
| A pessoa escreve passos ou itens que pedem lista: "Passos para reproduzir" | O valor cabe numa linha (assunto do chamado) → **Input** |
| | É um documento completo, com títulos, tabelas e imagens (artigo de conhecimento) → **Rich Text Editor, barra completa** (Guia 6). Hoje não existe no código (ver "Variantes") |
| | O texto gravado só é exibido → a **leitura** do editor (ver "Variantes"), e não o editor desabilitado |
| | A pessoa digita vários valores separados (etiquetas) → **Tag input** (Guia 1) |

**Parecidos:** Guias 6 (texto longo) e 1 (escolher valores). Regras gerais de campo (rótulo, ajuda, erro, obrigatório, validação) na ficha do **Field**.

## Qual usar (Guia 6)

| Situação | Use |
|---|---|
| Texto de várias linhas sem formatação (observação, justificativa, comentário) | Textarea |
| Texto que será lido depois e fica mais claro com negrito, listas e links (descrição de chamado, comunicado) | **Rich Text Editor, barra curta** |
| Documento completo, com títulos, tabelas e imagens (artigo de conhecimento) | **Rich Text Editor, barra completa** |

**Não use editor rico para comentário curto, nem a barra completa onde a curta basta.** Se ninguém vai precisar de negrito, lista ou link para entender o texto depois, é Textarea.

**Resposta ao solicitante**, que vai por e-mail e é lida depois: Rich Text Editor, barra curta (decidido em 17/12/2026).

## Variantes

| Forma | Quando usar |
|---|---|
| Barra curta (a única que existe) | Negrito, itálico, lista com marcadores, lista numerada e link. O caso comum |
| Barra completa (variante futura, não existe no código) | Documento com títulos, tabelas e imagens (Guia 6). Existe no MR !20 e no ITSM, sem merge. O que entra em cada barra e a barra completa ficam para a comparação de editores (D1 a D3 do `editor-rico-comparacao.md`); até lá, só a barra curta (decidido em 17/12/2026). Não bloqueia o `stable` da barra curta (decidido em 21/12/2026) |
| Com contador (máximo e/ou mínimo) | Mesmas regras do Textarea. O contador conta o texto, não o HTML |
| Leitura | Exibir o texto gravado, em detalhe, lista ou card |
| Texto puro | Busca, contagem, prévia numa lista, sem carregar o editor |

**Leitura:** o texto gravado é exibido passando o HTML pelo mesmo esquema do editor. Só sobrevivem os cinco formatos, e link com endereço perigoso (`javascript:`) é descartado. Texto sem nenhuma marcação (dados antigos) aparece com as quebras de linha. A busca pode realçar os termos: a comparação ignora maiúsculas e acentos ("manutencao" acha "manutenção") e o realce não muda a formatação; um termo partido entre duas formatações não é realçado.

**Texto puro:** o HTML vira texto sem marcação, para busca, contagem e prévia, sem carregar o editor. Há também a conferência de "editor vazio".

## Tamanhos

Um só no código: área de texto com altura mínima de 200px, como o Textarea, crescendo com o texto até 320px; dali, o texto rola por dentro (decidido em 18/12/2026). A tela pode mudar a altura. **Sem altura compacta:** o editor não tem uma altura menor, como a do Textarea (decisão 15) (decidido em 17/12/2026).

## Especificação

### Anatomia

Todo editor de formulário vai dentro de um **Field**, que liga rótulo, ajuda e erro.

1. **Rótulo**: obrigatório, sempre visível.
2. **Caixa**: com a mesma borda do Textarea.
3. **Barra de formatação**: um Toggle Group no topo da caixa, com tooltip em cada botão. Obrigatória.
4. **Faixa do link**: um campo de endereço com Cancelar, Remover link e Aplicar (o principal por último, à direita), entre a barra e o texto. Só ao criar ou editar um link. Endereço recusado (`javascript:`) e link que não cabe no limite mostram o aviso na própria faixa.
5. **Área de texto**: obrigatória.
6. **Contador**: opcional, embaixo, à direita.
7. **Aviso de texto colado cortado**: só com limite máximo, depois de uma colagem que passou dele. Embaixo da caixa.
8. **Ajuda**: opcional, embaixo do campo.
9. **Erro**: só com erro, embaixo do campo, no lugar da ajuda.

### Medidas

Medidas do código; bastam para a ficha, sem a tabela gerada pela `px-handoff` (decidido em 21/12/2026).

| Parte | Medida | Origem |
|---|---|---|
| Caixa | borda de 1px, raio de 8px | `border`, `rounded-md` (`--radius`) |
| Barra | 8px nas laterais, 4px em cima e embaixo, 4px entre os botões, linha de 1px embaixo | `px-2`, `py-1`, `gap-1`, `border-b` |
| Botão da barra | 32 × 32px; 44 × 44px abaixo de 640px | `h-8 min-w-8`; `max-sm:h-11 max-sm:min-w-11` |
| Ícone do botão | 16px | `size-4` |
| Área de texto | altura mínima de 200px e máxima de 320px, rolando por dentro (decidido em 18/12/2026); 16px nas laterais, 8px em cima e embaixo | `min-h-50`, `max-h-80`, `px-4`, `py-2` |
| Listas | recuo de 24px | `ps-6` |
| Entre parágrafos | 8px | `mt-2` |
| Faixa do link | 8px de espaçamento e 8px entre as partes, linha de 1px embaixo | `px-2`, `py-2`, `gap-2`, `border-b` |
| Campo e botões da faixa | 32px; 44px abaixo de 640px | `h-8`; `max-sm:h-11` |
| Contador | 4px abaixo da caixa, à direita | `gap-1` |
| Aviso de texto colado cortado | 4px abaixo do contador (ou da caixa, sem contador) | `gap-1` |

### Cores

| Estado | Fundo | Borda | Texto |
|---|---|---|---|
| Padrão | `--background` (no tema escuro, `--input` a 30%), sombra `--shadow-flat` | `--input`; linha `--input` entre a barra e o texto | `--foreground`; placeholder `--muted-foreground` |
| Foco | `--background` | contorno de 2px `--ring` afastado 2px, na caixa toda; a borda não muda | `--foreground` |
| Botão de formato ativo | `--accent` | | `--accent-foreground` |
| Erro | `--background` | `--destructive` | `--foreground` |
| Desabilitado | `--disabled-bg`, sem sombra | `--disabled-border` | `--disabled-text`, também nos botões da barra |
| Link no texto | | | `--primary-ink`, sublinhado (decidido em 21/12/2026) |
| Realce da busca | `--warning` a 30% | | `--warning-ink` |
| Contador | | | `--muted-foreground`; no limite, a cor de erro |
| Aviso de texto colado cortado | | | `--destructive-ink` |

### Tipografia

- Texto e placeholder: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Contador e aviso de texto colado cortado: `text-body-sm` (12px).
- Botões da faixa do link: os do Button `sm`.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Descrição", "Comunicado".
- **Placeholder** com um exemplo do que escrever ("Descreva o problema, quando começou e o que já foi tentado"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber quem vai ler: "Visível para o solicitante e enviada por e-mail."
- **Limite:** se há máximo, diga o limite na ajuda ("Até 2.000 caracteres"), além do contador.
- **Aviso de texto colado cortado**, em pt-BR por padrão e trocável: "Texto colado cortado no limite de 2000 caracteres." (decidido em 18/12/2026), o mesmo do Textarea. Vale também para o texto solto ou ditado que passou do limite (decidido em 21/12/2026).
- **Aviso do link que não cabe**, em pt-BR por padrão e trocável: "O link não cabe no limite de 2000 caracteres." (decidido em 21/12/2026).
- **Formatos:** só os cinco da barra. Nada de título, cor, tabela ou alinhamento na barra curta: o texto sai do produto (e-mail, outra tela) e cada formato a mais precisa ser exibido no destino.
- **Textos da barra**, em pt-BR por padrão e trocáveis (ADR-0014): nome da barra "Formatação"; botões "Negrito", "Itálico", "Lista com marcadores", "Lista numerada" e "Link"; faixa do link "Endereço do link" (nome do campo), placeholder "https://", "Aplicar", "Remover link", "Cancelar" e os avisos do endereço recusado e do link que não cabe.
- **Obrigatório:** asterisco vermelho depois do rótulo, como em todo campo. O editor vazio devolve texto vazio, e o obrigatório se confere como no Textarea.
- **Largura:** ocupa a coluna do grid, a largura toda no formulário.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo `--background`, linha `--input` entre a barra e o texto | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), na caixa toda com o cursor no texto; cada botão da barra com o próprio contorno | Cursor no texto ou foco na barra |
| Formato ativo | Botão da barra com fundo `--accent` | O cursor está num trecho com aquele formato |
| Erro | Borda na cor `--destructive`, mensagem embaixo | `aria-invalid`, vindo do Field |
| Desabilitado | Caixa com `--disabled-bg`, `--disabled-border` e `--disabled-text`; botões da barra com o texto em `--disabled-text`. Sem opacidade, no claro e no escuro (decisão 18) | O campo não se aplica agora |
| Somente leitura | Não existe no editor. O texto gravado é exibido como leitura, fora do editor (decidido em 17/12/2026) | O texto existe e não pode mudar (descrição de chamado fechado) |
| Abaixo do mínimo | Contador mostra quantos faltam | O texto ainda não chegou ao mínimo |
| Limite do contador | Contador na cor de erro | O texto chegou ao máximo |
| Colagem cortada | Aviso em `--destructive-ink` embaixo da caixa, com ou sem contador; some na edição seguinte (decidido em 18/12/2026) | A pessoa colou, soltou ou ditou um texto que passava do máximo, e só o que cabia entrou (decidido em 21/12/2026) |
| Link que não cabe | Aviso em `--destructive-ink` na faixa do link; a faixa fica aberta e o foco continua no endereço (decidido em 21/12/2026) | Sem texto selecionado, o endereço entraria como texto e passaria do máximo |

## Validação

Mesma regra de todo campo (decisão 14, na ficha do Field):
- O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido.
- O mínimo é validado ao sair do campo. Enquanto a pessoa escreve, o contador só informa quantos faltam, sem cor de erro.
- Ao enviar, valida tudo e mostra o resumo de erros.

## Comportamento

- **Teclado:** Tab entra na barra (um ponto só) e depois no texto; dentro da barra, as setas andam entre os botões. **Enter quebra o parágrafo**, nunca envia o formulário.
- **Atalhos:** Ctrl+B negrito, Ctrl+I itálico, Ctrl+Shift+8 lista com marcadores, Ctrl+Shift+7 lista numerada, Ctrl+Z desfazer. O link não tem atalho.
- **Clicar num botão da barra não tira o cursor do texto.** O formato vale para o trecho selecionado ou para o que a pessoa digitar a seguir.
- **Link:** o botão abre a faixa do endereço com o foco no campo. Enter aplica, Esc fecha. Endereço sem protocolo ganha `https://`. Endereço digitado no texto vira link sozinho.
- **Valor:** a tela recebe HTML a cada mudança, ou texto vazio quando o editor fica vazio. O valor mudado por fora (um modelo aplicado) atualiza o texto sem pular o cursor.
- **Contador:** conta o texto enquanto a pessoa digita. O máximo trava, como no Textarea: o texto não passa do limite.
- **Texto colado acima do limite:** entra até o limite, com a formatação do trecho que entrou, e o editor mostra o aviso "Texto colado cortado no limite de 2000 caracteres." (decidido em 18/12/2026). Antes, a colagem inteira era recusada. O aviso aparece também sem contador e some na edição seguinte. Uma quebra de parágrafo conta dois caracteres, como no contador.
- **Texto solto ou ditado acima do limite:** o texto arrastado de fora e solto no campo, e o trecho que entra de uma vez sem colar (ditado, sugestão do teclado do celular), entram até o limite, com o mesmo aviso da colagem (decidido em 21/12/2026). Arrastar dentro do próprio campo só move o texto. A tecla digitada no limite continua só travada, sem aviso.
- **Cresce com o texto** até 320px; dali, o texto rola por dentro e a barra continua visível no topo da caixa (decidido em 18/12/2026).
- **Link sem texto selecionado:** o endereço entra no texto como o próprio link. Se ele passaria do limite, não entra: a faixa mostra "O link não cabe no limite de 2000 caracteres.", continua aberta e o foco fica no campo do endereço (decidido em 21/12/2026).

## Responsivo

- No celular, o texto sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, os botões da barra e da faixa do link têm 44px; acima, 32px.
- A barra quebra em mais linhas se não couber.
- Com o teclado aberto, o editor que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao texto**, pelo Field: o texto editável recebe `id`, `aria-invalid`, `aria-required` e `aria-describedby`, e é anunciado como caixa de texto de várias linhas (`role="textbox"`, `aria-multiline="true"`). O nome vem do rótulo do Field (`aria-labelledby` para o rótulo), porque um `<label>` não nomeia um texto editável sozinho.
- **Campo sem rótulo visível:** nome acessível obrigatório (`aria-label`).
- **A barra tem nome** ("Formatação") e cada botão tem nome e tooltip (decisão 2). O leitor de tela anuncia se o formato está ativo.
- **O placeholder não é lido** pelo leitor de tela. Exemplo de formato importante vai na ajuda.
- **O contador é anunciado sem interromper a pessoa**: perto do limite e no limite, não a cada letra.
- **O aviso do link que não cabe é anunciado** na faixa e fica ligado ao campo do endereço (decidido em 21/12/2026).
- **O aviso de texto colado cortado é anunciado** assim que aparece, sem interromper; no lugar do anúncio do limite, para não falar duas vezes.
- O texto exibido pela leitura mantém listas e links como listas e links para o leitor de tela.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Editor na descrição do chamado, que será lida depois | Editor num comentário de uma frase |
| Textarea para a justificativa de uma reprovação | Editor só "por garantia", onde ninguém vai formatar |
| Leitura para exibir a descrição de um chamado fechado | Editor desabilitado para exibir texto gravado |
| Texto puro para a prévia da descrição numa lista | Carregar o editor só para mostrar duas linhas de texto |
| "Até 2.000 caracteres" na ajuda e o contador embaixo | Contador que só aparece em vermelho no fim |
| Exibir HTML de outra pessoa pela leitura, que passa pelo esquema do editor | Exibir o HTML gravado direto, sem passar pelo esquema |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/rich-text-editor.tsx` (editor e leitura, sobre o Tiptap) e `registry/cit/lib/rich-text-html.ts` (texto puro, sem carregar o editor).

| Parte | No código |
|---|---|
| Rótulo | `FieldLabel` |
| Caixa | `RichTextEditor` (`data-slot="rich-text-editor"`) |
| Barra de formatação | `ToggleGroup` `multiple` `size="sm"`, com `Tooltip` em cada `ToggleGroupItem` |
| Faixa do link | `Input` `type="url"` e três `Button` `size="sm"`, nesta ordem: Cancelar `ghost`, Remover link `secondary`, Aplicar padrão. Aviso do endereço recusado e do link que não cabe (`labels.linkTooLong(maxLength)`, decidido em 21/12/2026) num `role="status"` ligado ao campo por `aria-describedby` |
| Área de texto | `EditorContent` do Tiptap (`.tiptap`) |
| Contador | `showCount` com `maxLength` e/ou `minLength`; texto por `counterLabel`. Ligado ao campo por `aria-describedby`; uma região só para o leitor de tela anuncia aos 90% (`nearLimitLabel`) e no limite |
| Trava do máximo | extensão `limiteDeCaracteres` (plugin do ProseMirror que recusa a mudança que passaria do `maxLength`) |
| Soltar e ditar | `handleDrop` (só o que vem de fora; mover dentro do campo fica com o editor) e `handleTextInput` (mais de um caractere de uma vez) da mesma extensão cortam como a colagem e ligam o mesmo aviso (decidido em 21/12/2026) |
| Colagem cortada | `handlePaste` da mesma extensão: a colagem que não cabe é cortada (busca binária no conteúdo colado, conferindo o texto do documento resultante) e entra até o limite; o aviso, `pasteCutLabel(maxLength)`, fica num `role="status"` montado sempre que há `maxLength` |
| Altura máxima | `max-h-80` e `overflow-y-auto` na área de texto (`.tiptap`) |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |

**Props do editor:** `value` e `onChange(html)` (HTML, ou `""` vazio), `disabled`, `placeholder`, `labels` (os textos da barra; padrão em `DEFAULT_RICH_TEXT_EDITOR_LABELS`, chaves `toolbar`, `bold`, `italic`, `bulletList`, `orderedList`, `link`, `linkUrl`, `linkApply`, `linkRemove`, `linkCancel`, `linkUrlPlaceholder`, `linkInvalid`, `linkTooLong(maxLength)`), `showCount`, `maxLength`, `minLength`, `counterLabel`, `nearLimitLabel`, `pasteCutLabel` (padrão "Texto colado cortado no limite de {max} caracteres."), `autoFocus`, `className`, `contentClassName` (classes da área de texto; não serve para encolher o editor, que não tem altura compacta) e os `aria-*`.

**Leitura:** `RichTextContent` com `value` e `highlight` (uma string é uma frase; uma lista realça cada termo). Passa o HTML por `generateJSON` e `generateHTML` com as mesmas extensões do editor e marca o realce com `<mark data-slot="rich-text-highlight">`.

**Texto puro** (`rich-text-html.ts`): `richTextToPlainText`, `richTextToReadableText`, `richTextIsEmpty`, `isRichTextHtml`. `richTextToPlainText` também é exportado do editor, para quem já o importava.

```tsx
<Field>
  <FieldLabel>Descrição</FieldLabel>
  <FieldControl>
    <RichTextEditor value={html} onChange={setHtml} showCount maxLength={2000} />
  </FieldControl>
  <FieldDescription>Visível para o solicitante e enviada por e-mail.</FieldDescription>
</Field>
<RichTextContent value={chamado.descricao} highlight={busca} />
```

Faça `RichTextContent` para exibir HTML de outra pessoa; não use `dangerouslySetInnerHTML` direto com o HTML gravado.

**Testes** (exigidos para `stable`, decidido em 21/12/2026): `tests/rich-text-editor.test.tsx`, em vitest com happy-dom, dentro do `npm test`. Cobrem o valor vazio, o desabilitado, o limite (digitar, colar, soltar, ditar), o contador, o link (aplicar, recusar, não caber), o nome pelo rótulo do Field e a leitura segura.

## O que muda no código

Nada pendente.
