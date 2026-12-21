# Dialog

**Para que serve:** abrir uma tarefa curta que pede foco total, como preencher poucos campos, escolher uma opção ou ler um detalhe, interrompendo a tela até a pessoa terminar ou sair.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha (forma para celular na ficha do Responsive Dialog, status `beta`; aviso de alterações não salvas na ficha do Unsaved Guard)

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

| Formato | Identificador | Quando usar |
|---|---|---|
| Com X no canto | X do painel ligado (padrão) | **Sempre** |
| Sem X | X do painel desligado | Não use. A saída pelo X é a que a pessoa procura primeiro |
| Com ícone | mídia | Não use no Dialog. Ícone de alerta é do Alert Dialog, e só em ação irreversível |
| Botão Fechar no rodapé | Fechar do rodapé ligado (padrão desligado) | Dialog só de leitura que precisa de uma saída no rodapé. Rótulo "Fechar" |

## Tamanhos

| Tamanho | Largura máxima | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 320 (384 a partir de 1280) | `sm` | Uma pergunta com um ou dois campos: motivo, escolha |
| Médio | 512 a partir de 640 | `default` (padrão) | Formulário curto numa coluna, detalhe simples |
| Grande | 768 a partir de 640 | `lg` | Campos lado a lado, uma tabela pequena, uma prévia |
| Tela cheia | Tela toda menos 16px de cada lado | `fullscreen` | Só para visualizar um documento, imagem ou anexo grande, sem formulário (decisão da UX, 2026-11-26). Tarefa que pede a tela toda é página própria |

**Padrão do DS:** o tamanho padrão. Suba para `lg` só quando os campos ficam apertados numa coluna.

Abaixo de 640px, todos os tamanhos ocupam a largura toda menos 16px de cada lado.

## Especificação

**Anatomia**

1. Fundo da tela escurecido.
2. Painel: centralizado, com borda, raio e sombra.
3. Cabeçalho: título e descrição opcional.
4. Corpo: a única parte que rola.
5. Rodapé: os botões da tarefa.
6. X do canto: Button `secondary` só com ícone, com tooltip.

**Medidas por tamanho**

| Identificador | Largura máxima | Altura | Origem no código |
|---|---|---|---|
| `sm` | 320px; 384px a partir de 1280px | até a tela menos 64px | `max-w-xs`, `xl:max-w-sm` |
| `default` | 512px a partir de 640px | até a tela menos 64px | `sm:max-w-lg` |
| `lg` | 768px a partir de 640px | até a tela menos 64px | `sm:max-w-3xl` |
| `fullscreen` | a tela menos 32px | a tela menos 32px | `max-w-[calc(100vw-2rem)]`, `h-[calc(100dvh-2rem)]` |
| todos, abaixo de 640px | a tela menos 32px | até a tela menos 64px | `max-w-[calc(100%-2rem)]`, `max-h-[calc(100dvh-4rem)]` |

| Parte | Medida | Origem no código |
|---|---|---|
| Painel | padding de 24px; 16px entre cabeçalho, corpo e rodapé; borda de 1px; raio 12px (decisão 8) | `p-6`, `gap-4`, `border`, `rounded-lg` (`--radius` mais 4px) |
| Cabeçalho | 8px entre título e descrição; centralizado abaixo de 640px, alinhado ao início a partir dele; quando o corpo rola, sombra embaixo, de borda a borda do painel, como no Sheet | `gap-2`, `text-center sm:text-start`, `shadow-header-bottom` |
| Corpo | vai de borda a borda do painel, com os mesmos 24px por dentro, para a barra de rolagem ficar na borda | `-mx-6 px-6` |
| Rodapé | 8px entre os botões, como no Sheet; empilhados abaixo de 768px, com o primário em cima e primeiro no Tab; em fila à direita a partir de 768px | `gap-2`, `flex-col md:flex-row md:justify-end` |
| X | 32 × 32px, ícone de 16px, a 16px do topo e do fim | Button `icon-sm`, `top-4 end-4` |
| Mídia (não use) | círculo de 48px, ícone de 24px | `size-12`, `size-6` |

**Cores**

| Parte | Fundo | Texto | Borda |
|---|---|---|---|
| Fundo da tela | `--overlay-scrim` (preto a 50% no claro, a 65% no escuro) | não se aplica | não se aplica |
| Painel | `--background`; sombra `--shadow-modal` | herdado | `--border` |
| Título | não se aplica | `--foreground` | não se aplica |
| Descrição | não se aplica | `--muted-foreground` | não se aplica |
| X | as do Button `secondary` | as do Button `secondary` | as do Button `secondary` |

O Dialog não tem estados de cor próprios: os estados são dos controles dentro dele.

**Tipografia:** título em `text-title-3` (18px peso 600), com a linha igual ao tamanho; descrição em `text-body` (14/20px, peso 400).

**Movimento e camada:** camada `--z-overlay`; fundo e painel aparecem em `--duration-base` (200ms), com `--ease-enter` na entrada e `--ease-exit` na saída; o fundo esmaece e o painel esmaece com leve zoom (95%).

