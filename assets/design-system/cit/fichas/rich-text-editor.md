# Rich text editor

**Para que serve:** receber um texto de várias linhas com formatação mínima (negrito, itálico, listas e link), para um texto que será lido depois.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/rich-text-editor.tsx` (editor e leitura, sobre o Tiptap) e `registry/cit/lib/rich-text-html.ts` (texto puro, sem carregar o editor)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O texto será lido depois e fica mais claro com negrito, listas e links: descrição do chamado, comunicado aos agentes | O texto não precisa de formatação (observação, justificativa, comentário) → **Textarea** (Guia 6) |
| A pessoa escreve passos ou itens que pedem lista: "Passos para reproduzir" | O valor cabe numa linha (assunto do chamado) → **Input** |
| | É um documento completo, com títulos, tabelas e imagens (artigo de conhecimento) → **Rich Text Editor, barra completa** (Guia 6). Hoje não existe no código (ver "Variantes") |
| | O texto gravado só é exibido → **`RichTextContent`**, e não o editor desabilitado |
| | A pessoa digita vários valores separados (etiquetas) → **Tag input** (Guia 1) |

**Parecidos:** Guias 6 (texto longo) e 1 (escolher valores). Regras gerais de campo (rótulo, ajuda, erro, obrigatório, validação) na ficha do **Field**.

## Qual usar (Guia 6)

| Situação | Use |
|---|---|
| Texto de várias linhas sem formatação (observação, justificativa, comentário) | Textarea |
| Texto que será lido depois e fica mais claro com negrito, listas e links (descrição de chamado, comunicado) | **Rich Text Editor, barra curta** |
| Documento completo, com títulos, tabelas e imagens (artigo de conhecimento) | **Rich Text Editor, barra completa** |

**Não use editor rico para comentário curto, nem a barra completa onde a curta basta.** Se ninguém vai precisar de negrito, lista ou link para entender o texto depois, é Textarea.

**Resposta ao solicitante**, que vai por e-mail e é lida depois: Textarea ou barra curta? **A decidir pela UX** (D4 do `editor-rico-comparacao.md`; a recomendação é a barra curta para a resposta e Textarea para o comentário interno).

## Anatomia

Todo editor de formulário vai dentro de um **Field**, que liga rótulo, ajuda e erro.

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Caixa | `RichTextEditor`, com a mesma borda do Textarea | Sim |
| Barra de formatação | `ToggleGroup` no topo da caixa, com tooltip em cada botão | Sim |
| Faixa do link | `Input` de endereço com Aplicar, Remover link e Cancelar, entre a barra e o texto | Só ao criar ou editar um link |
| Área de texto | `EditorContent` | Sim |
| Contador | `showCount` com `maxLength` e/ou `minLength` | Não. Embaixo, à direita |
| Ajuda | `FieldDescription` | Não. Embaixo do campo |
| Erro | prop `error` do `Field` | Só com erro. Embaixo do campo, no lugar da ajuda |

**Leitura:** o texto gravado é exibido pelo `RichTextContent`, que passa o HTML pelo mesmo esquema do editor. Só sobrevivem os cinco formatos, e link com endereço perigoso é descartado. Busca pode realçar os termos (`highlight`).

## Variantes

| Forma | Nome no código | Quando usar |
|---|---|---|
| Barra curta | `RichTextEditor` (a única que existe) | Negrito, itálico, lista com marcadores, lista numerada e link. O caso comum |
| Barra completa | Não existe no código | Documento com títulos, tabelas e imagens (Guia 6). Existe no MR !20 e no ITSM, sem merge. O que entra em cada barra, imagem na barra curta e fontes e cores da completa: **A decidir pela UX** (D1, D2 e D3 do `editor-rico-comparacao.md`) |
| Com contador | `showCount` com `maxLength` e/ou `minLength` | Mesmas regras do Textarea. O contador conta o texto, não o HTML |
| Leitura | `RichTextContent` | Exibir o texto gravado, em detalhe, lista ou card |
| Texto puro | `richTextToPlainText` e as funções de `rich-text-html.ts` | Busca, contagem, prévia numa lista, sem carregar o editor |

## Tamanhos

Um só no código: área de texto com altura mínima de 200px, como o Textarea, crescendo com o texto e sem teto. A tela pode mudar a altura por `contentClassName`. Uma altura compacta, como a do Textarea (decisão 15), só faz sentido onde o Guia 6 permite o editor; se entra: **A decidir pela UX**.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Descrição", "Comunicado".
- **Placeholder** com um exemplo do que escrever ("Descreva o problema, quando começou e o que já foi tentado"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber quem vai ler: "Visível para o solicitante e enviada por e-mail."
- **Limite:** se há `maxLength`, diga o limite na ajuda ("Até 2.000 caracteres"), além do contador.
- **Formatos:** só os cinco da barra. Nada de título, cor, tabela ou alinhamento na barra curta: o texto sai do produto (e-mail, outra tela) e cada formato a mais precisa ser exibido no destino.
- **Rótulos da barra** (Negrito, Itálico, Lista com marcadores, Lista numerada, Link) saem de `labels`, em pt-BR por padrão (ADR-0014).
- **Obrigatório:** asterisco vermelho depois do rótulo (`required` no `Field`), como em todo campo. O editor vazio devolve `""`, e o obrigatório se confere como no Textarea.
- **Largura:** ocupa a coluna do grid, a largura toda no formulário.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo `--background`, linha `--input` entre a barra e o texto | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), na caixa toda com o cursor no texto; cada botão da barra com o próprio contorno | Cursor no texto ou foco na barra |
| Formato ativo | Botão da barra com fundo `--accent` | O cursor está num trecho com aquele formato |
| Erro | Borda na cor `destructive`, mensagem embaixo | `aria-invalid`, vindo do `Field` |
| Desabilitado | Caixa com `--disabled-bg`, `--disabled-border` e `--disabled-text`; botões da barra com o texto em `--disabled-text`. Sem opacidade, no claro e no escuro (decisão 18) | O campo não se aplica agora |
| Somente leitura | Não existe no editor. Texto gravado é exibido pelo `RichTextContent` (D5, recomendação A). Escrever como regra: **A decidir pela UX** | O texto existe e não pode mudar (descrição de chamado fechado) |
| Abaixo do mínimo | Contador mostra quantos faltam | O texto ainda não chegou ao `minLength` |
| Limite do contador | Contador na cor de erro | O texto chegou ao `maxLength` |

## Validação

Mesma regra de todo campo (decisão 14, na ficha do Field):
- O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido.
- O mínimo é validado ao sair do campo. Enquanto a pessoa escreve, o contador só informa quantos faltam, sem cor de erro.
- Ao enviar, valida tudo e mostra o resumo de erros.

## Comportamento

- **Teclado:** Tab entra na barra (um ponto só) e depois no texto; dentro da barra, as setas andam entre os botões. **Enter quebra o parágrafo**, nunca envia o formulário.
- **Atalhos** do Tiptap: Ctrl+B negrito, Ctrl+I itálico, Ctrl+Shift+8 lista com marcadores, Ctrl+Shift+7 lista numerada, Ctrl+Z desfazer. O link não tem atalho.
- **Clicar num botão da barra não tira o cursor do texto.** O formato vale para o trecho selecionado ou para o que a pessoa digitar a seguir.
- **Link:** o botão abre a faixa do endereço com o foco no campo. Enter aplica, Esc fecha. Endereço sem protocolo ganha `https://`. Endereço digitado no texto vira link sozinho.
- **Valor:** a tela recebe HTML a cada mudança, ou `""` quando o editor fica vazio. O valor mudado por fora (um modelo aplicado) atualiza o texto sem pular o cursor.
- **Contador:** conta o texto enquanto a pessoa digita. Hoje não trava no máximo (ver "O que muda no código").

