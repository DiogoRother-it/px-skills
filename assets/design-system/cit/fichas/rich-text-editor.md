# Rich text editor

**Para que serve:** receber um texto de várias linhas com formatação mínima (negrito, itálico, listas e link), para um texto que será lido depois.
**Status:** `beta` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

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
| Barra completa (não existe no código) | Documento com títulos, tabelas e imagens (Guia 6). Existe no MR !20 e no ITSM, sem merge. O que entra em cada barra e a barra completa ficam para a comparação de editores (D1 a D3 do `editor-rico-comparacao.md`); até lá, só a barra curta (decidido em 17/12/2026) |
| Com contador (máximo e/ou mínimo) | Mesmas regras do Textarea. O contador conta o texto, não o HTML |
| Leitura | Exibir o texto gravado, em detalhe, lista ou card |
| Texto puro | Busca, contagem, prévia numa lista, sem carregar o editor |

**Leitura:** o texto gravado é exibido passando o HTML pelo mesmo esquema do editor. Só sobrevivem os cinco formatos, e link com endereço perigoso (`javascript:`) é descartado. Texto sem nenhuma marcação (dados antigos) aparece com as quebras de linha. A busca pode realçar os termos: a comparação ignora maiúsculas e acentos ("manutencao" acha "manutenção") e o realce não muda a formatação; um termo partido entre duas formatações não é realçado.

**Texto puro:** o HTML vira texto sem marcação, para busca, contagem e prévia, sem carregar o editor. Há também a conferência de "editor vazio".

## Tamanhos

Um só no código: área de texto com altura mínima de 200px, como o Textarea, crescendo com o texto e sem teto. A tela pode mudar a altura. **Sem altura compacta:** o editor não tem uma altura menor, como a do Textarea (decisão 15) (decidido em 17/12/2026).

## Especificação

### Anatomia

Todo editor de formulário vai dentro de um **Field**, que liga rótulo, ajuda e erro.

1. **Rótulo**: obrigatório, sempre visível.
2. **Caixa**: com a mesma borda do Textarea.
3. **Barra de formatação**: um Toggle Group no topo da caixa, com tooltip em cada botão. Obrigatória.
4. **Faixa do link**: um campo de endereço com Aplicar, Remover link e Cancelar, entre a barra e o texto. Só ao criar ou editar um link.
5. **Área de texto**: obrigatória.
6. **Contador**: opcional, embaixo, à direita.
7. **Ajuda**: opcional, embaixo do campo.
8. **Erro**: só com erro, embaixo do campo, no lugar da ajuda.

### Medidas

Medidas do código. As geradas pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda estão **a gerar**.

| Parte | Medida | Origem |
|---|---|---|
| Caixa | borda de 1px, raio de 8px | `border`, `rounded-md` (`--radius`) |
| Barra | 8px nas laterais, 4px em cima e embaixo, 4px entre os botões, linha de 1px embaixo | `px-2`, `py-1`, `gap-1`, `border-b` |
| Botão da barra | 32 × 32px; 44 × 44px abaixo de 640px | `h-8 min-w-8`; `max-sm:h-11 max-sm:min-w-11` |
| Ícone do botão | 16px | `size-4` |
| Área de texto | altura mínima de 200px; 16px nas laterais, 8px em cima e embaixo | `min-h-50`, `px-4`, `py-2` |
| Listas | recuo de 24px | `ps-6` |
| Entre parágrafos | 8px | `mt-2` |
| Faixa do link | 8px de espaçamento e 8px entre as partes, linha de 1px embaixo | `px-2`, `py-2`, `gap-2`, `border-b` |
| Campo e botões da faixa | 32px; 44px abaixo de 640px | `h-8`; `max-sm:h-11` |
| Contador | 4px abaixo da caixa, à direita | `gap-1` |
| Teto de altura | não definido no código | |

### Cores