**Tempos:** até 300ms de carga, o corpo fica vazio; depois, o Skeleton.

## Conteúdo

O Dialog tem três partes, nesta ordem:

| Parte | O que leva |
|---|---|
| Cabeçalho | Título e descrição opcional. O X fica no canto do painel |
| Corpo | O conteúdo. **É a única parte que rola**, e todo o conteúdo vai nela |
| Rodapé | Os botões da tarefa |

- **Título com o objeto da tarefa:** "Novo contato", "Motivo da reabertura", "Escolher a fila". Nunca "Atenção" ou "Formulário".
- **Descrição** só quando ajuda a decidir: o que acontece ao salvar, a que item se refere. Uma ou duas linhas.
- **Título longo** quebra em duas linhas; não corta com reticências.
- **Botão primário com o verbo da tarefa:** "Criar contato", "Reabrir chamado". Nunca "OK" ou "Confirmar" sem dizer o quê.
- **Rodapé só quando há ação.** Dialog só de leitura fecha pelo X ou por um "Fechar" no rodapé.
- **Rótulo do X:** "Fechar" por padrão. Ele é o tooltip e o nome acessível.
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
| Carregando | Skeleton no corpo, com a forma do conteúdo; cabeçalho, X e rodapé já aparecem, com o botão principal desabilitado | O conteúdo vem do servidor (corpo em carregamento) |
| Erro ao carregar | Alert no corpo, com "Tentar novamente" (Guia 8) | O conteúdo não carregou |
| Erro ao salvar | O Dialog **continua aberto**; o primário volta ao rótulo e **continua habilitado**; a mensagem aparece no campo e no topo do corpo (Alert), e a pessoa corrige e tenta de novo (decidido em 18/12/2026; Guia 8) | O servidor recusou |
| Com alterações não salvas | Ao pedir para fechar, aparece o aviso de descarte (ver "Comportamento") | A pessoa mexeu e não salvou |

## Carregamento

**Abrir carregando** (o conteúdo vem do servidor):

- O corpo mostra o Skeleton com a forma do conteúdo (decidido em 17/12/2026); **cabeçalho, X e rodapé ficam** na tela desde a abertura.
- O botão principal fica **desabilitado até carregar**, também quando a carga falha: ele só habilita com o conteúdo na tela (decidido em 17/12/2026). Cancelar e o X continuam ativos.
- Até 300ms, o corpo fica vazio; passou disso, entra o Skeleton (padrão Loading State). O leitor de tela ouve "Carregando" uma vez.
- Se a carga falha, o Skeleton dá lugar ao Alert com "Tentar novamente" (o corpo sai do carregamento e mostra o Alert).
- O esqueleto padrão tem a forma de um formulário; para ver o detalhe de um registro, use o esqueleto de detalhe.

**Salvar.** O primário do rodapé segue o Guia 8, "Carregamento no botão":

- O botão mostra o anel e não aceita outro clique. Os outros botões que gravam ficam bloqueados.
- **Cancelar e o X continuam ativos.**
- No sucesso: check no botão, toast, e o Dialog fecha.
- **No erro: o primário continua habilitado** (decidido em 18/12/2026). O botão volta ao rótulo e o Dialog fica aberto. A mensagem aparece **no campo** que causou o erro e **no topo do corpo** (Alert), e a pessoa corrige e tenta de novo pelo mesmo botão. Erro que não é de um campo (sem conexão, servidor fora) fica só no topo. Nunca desabilite o primário depois do erro.

## Comportamento

- **Abre** pelo clique num botão. Aparece com fade e leve zoom.
- **Fecha** de quatro jeitos: o X do canto, a tecla Esc, o clique fora (no fundo escurecido) e o Cancelar do rodapé. Esse é o ponto que separa o Dialog do Alert Dialog, que não fecha clicando fora.
- **Foco:** ao abrir, vai para dentro do Dialog e fica preso nele. Vai para o primeiro campo quando há formulário. Ao fechar, volta ao elemento que abriu.
- **Teclado:** Tab circula só dentro do Dialog. Esc fecha (ou abre o aviso de descarte).
- **Página atrás:** não rola enquanto o Dialog está aberto.
- **Rolagem do corpo:** o Dialog cresce com o conteúdo até a altura da tela menos 32px em cima e embaixo. Daí em diante, só o corpo rola; cabeçalho e rodapé ficam fixos, com o título e os botões sempre visíveis. O painel não rola: conteúdo fora do corpo vaza do painel. Conteúdo que precisa rolar muito é sinal de Sheet ou página própria.
- **Fechar com dados preenchidos:** se a pessoa mexeu e pede para fechar (X, Esc, clique fora ou Cancelar), o Dialog não fecha e aparece o aviso de descarte, igual ao do Sheet (ver ficha do Unsaved Guard):
  - título "Descartar alterações?";
  - texto "Você tem alterações não salvas. Se sair agora, elas serão perdidas.";
  - botões "Continuar editando" (Secundário) e "Descartar" (Perigo), nesta ordem.
  - **No Dialog, o aviso substitui o Dialog** (troca), pela regra de um overlay por vez. "Continuar editando" e Esc trazem o Dialog de volta como estava, com o que foi digitado. "Descartar" fecha tudo. O estado do formulário fica fora do painel, que sai da tela durante a troca.
  - Salvar não dispara o aviso.