## Responsivo

- No celular, o texto sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, os botões da barra e da faixa do link têm 44px; acima, 32px.
- A barra quebra em mais linhas se não couber.
- Com o teclado aberto, o editor que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao texto**, pelo `Field`: o editor repassa `id`, `aria-invalid`, `aria-required` e `aria-describedby` ao texto editável, que é anunciado como caixa de texto de várias linhas.
- **Campo sem rótulo visível:** nome acessível obrigatório (`aria-label`).
- **A barra tem nome** ("Formatação") e cada botão tem nome e tooltip (decisão 2). O leitor de tela anuncia se o formato está ativo.
- **O placeholder não é lido** pelo leitor de tela. Exemplo de formato importante vai na ajuda.
- **O contador é anunciado sem interromper a pessoa**: perto do limite e no limite, não a cada letra.
- Texto exibido pelo `RichTextContent` mantém listas e links como listas e links para o leitor de tela.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Editor na descrição do chamado, que será lida depois | Editor num comentário de uma frase |
| Textarea para a justificativa de uma reprovação | Editor só "por garantia", onde ninguém vai formatar |
| `RichTextContent` para exibir a descrição de um chamado fechado | Editor desabilitado para exibir texto gravado |
| `richTextToPlainText` para a prévia da descrição numa lista | Carregar o editor só para mostrar duas linhas de texto |
| "Até 2.000 caracteres" na ajuda e o contador embaixo | Contador que só aparece em vermelho no fim |
| Exibir HTML de outra pessoa pelo `RichTextContent` | Exibir o HTML gravado com `dangerouslySetInnerHTML` direto |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: caixa com borda de 1px (`--input`), raio de 8px (`--radius-md`), sombra `shadow-flat`. Barra com padding de 8px nas laterais e 4px em cima e embaixo, 4px entre os botões, botões `sm` de 32px (44px abaixo de 640px), ícones de 16px, linha de 1px (`--input`) embaixo. Área de texto com altura mínima de 200px, padding de 16px nas laterais e 8px em cima e embaixo, texto de 16px no celular e 14px a partir de 768px; listas com recuo de 24px; 8px entre parágrafos; link em `--primary`, sublinhado. Faixa do link com padding de 8px e 8px entre as partes; campo e botões de 32px (44px abaixo de 640px). Contador de 12px, à direita, 4px abaixo da caixa. No tema escuro, fundo `--input` a 30%. Realce da busca: `--warning` a 30% com texto `--warning-ink`.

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
- **Altura por classe solta:** o `contentClassName` serve para mudar a altura, e o próprio comentário dá como exemplo uma "caixa de comentário", o que contradiz o Guia 6. Se houver altura compacta, ela entra como opção do componente.
- **Palavra longa:** endereço ou código colado sem espaço estoura a largura. O ITSM já quebra (`wrap-anywhere`).
- **Realce com cor em hex:** o `#f59e0b` de reserva no realce é cor fora de token.
- **Sem testes** no @cit. O ITSM tem quatro arquivos de teste do editor.
- **Exemplo na vitrine:** a vitrine do @cit não tem exemplo do editor. O script de medidas precisa de um.

Diferenças entre a documentação e o código:
- A documentação de componentes não tem entrada do editor; só o `component-status.md` o lista, como `beta`. Esta ficha passa a ser a regra.
- O Guia 6 cita a barra completa, que não existe no `main` do @cit. Ela depende das decisões D1 a D6 do `editor-rico-comparacao.md`, que ficaram para a reformulação do @cit.

Pendentes de decisão da UX (do `editor-rico-comparacao.md`):
- D1, os níveis de barra; D2, imagem na barra curta; D3, fonte, tamanho e cor na barra completa; D4, editor na resposta ao solicitante; D5, somente leitura; D6, como o ITSM usa o editor do @cit sem cópia própria.
