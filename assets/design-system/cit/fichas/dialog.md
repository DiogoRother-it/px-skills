# Dialog

**Para que serve:** abrir uma tarefa curta que pede foco total, como preencher poucos campos, escolher uma opção ou ler um detalhe, interrompendo a tela até a pessoa terminar ou sair.
**Status:** `stable` · **Código:** `registry/cit/ui/dialog.tsx` (forma para celular em `registry/cit/ui/responsive-dialog.tsx`, status `beta`; aviso de alterações não salvas em `registry/cit/ui/unsaved-guard.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tarefa é curta e pede foco total: criar um item rápido, escolher uma opção, informar um motivo | A tarefa depende do contexto que fica atrás (a linha da tabela, a lista) → **Sheet** (Guia 3) |
| A pessoa não deve mexer na tela de trás até terminar | É editar, filtrar ou ver o detalhe de um item → **Sheet** (Guia 3) |
| A confirmação precisa de um campo (motivo, escolha) | É confirmar uma ação destrutiva ou irreversível, sem campo → **Alert Dialog** (Guia 3) |
| | É conteúdo ou ação rápida ancorada num elemento → **Popover** (Guia 3) |
| | É explicar um elemento, sem interação → **Tooltip** (Guia 3) |
| | É um fluxo longo, com várias etapas → **Página própria** (Guia 3) |
| | O produto roda no celular → **Responsive Dialog** (Guia 3, ver "Responsivo") |
| | É só informar algo, sem decisão → **Alert** ou **Toast** (Guia 8) |

**Parecidos:** Guias 3 (sobreposições) e 8 (carregamento no botão). A comparação com o Alert Dialog está na ficha dele ("Alert Dialog ou Dialog?").

**Um overlay por vez.** O Dialog não abre outro Dialog, nem Sheet, nem Popover que abre overlay. Listas que abrem dentro dele (Select, Combobox, Date Picker) não contam como overlay. A confirmação destrutiva dentro do Dialog é um **Alert Dialog que substitui o Dialog** (troca), nunca empilhado e nunca escrita dentro do próprio Dialog. Só o **Sheet** pode abrir um Dialog por cima.

## Variantes

O Dialog não tem variante de cor. O que varia é a composição:

| Formato | Nome no código | Quando usar |
|---|---|---|
| Com X no canto | `showCloseButton` (padrão `true`) no `DialogContent` | **Sempre** |
| Sem X | `showCloseButton={false}` | Não use. A saída pelo X é a que a pessoa procura primeiro |
| Com ícone | `DialogMedia` | Não use no Dialog. Ícone de alerta é do Alert Dialog, e só em ação irreversível |
| Botão Fechar no rodapé | `showCloseButton` no `DialogFooter` (padrão `false`) | Dialog só de leitura que precisa de uma saída no rodapé. Rótulo "Fechar" (`closeLabel`) |

## Tamanhos

| Tamanho | Largura máxima | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 320 (384 a partir de 1280) | `size="sm"` | Uma pergunta com um ou dois campos: motivo, escolha |
| Médio | 512 a partir de 640 | padrão | Formulário curto numa coluna, detalhe simples |
| Grande | 768 a partir de 640 | `size="lg"` | Campos lado a lado, uma tabela pequena, uma prévia |
| Tela cheia | Tela toda menos 16px de cada lado | `size="fullscreen"` | Só para visualizar um documento, imagem ou anexo grande, sem formulário (decisão da UX, 2026-11-26). Tarefa que pede a tela toda é página própria |

**Padrão do DS:** o tamanho padrão. Suba para `lg` só quando os campos ficam apertados numa coluna.

Abaixo de 640px, todos os tamanhos ocupam a largura toda menos 16px de cada lado.

## Conteúdo

O Dialog tem três partes, nesta ordem:

| Parte | Nome no código | O que leva |
|---|---|---|
| Cabeçalho | `DialogHeader` | Título (`DialogTitle`) e descrição opcional (`DialogDescription`). O X fica no canto do painel |
| Corpo | `DialogBody` | O conteúdo. **É a única parte que rola** |
| Rodapé | `DialogFooter` | Os botões da tarefa |

- **Título com o objeto da tarefa:** "Novo contato", "Motivo da reabertura", "Escolher a fila". Nunca "Atenção" ou "Formulário".
- **Descrição** só quando ajuda a decidir: o que acontece ao salvar, a que item se refere. Uma ou duas linhas.
- **Título longo** quebra em duas linhas; não corta com reticências.
- **Botão primário com o verbo da tarefa:** "Criar contato", "Reabrir chamado". Nunca "OK" ou "Confirmar" sem dizer o quê.
- **Rodapé só quando há ação.** Dialog só de leitura fecha pelo X ou por um "Fechar" no rodapé.
- **Rótulo do X:** "Fechar" por padrão (`closeLabel`).
- **Sem etapas.** Se a tarefa pede "Próximo" e "Voltar", é página própria.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Centralizado na tela**, sobre um fundo escuro a 50%.
- **Rodapé: o primário fica sempre por último, à direita.** Cancelar (Secundário), depois a ação (Primário), alinhados à direita.
- Um único Primário no Dialog.
- **Excluir** não fica no rodapé do Dialog. Excluir é ação de Sheet ou de linha de tabela, e abre o Alert Dialog.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Painel centralizado, fundo da tela escurecido, página atrás sem rolagem | Depois do clique no gatilho |
| Carregando | Skeleton no corpo, com a forma do conteúdo; cabeçalho e X já aparecem | O conteúdo vem do servidor |
| Erro ao carregar | Alert no corpo, com "Tentar novamente" (Guia 8) | O conteúdo não carregou |
| Erro ao salvar | O Dialog **continua aberto**, o botão volta ao rótulo, mensagem no campo ou Alert no topo do corpo (Guia 8) | O servidor recusou |
| Com alterações não salvas | Ao pedir para fechar, aparece o aviso de descarte (ver "Comportamento") | A pessoa mexeu e não salvou |

## Carregamento

O primário do rodapé segue o Guia 8, "Carregamento no botão":

- O botão mostra o anel e não aceita outro clique. Os outros botões que gravam ficam bloqueados.
- **Cancelar e o X continuam ativos.**
- No sucesso: check no botão, toast, e o Dialog fecha.
- No erro: o botão volta ao rótulo e o Dialog fica aberto, com a mensagem.

## Comportamento

- **Abre** pelo clique num botão. Aparece com fade e leve zoom.
- **Fecha** de quatro jeitos: o X do canto, a tecla Esc, o clique fora (no fundo escurecido) e o Cancelar do rodapé. Esse é o ponto que separa o Dialog do Alert Dialog, que não fecha clicando fora.
- **Foco:** ao abrir, vai para dentro do Dialog e fica preso nele. Vai para o primeiro campo quando há formulário. Ao fechar, volta ao elemento que abriu.
- **Teclado:** Tab circula só dentro do Dialog. Esc fecha (ou abre o aviso de descarte).
- **Página atrás:** não rola enquanto o Dialog está aberto.
- **Rolagem do corpo:** o Dialog cresce com o conteúdo até a altura da tela menos 32px em cima e embaixo. Daí em diante, só o corpo (`DialogBody`) rola; cabeçalho e rodapé ficam fixos, com o título e os botões sempre visíveis. Conteúdo que precisa rolar muito é sinal de Sheet ou página própria.
- **Fechar com dados preenchidos:** se a pessoa mexeu e pede para fechar (X, Esc, clique fora ou Cancelar), o Dialog não fecha e aparece o aviso de descarte, igual ao do Sheet (ver ficha `unsaved-guard`):
  - título "Descartar alterações?";
  - texto "Você tem alterações não salvas. Se sair agora, elas serão perdidas.";
  - botões "Continuar editando" (Secundário) e "Descartar" (Perigo), nesta ordem.
  - **No Dialog, o aviso substitui o Dialog** (troca), pela regra de um overlay por vez. "Continuar editando" e Esc trazem o Dialog de volta como estava, com o que foi digitado. "Descartar" fecha tudo.
  - Salvar não dispara o aviso.
- **Clique fora sem alterações** fecha na hora, sem aviso.

## Responsivo

- **Abaixo de 640px**, o Dialog ocupa a largura toda menos 16px de cada lado, o cabeçalho fica centralizado e os botões do rodapé ficam empilhados na largura toda, com o primário **em cima**.
- **No celular (abaixo de 768), use o Responsive Dialog** (`responsive-dialog.tsx`). Ele é o mesmo Dialog no computador e vira um painel que sobe da base da tela no celular, com cantos de cima arredondados, até 90% da altura e o corpo rolando. As partes têm os mesmos nomes com o prefixo `ResponsiveDialog` (`ResponsiveDialogContent`, `ResponsiveDialogBody`, `ResponsiveDialogFooter`...).
- **Todo Dialog com formulário, em produto que roda no celular, é Responsive Dialog**. O Dialog puro fica para telas que só existem no computador.
- O painel de baixo do celular é sempre o Responsive Dialog. O Sheet `bottom` saiu do DS.
- Área de toque do X e dos botões: no mínimo 44px no celular.

## Acessibilidade

- **Título obrigatório.** É o nome do Dialog para o leitor de tela. A descrição, quando existe, é a descrição dele.
- O X tem nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso no Dialog enquanto aberto, e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte).
- Foco sempre visível em todos os controles, inclusive no X.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Dialog padrão para criar um contato com quatro campos | Dialog com uma tabela grande que rola de lado |
| Cancelar, depois "Criar contato", alinhados à direita | "Criar contato" à esquerda, ou "OK" no botão |
| Corpo que rola com título e botões fixos | Rodapé que some lá embaixo, fora da tela |
| Aviso de descarte ao fechar com dados preenchidos | Fechar no clique fora e perder o que foi digitado |
| Trocar o Dialog pelo Alert Dialog para confirmar uma exclusão | Alert Dialog empilhado sobre o Dialog, ou "Tem certeza?" escrito no corpo |
| Responsive Dialog quando a tela roda no celular | Dialog centralizado espremido numa tela de 360px |
| Página própria para o fluxo de várias etapas | Wizard dentro do Dialog |
| Sheet para editar o item da linha | Dialog que abre um Sheet |

## Medidas

Geradas do código, nunca escritas à mão: largura por tamanho, padding, raio, sombra, fonte e token de cada parte. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: larguras máximas de 320px (`sm`, 384px a partir de 1280), 512px (padrão) e 768px (`lg`), a partir de 640px de tela; abaixo disso, a tela menos 32px. Altura máxima da tela menos 64px. Padding de 24px, 16px entre cabeçalho, corpo e rodapé, 8px entre título e descrição, 16px entre os botões do rodapé. Raio `rounded-lg` (12px no tema centralit, igual à decisão 8). Título de 18px peso 600; descrição de 14px em `muted-foreground`. X com ícone de 16px, a 16px do topo e da direita. Sombra `shadow-lg` do Tailwind. Fundo da tela em preto a 50%. Animação de 200ms. Responsive Dialog no celular: altura máxima de 90% da tela.

## O que muda no código

Diferenças entre esta ficha e o código atual:
- **X do canto:** o Dialog ainda usa o X cru do shadcn (ícone solto, `opacity-70`, `rounded-xs`, sem tooltip, foco com `focus:` em vez de `focus-visible:`). O Sheet já trocou pelo `Button` `secondary` `icon-sm` com tooltip `closeLabel`. Fazer igual no Dialog, para os dois X serem o mesmo.
- **Aviso de descarte no Dialog:** o `useUnsavedGuard` abre o Alert Dialog **por cima** do Dialog, que continua aberto. A regra do Guia 3 é troca. Precisa de um modo em que o Dialog sai e volta com os dados (o estado do formulário mora fora do `DialogContent`, para não se perder ao desmontar).
- **Rodapé:** empilha abaixo de 640px (`sm`), com o primário em cima. A regra de celular do DS é abaixo de 768. Alinhar o corte. O espaço entre botões é 16px; no Sheet é 8px. Alinhar.
- **Corpo sem `DialogBody`:** o `DialogContent` tem altura máxima mas não rola; conteúdo longo fora do `DialogBody` vaza do painel. Avaliar rolagem de segurança, ou deixar claro na documentação que o conteúdo vai sempre no `DialogBody`.
- **Sombra entre cabeçalho e corpo:** o Sheet tem `shadow-header-bottom` quando o corpo rola; o Dialog não. Avaliar a mesma sombra.
- **Sombra do painel:** `shadow-lg` do Tailwind; trocar pela sombra do modal do DS (`--sh-modal`, item 3.5).
- **Título:** sem cor definida, enquanto o Alert Dialog usa `foreground`. Alinhar.
- **`DialogMedia`:** existe no Dialog, mas o ícone é do Alert Dialog. Avaliar tirar.
- **`fullscreen`:** existe no código e não está no Guia 3. Depende da decisão da UX acima.
- **Responsive Dialog:**
  - No celular, o `ResponsiveDialogContent` passa só o `className` ao Sheet: `size`, `showCloseButton`, `closeLabel` e os outros props do Dialog se perdem.
  - O `useIsMobile` começa como "não é celular" e só corrige depois de montar: no celular, a primeira abertura pode piscar o Dialog antes de virar painel.
  - Usa o Sheet `bottom`, que saiu do DS como lado de uso direto. Fica só como implementação interna do Responsive Dialog.
  - O status `beta` diz "comportamento de sheet no mobile a validar". Validar antes de tornar padrão.

Diferenças entre a documentação antiga e o código ou as decisões:
- A documentação antiga separa **Modal** (fluxo focado, tamanhos Small a Fullscreen) e **Dialog** (confirmação, "pequeno, fixo"). No código, os dois são o mesmo `Dialog`, com `sm`, padrão, `lg` e `fullscreen`. Vale um componente só, o Dialog.
- A documentação antiga põe a confirmação no Dialog. Pelo Guia 3, confirmação destrutiva ou irreversível é Alert Dialog.
- "Confirmação destrutiva dentro de um Modal → resolver inline": muda para Alert Dialog que substitui o Dialog.
- "No mobile, Modal vira Drawer": muda para Responsive Dialog. O Drawer saiu do DS.
- Os fundamentos falam em 250 a 400ms para modal; o código usa 200ms. Levar para um token de duração (item 3.5).