- **Clique fora sem alterações** fecha na hora, sem aviso.

## Responsivo

- **Abaixo de 640px**, o Dialog ocupa a largura toda menos 16px de cada lado e o cabeçalho fica centralizado.
- **No celular (abaixo de 768)**, os botões do rodapé ficam empilhados na largura toda, com o primário **em cima**. A partir de 768, ficam em fila à direita, com o primário por último. Empilhados, o Tab segue a tela: passa primeiro pelo primário, em cima, e depois pelos de baixo (decidido em 21/12/2026).
- **No celular (abaixo de 768), use o Responsive Dialog.** Ele é o mesmo Dialog no computador e vira um painel que sobe da base da tela no celular, com cantos de cima arredondados, até 90% da altura e o corpo rolando. As partes são as mesmas.
- **Todo Dialog com formulário, em produto que roda no celular, é Responsive Dialog**. O Dialog puro fica para telas que só existem no computador.
- O painel de baixo do celular é sempre o Responsive Dialog. O Sheet `bottom` saiu do DS.
- Área de toque do X e dos botões: no mínimo 44px no celular.

## Acessibilidade

- **Título obrigatório.** É o nome do Dialog para o leitor de tela. A descrição, quando existe, é a descrição dele.
- O X tem tooltip e nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso no Dialog enquanto aberto, e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte), também com o foco no X do canto e o tooltip dele aberto: um Esc só fecha o painel (corrigido em 21/12/2026).
- O Tab do último controle volta direto ao primeiro (e o Shift+Tab do primeiro, ao último), sem passar por nada fora do painel; o painel é `aria-modal="true"`, e o leitor de tela não sai dele enquanto está aberto (corrigido em 21/12/2026).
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

## Implementação React (@cit)

Arquivo: `registry/cit/ui/dialog.tsx` (a forma para celular em `registry/cit/ui/responsive-dialog.tsx`; o aviso de descarte em `registry/cit/ui/unsaved-guard.tsx`).

| Peça da ficha | Componente e props |
|---|---|
| Painel e tamanho | `DialogContent` com `size` (`default`, `sm`, `lg`, `fullscreen`) |
| X do painel | `showCloseButton` no `DialogContent` (padrão `true`); rótulo em `closeLabel` (padrão "Fechar") |
| Fechar do rodapé | `showCloseButton` no `DialogFooter` (padrão `false`), com `closeLabel` |
| Mídia | `DialogMedia`, `@deprecated` (o ícone em círculo é do Alert Dialog); sai na próxima versão maior |
| Cabeçalho | `DialogHeader`, com `DialogTitle` e `DialogDescription` |
| Corpo | `DialogBody`; carregando com `loading`, esqueleto em `fallback` (padrão `FormSkeleton`; `DetailSkeleton` para detalhe) e `loadingLabel` |
| Rodapé | `DialogFooter` |
| Aviso de descarte | `useUnsavedGuard(dirty, { surface: "dialog" })`, com o estado do formulário fora do `DialogContent` (ele desmonta durante a troca) |
| Responsive Dialog | as mesmas partes com o prefixo `ResponsiveDialog` (`ResponsiveDialogContent`, `ResponsiveDialogBody`, `ResponsiveDialogFooter`...) |

Carregando: `<DialogBody loading={carregando}>`, com o esqueleto do formulário (`FormSkeleton`) por padrão; outra forma vai em `fallback` (`DetailSkeleton` para ver o detalhe de um registro). O principal fica desabilitado até o conteúdo chegar, também quando a carga falha (decidido em 17/12/2026): `<Button disabled={!carregou}>`, com `carregou` ligado só quando os dados chegam. O `loading` do corpo desliga também na falha, para o Alert entrar, e por isso não serve de estado do principal. Erro ao salvar: o `disabled` do principal não muda (ele continua habilitado), a mensagem vai no `FieldError` do campo e num `Alert` no topo do `DialogBody` (decidido em 18/12/2026). Quando a carga termina, o `DialogBody` leva o foco ao primeiro campo do corpo, se a pessoa não apertou Tab nem clicou enquanto carregava.

Sombra: o `DialogBody` marca `data-scrolled` quando já rolou, e o `DialogHeader` ganha a `shadow-header-bottom` de borda a borda do painel.

```tsx
<DialogBody loading={carregando} fallback={<FormSkeleton fields={3} />}>
  <FormularioDoContato dados={dados} />
</DialogBody>
<DialogFooter>
  <Button variant="secondary">Cancelar</Button>
  <Button disabled={!carregou}>Salvar</Button>
</DialogFooter>
```

## O que muda no código

Nada pendente.