| Estado | Fundo | Borda | Texto |
|---|---|---|---|
| Padrão | `--background` (no tema escuro, `--input` a 30%), sombra `--shadow-flat` | `--input`; linha `--input` entre a barra e o texto | `--foreground`; placeholder `--muted-foreground` |
| Foco | `--background` | contorno de 2px `--ring` afastado 2px, na caixa toda; a borda não muda | `--foreground` |
| Botão de formato ativo | `--accent` | | `--accent-foreground` |
| Erro | `--background` | `--destructive` | `--foreground` |
| Desabilitado | `--disabled-bg`, sem sombra | `--disabled-border` | `--disabled-text`, também nos botões da barra |
| Link no texto | | | `--primary`, sublinhado |
| Realce da busca | `--warning` a 30% | | `--warning-ink` |
| Contador | | | `--muted-foreground`; no limite, a cor de erro |

### Tipografia

- Texto e placeholder: `text-body-lg` (16px) abaixo de 768px e `text-body` (14px) a partir de 768px.
- Contador: `text-body-sm` (12px).
- Botões da faixa do link: os do Button `sm`.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Descrição", "Comunicado".
- **Placeholder** com um exemplo do que escrever ("Descreva o problema, quando começou e o que já foi tentado"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber quem vai ler: "Visível para o solicitante e enviada por e-mail."
- **Limite:** se há máximo, diga o limite na ajuda ("Até 2.000 caracteres"), além do contador.
- **Formatos:** só os cinco da barra. Nada de título, cor, tabela ou alinhamento na barra curta: o texto sai do produto (e-mail, outra tela) e cada formato a mais precisa ser exibido no destino.
- **Textos da barra**, em pt-BR por padrão e trocáveis (ADR-0014): nome da barra "Formatação"; botões "Negrito", "Itálico", "Lista com marcadores", "Lista numerada" e "Link"; faixa do link "Endereço do link" (nome do campo), placeholder "https://", "Aplicar", "Remover link" e "Cancelar".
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
- **Contador:** conta o texto enquanto a pessoa digita. Hoje não trava no máximo (ver "O que muda no código").

## Responsivo

- No celular, o texto sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, os botões da barra e da faixa do link têm 44px; acima, 32px.
- A barra quebra em mais linhas se não couber.
- Com o teclado aberto, o editor que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao texto**, pelo Field: o texto editável recebe `id`, `aria-invalid`, `aria-required` e `aria-describedby`, e é anunciado como caixa de texto de várias linhas (`role="textbox"`, `aria-multiline="true"`).
- **Campo sem rótulo visível:** nome acessível obrigatório (`aria-label`).
- **A barra tem nome** ("Formatação") e cada botão tem nome e tooltip (decisão 2). O leitor de tela anuncia se o formato está ativo.
- **O placeholder não é lido** pelo leitor de tela. Exemplo de formato importante vai na ajuda.
- **O contador é anunciado sem interromper a pessoa**: perto do limite e no limite, não a cada letra.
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
| Faixa do link | `Input` `type="url"` e três `Button` `size="sm"` (Aplicar padrão, Remover link `outline`, Cancelar `ghost`) |
| Área de texto | `EditorContent` do Tiptap (`.tiptap`) |
| Contador | `showCount` com `maxLength` e/ou `minLength`; texto por `counterLabel` |
| Ajuda | `FieldDescription` |
| Erro | prop `error` do `Field` |

**Props do editor:** `value` e `onChange(html)` (HTML, ou `""` vazio), `disabled`, `placeholder`, `labels` (os textos da barra; padrão em `DEFAULT_RICH_TEXT_EDITOR_LABELS`, chaves `toolbar`, `bold`, `italic`, `bulletList`, `orderedList`, `link`, `linkUrl`, `linkApply`, `linkRemove`, `linkCancel`, `linkUrlPlaceholder`), `showCount`, `maxLength`, `minLength`, `counterLabel`, `autoFocus`, `className`, `contentClassName` (muda a altura da área de texto) e os `aria-*`.

**Leitura:** `RichTextContent` com `value` e `highlight` (uma string é uma frase; uma lista realça cada termo). Passa o HTML por `generateJSON` e `generateHTML` com as mesmas extensões do editor e marca o realce com `<mark data-slot="rich-text-highlight">`.

**Texto puro** (`rich-text-html.ts`): `richTextToPlainText`, `richTextToReadableText`, `richTextIsEmpty`, `isRichTextHtml`. `richTextToPlainText` também é exportado do editor, para quem já o importava.

```tsx
<Field label="Descrição" description="Visível para o solicitante e enviada por e-mail.">
  <FieldControl>
    <RichTextEditor value={html} onChange={setHtml} showCount maxLength={2000} />
  </FieldControl>
</Field>
<RichTextContent value={chamado.descricao} highlight={busca} />
```

Faça `RichTextContent` para exibir HTML de outra pessoa; não use `dangerouslySetInnerHTML` direto com o HTML gravado.

## O que muda no código

- **O máximo não trava:** o contador fica vermelho no `maxLength`, mas a pessoa continua digitando e passa do limite. O comentário do código diz que o editor segue o Textarea, que trava. Travar, ou avisar como erro ao sair do campo.
- **Contador abaixo do mínimo:** vermelho desde o campo vazio. Conflita com a decisão 14. Contador neutro enquanto falta; a falta vira erro do `Field` ao sair do campo.
- **Cor do contador (decisão 6):** `text-destructive`. Passa a `text-destructive-ink`.
- **Contador anunciado a cada tecla** (`aria-live="polite"`) e fora do `aria-describedby`. Mesmo ajuste do Textarea.
- **Edição falsa ao montar:** o `setEditable(!disabled)` dispara o `onChange` sem a pessoa editar, e o formulário pode nascer com alterações não salvas. O ITSM já corrigiu com `setEditable(!disabled, false)`.
- **Tokens sem reserva:** `border-disabled-border`, `bg-disabled-bg` e `text-disabled-text` só existem na marca `centralit`. O Tag input usa `var(--disabled-bg, var(--muted))`; fazer igual.
- **Link sem texto selecionado:** o Aplicar não faz nada. Endereço com protocolo recusado (`javascript:`) some sem aviso. O ITSM já insere o endereço como texto e avisa o recusado.
- **Ordem dos botões da faixa do link:** Aplicar vem primeiro, à esquerda. Pela regra de filas de botões da UX, o principal vai por último, à direita: Cancelar, Remover link, Aplicar. Remover link usa `outline`, que passa a `secondary` (decisão 1).
- **Sem teto de altura:** a área cresce sem limite. Definir uma altura máxima e rolar por dentro, como no Textarea.
- **Altura por classe solta:** o `contentClassName` serve para mudar a altura, e o próprio comentário dá como exemplo uma "caixa de comentário", o que contradiz o Guia 6. Não há altura compacta (17/12/2026): tirar o exemplo do comentário e não usar o `contentClassName` para encolher o editor.
- **Palavra longa:** endereço ou código colado sem espaço estoura a largura. O ITSM já quebra (`wrap-anywhere`).
- **Realce com cor em hex:** o `#f59e0b` de reserva no realce é cor fora de token.
- **Sem testes** no @cit. O ITSM tem quatro arquivos de teste do editor.
- **Exemplo na vitrine:** a vitrine do @cit não tem exemplo do editor. O script de medidas precisa de um.

Diferenças entre a documentação e o código:
- A documentação de componentes não tem entrada do editor; só o `component-status.md` o lista, como `beta`. Esta ficha passa a ser a regra.
- O Guia 6 cita a barra completa, que não existe no `main` do @cit. Ela depende das decisões D1 a D6 do `editor-rico-comparacao.md`, que ficaram para a reformulação do @cit.

Pendentes de decisão da UX (do `editor-rico-comparacao.md`):
- D1, os níveis de barra; D2, imagem na barra curta; D3, fonte, tamanho e cor na barra completa: ficam para a comparação de editores; até lá, só a barra curta (17/12/2026).
- D6, como o ITSM usa o editor do @cit sem cópia própria: fica para a comparação de editores, junto com D1 a D3 (17/12/2026).

D4 (barra curta na resposta ao solicitante) e D5 (texto gravado exibido como leitura, fora do editor) foram decididos em 17/12/2026.
