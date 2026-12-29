# Sheet

**Para que serve:** abrir uma tarefa secundária num painel lateral, sem sair da tela: editar, filtrar, ver o detalhe de um item.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha (aviso de alterações não salvas na ficha do Unsaved Guard)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa precisa editar, filtrar ou ver o detalhe sem perder a tela de onde veio | A tarefa é curta e pede foco total → **Dialog** (Guia 3) |
| A tarefa depende do contexto que fica atrás (a linha da tabela, a lista) | É confirmar uma ação destrutiva ou irreversível → **Alert Dialog** (Guia 3) |
| Filtros avançados que não cabem na barra da listagem | É conteúdo ou ação rápida ancorada num elemento → **Popover** (Guia 3) |
| | É um fluxo longo, com várias etapas → **Página própria** (Guia 3) |
| | É um Dialog que precisa funcionar no celular → **Responsive Dialog** (Guia 3) |
| | É a navegação principal → **Sidebar** |

**Parecidos:** Guia 3 (sobreposições). O `drawer` do shadcn oficial sai do DS (decisão 10): painel lateral é sempre o Sheet.

**Um overlay por vez.** O Sheet é a única exceção: ele pode abrir um **Dialog** ou um **Alert Dialog** por cima (por exemplo, a confirmação de Excluir ou o aviso de alterações não salvas). Nunca outro Sheet, nunca um Popover que abre overlay. Dialog não abre Sheet.

## Variantes

O Sheet não tem variante de cor. O que varia é o lado de onde ele entra.

| Lado | Identificador | Quando usar |
|---|---|---|
| Direita | `right` (padrão) | **Sempre.** É o Sheet do DS (Guia 3) |
| Esquerda | `left` | **Só para navegação**: o menu da Sidebar no celular (decisão da UX, 2026-11-26) |
| Topo | `top` | **Sai do DS** (decisão da UX, 2026-11-26) |
| Base | `bottom` | **Sai do DS**: o painel de baixo do celular é o Responsive Dialog (decisão da UX, 2026-11-26) |

## Tamanhos

Largura, nos lados `right` e `left`, a partir de 640px de tela. **Abaixo de 640px, o Sheet ocupa a largura toda** em qualquer tamanho (decidido em 18/12/2026). Vale para os dois lados, inclusive o menu de navegação pela esquerda (decidido em 20/12/2026).

| Tamanho | Largura máxima | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 320 | `sm` | Filtros, poucos campos curtos |
| Médio | 384 | `default` (padrão) | Formulário de edição comum, detalhe de um item |
| Grande | 512 | `lg` | Formulário com campos lado a lado ou texto longo |
| Extra grande | 672 | `xl` | Detalhe com várias seções ou abas |
| Tabela | 60% da tela | `2xl` | Sheet que carrega uma **tabela**. É o único em porcentagem da tela, porque o que manda é quantas colunas cabem. Mais que 60% e o Sheet vira outra tela |

**Piso de largura:** garante no mínimo 35% da tela a partir de 640px, para o Sheet não virar uma faixa estreita longe do conteúdo. **Ligado por padrão**; desligar só com motivo (decisão da UX, 2026-11-26). Com piso, o piso vence o tamanho.

A documentação antiga fala em Pequeno, Médio, Grande e Full. **Full não existe como tamanho** e não entra: nenhum Sheet abre ocupando a tela toda. Quem expande é a pessoa, pelo botão de expandir. Tarefa que sempre pede a tela toda é página própria.

## Botão de expandir

Leva o Sheet a 100% da largura da tela e, no mesmo botão, volta ao tamanho original (decidido em 29/12/2026).

- **Quem decide é o produto, uma vez só.** O PX escolhe se os Sheets do produto têm o botão, e a resposta vale para todos. O padrão do DS é ter. Não ligue num Sheet e desligue em outro do mesmo tipo.
- **Gaveta secundária nunca tem o botão**, mesmo no produto que usa. É a que apoia a tela em vez de carregar o item ou a tarefa principal: "Mais filtros", preferências, acessibilidade, tarefas dos agentes. O tamanho `sm` já vem sem o botão.
- **Só no Sheet da direita.** O da esquerda é menu de navegação.
- **Abaixo de 640px o botão some**, porque o Sheet já ocupa a largura toda.
- **Não guarda a escolha:** o Sheet sempre abre no tamanho original.
- **Formulário expandido** (a partir de 1024px): campos e botões do rodapé ficam em 8 das 12 colunas, no início, como no formulário em página. Tabela e detalhe usam a largura toda.

## Especificação

**Anatomia**

1. Fundo da tela escurecido.
2. Painel: encostado na borda do lado de onde entra, na altura toda.
3. Cabeçalho: título, descrição opcional e a sombra que o separa do corpo.
4. Canto: o botão de expandir (quando há) e, à direita dele, o X. Os dois são Button `secondary` só com ícone, com tooltip.
5. Corpo: a única parte que rola.
6. Rodapé: os botões da tarefa, fixo no fim do painel.

**Medidas por tamanho** (lados direita e esquerda)

| Identificador | Largura máxima a partir de 640px | Com o piso de 35% da tela, o piso assume a partir de | Origem no código |
|---|---|---|---|
| `sm` | 320px | 915px de tela | `sm:max-w-xs` |
| `default` | 384px | 1098px | `sm:max-w-sm` |
| `lg` | 512px | 1463px | `sm:max-w-lg` |
| `xl` | 672px | 1921px | `sm:max-w-2xl` |
| `2xl` | 60% da tela | nunca (60% passa de 35%) | `sm:max-w-[60vw]` |

Largura base: 75% da tela (`w-3/4`). Abaixo de 640px, a largura toda nos dois lados (`max-sm:w-full`). Piso: 35% da tela a partir de 640px (`sm:min-w-[35vw]`), ligado por padrão. A largura fica em no mínimo 35% e no máximo o menor entre 75% e o teto do tamanho; o piso vence. Altura: a tela toda.

| Parte | Medida | Origem no código |
|---|---|---|
| Painel | 16px entre cabeçalho, corpo e rodapé; sem espaço interno próprio; borda de 1px só no lado de dentro; sem raio | `gap-4`, `border-s` (direita) ou `border-e` (esquerda) |
| Cabeçalho | 16px de espaço interno, 8px entre título e descrição | `p-4`, `gap-2` |
| Corpo | 16px de espaço interno | `p-4` |
| Rodapé | 16px de espaço interno, 8px entre os botões; em fila à direita a partir de 768px, empilhados abaixo, com o primário em cima e primeiro no Tab | `p-4`, `gap-2`, `flex-col md:flex-row md:justify-end` |
| X | 32 × 32px, ícone de 16px, a 16px do topo e do fim | Button `icon-sm`, `top-4 end-4` |
| Expandir | 32 × 32px, ícone de 16px, a 8px do X. Ícone de setas horizontais para fora (`unfold-horizontal`) e, expandido, para dentro (`fold-horizontal`) | Button `icon-sm`, `top-4 end-14` |
| Cabeçalho com o botão de expandir | 96px livres no fim, para o título não passar por baixo dos botões | `pe-24` |
| Expandido | 100% da largura da tela, acima do tamanho e do piso | `w-full`, `max-w-none`, `min-w-0` |
| Formulário expandido, a partir de 1024px | dois terços da largura útil, alinhado ao início; o rodapé termina na mesma linha | `form` no corpo |

**Cores**

| Parte | Fundo | Texto | Borda e sombra |
|---|---|---|---|
| Fundo da tela | `--overlay-scrim` (preto a 50% no claro, a 65% no escuro) | não se aplica | não se aplica |
| Painel | `--background` | herdado | borda `--border`; sombra `--shadow-modal` |
| Cabeçalho | herdado | herdado | sombra `--shadow-header-bottom` embaixo |
| Título | não se aplica | `--foreground` | não se aplica |
| Descrição | não se aplica | `--muted-foreground` | não se aplica |
| Expandir e X | as do Button `secondary` | idem | idem |

**Tipografia:** título em 16/24px, peso 600: o código não dá tamanho ao título, que herda o da página (1rem, com a altura de linha 1,5 da base do Tailwind) (decidido em 21/12/2026); descrição em `text-body` (14/20px, peso 400).

**Movimento e camada:** camada `--z-overlay`. O painel entra deslizando 40px a partir do seu lado, em `--duration-slower` (500ms) com `--ease-enter`, e sai em `--duration-slow` (300ms) com `--ease-exit`. O fundo esmaece em `--duration-base` (200ms).

**Tempos:** até 300ms de carga, o corpo fica vazio; depois, o Skeleton.

## Conteúdo

O Sheet tem três partes, nesta ordem:

| Parte | O que leva |
|---|---|
| Cabeçalho | Título, descrição opcional e o X de fechar no canto. Fica fixo; uma sombra embaixo separa do corpo quando o conteúdo rola por baixo |
| Corpo | O conteúdo. **É a única parte que rola** |
| Rodapé | Os botões da tarefa. Fica fixo no fim do painel |

- **Título com o objeto da tarefa:** "Editar chamado", "Filtros", "Detalhe do contrato". Primeira letra maiúscula, o resto minúsculo.
- **Descrição** só quando ajuda a decidir: o número do item, o que acontece ao salvar. Uma linha.
- **Título longo** quebra em duas linhas; não corta com reticências.
- **Rodapé só quando há ação.** Sheet só de leitura (detalhe) não tem rodapé; fecha pelo X.
- **Rótulo do X:** "Fechar" por padrão. Ele é o tooltip e o nome acessível.
- **Rótulo do expandir:** "Expandir para a tela inteira" e, expandido, "Voltar ao tamanho original".

## Posição

- **Rodapé: o primário fica sempre por último, à direita.** Cancelar (Secundário), depois Salvar (Primário), o grupo alinhado à direita.
- **Excluir** no rodapé usa o **Perigo secundário** (`destructive-secondary`), à esquerda do rodapé, separado do grupo Cancelar e Salvar. Ele abre o Alert Dialog, que tem o Perigo cheio.
- Informação de apoio no rodapé (um resumo, "3 filtros ativos") vai à esquerda do grupo.
- O rodapé já monta a fila à direita (a partir de 768px) e a pilha com o primário em cima (abaixo de 768px): basta pôr os botões na ordem Cancelar, Salvar. Excluir ou a informação de apoio vêm antes, empurrados para o início.
- Um único Primário no Sheet.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Painel na lateral direita, fundo da página escurecido, página atrás sem rolagem | Depois do clique no gatilho |
| Expandido | Painel na largura toda da tela; o ícone e o rótulo do botão trocam | A pessoa clicou em expandir |
| Carregando | Skeleton no corpo, com a forma do conteúdo; cabeçalho, X e rodapé já aparecem, com o botão principal desabilitado | O conteúdo vem do servidor (corpo em carregamento) |
| Vazio | Estado vazio no corpo, com título específico e a ação, se houver | O item não tem o que mostrar |
| Erro ao carregar | Alert no corpo, com "Tentar novamente" (Guia 8) | O conteúdo não carregou |
| Erro ao salvar | O Sheet **continua aberto**; o primário volta ao rótulo e **continua habilitado**; a mensagem aparece no campo e no topo do corpo (Alert), e a pessoa corrige e tenta de novo (decidido em 18/12/2026; Guia 8) | O servidor recusou |
| Com alterações não salvas | Ao pedir para fechar, abre o aviso de descarte (ver "Comportamento") | A pessoa mexeu e não salvou |

## Carregamento

**Abrir carregando** (o conteúdo vem do servidor):

- O corpo mostra o Skeleton com a forma do conteúdo (decidido em 17/12/2026); **cabeçalho, X e rodapé ficam** na tela desde a abertura.
- O botão principal fica **desabilitado até carregar**, também quando a carga falha: ele só habilita com o conteúdo na tela (decidido em 17/12/2026). Cancelar e o X continuam ativos.
- Até 300ms, o corpo fica vazio; passou disso, entra o Skeleton (padrão Loading State). O leitor de tela ouve "Carregando" uma vez.
- Se a carga falha, o Skeleton dá lugar ao Alert com "Tentar novamente" (o corpo sai do carregamento e mostra o Alert).
- O esqueleto padrão tem a forma de um formulário; para ver o detalhe de um registro, use o esqueleto de detalhe.

**Salvar.** O Salvar do rodapé segue o Guia 8, "Carregamento no botão":

- O botão mostra o anel e não aceita outro clique. Os outros botões que gravam ou excluem ficam bloqueados.
- **Cancelar e o X continuam ativos.**
- No sucesso: check no botão, toast, e o Sheet fecha.
- **No erro: o primário continua habilitado** (decidido em 18/12/2026). O botão volta ao rótulo e o Sheet fica aberto. A mensagem aparece **no campo** que causou o erro e **no topo do corpo** (Alert), e a pessoa corrige e tenta de novo pelo mesmo botão. Erro que não é de um campo (sem conexão, servidor fora) fica só no topo. Nunca desabilite o primário depois do erro.
- Com reenvio ou etapas automáticas, a faixa de status no rodapé (concept C) é o padrão de rodapé de Sheet.

## Comportamento

- **Abre** pelo clique num botão ou na linha de uma tabela. Entra deslizando pela direita.
- **Fecha** de três jeitos: o X do canto, a tecla Esc e o clique fora (no fundo escurecido). Cancelar no rodapé também fecha.
- **Foco:** ao abrir, vai para dentro do Sheet e fica preso nele. Ao fechar, volta ao elemento que abriu.
- **Página atrás:** não rola enquanto o Sheet está aberto.
- **Alterações não salvas:** se a pessoa mexeu e pede para fechar (X, Esc, clique fora ou Cancelar), o Sheet não fecha e abre um Alert Dialog por cima:
  - título "Descartar alterações?";
  - texto "Você tem alterações não salvas. Se sair agora, elas serão perdidas.";
  - botões "Continuar editando" (Secundário) e "Descartar" (Perigo), nesta ordem.
  - Esc ou "Continuar editando" fecham só o aviso; o Sheet continua com o que foi digitado. "Descartar" fecha os dois.
  - Salvar não dispara o aviso.
  - **O gatilho é um Button comum**, que abre o Sheet pelo controle do aviso. O gatilho próprio do Sheet abre por fora desse controle; não use os dois juntos.
- **Por cima do Sheet**, só Dialog ou Alert Dialog. Com eles abertos, Esc e clique fora agem só sobre eles.

## Responsivo

- **Abaixo de 640px o Sheet ocupa a largura toda** (decidido em 18/12/2026). De 640px em diante, vale o tamanho escolhido, com o piso de 35%.
- Rodapé no celular: botões na largura toda, empilhados, com o primário **em cima** (regra do Button). Empilhados, o Tab segue a tela: passa primeiro pelo primário, em cima, e depois pelos de baixo (decidido em 21/12/2026).
- Tabela dentro do Sheet empilha pela largura do painel, não da tela (ver ficha da Table).
- Área de toque do X: 32px no código; no celular, dentro de uma área de 44px.

## Acessibilidade

- **Título obrigatório.** É o nome do painel para o leitor de tela. Se o desenho não quer título visível, ele existe só para o leitor de tela.
- O botão de expandir vem antes do X no Tab, e o foco fica nele depois do clique. O nome muda com o estado, então o leitor de tela sabe o que o próximo clique faz.
- O X tem tooltip e nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso no painel enquanto aberto, e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte), também com o foco no X do canto e o tooltip dele aberto: um Esc só fecha o painel (corrigido em 21/12/2026).
- O Tab do último controle volta direto ao primeiro (e o Shift+Tab do primeiro, ao último), sem passar por nada fora do painel; o painel é `aria-modal="true"`, e o leitor de tela não sai dele enquanto está aberto (corrigido em 21/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Sheet na lateral direita para editar o item da linha | Sheet na esquerda ou no topo para tarefa comum |
| Cancelar, depois Salvar, alinhados à direita no rodapé | Salvar à esquerda, ou botões soltos no meio do corpo |
| Excluir (Perigo secundário) no rodapé, que abre o Alert Dialog por cima | Excluir com Perigo cheio ao lado do Salvar |
| Aviso de descarte ao fechar com alterações | Fechar no clique fora e perder o que foi digitado |
| Tamanho `2xl` para o Sheet que tem tabela | Tabela rolando de lado dentro de um Sheet `default` |
| Uma resposta só sobre o botão de expandir para o produto inteiro | Botão de expandir em "Mais filtros" ou em outra gaveta secundária |
| Página própria para o fluxo de várias etapas | Wizard dentro do Sheet |
| Alert Dialog por cima do Sheet | Sheet por cima de Sheet, ou Dialog que abre Sheet |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/sheet.tsx` (o aviso de descarte em `registry/cit/ui/unsaved-guard.tsx`).

| Peça da ficha | Componente e props |
|---|---|
| Painel, lado e tamanho | `SheetContent` com `side` (padrão `right`; `left` só para a navegação no celular; `top` e `bottom` marcados `@deprecated`, saem na próxima versão maior), `size` (padrão `default`) e `floor` (piso, padrão `true`) |
| X do canto | `showCloseButton` (padrão `true`) e `closeLabel` (padrão "Fechar") no `SheetContent` |
| Botão de expandir, padrão do produto | `SheetDefaultsProvider` na raiz do app, com `expandable` (padrão `true`) e `labels` (`expand`, `collapse`) para o idioma |
| Botão de expandir, um Sheet | `expandable` no `SheetContent`; `false` em toda gaveta secundária. `FilterPanel` e `AccessibilitySheet` já vêm sem |
| Cabeçalho que desenha o próprio X | `showCloseButton={false}` e o `SheetExpandButton` antes do X |
| Formulário | `form` no `SheetBody` |
| Cabeçalho | `SheetHeader`, com `SheetTitle` e `SheetDescription` |
| Corpo | `SheetBody`; carregando com `loading`, esqueleto em `fallback` (padrão `FormSkeleton`; `DetailSkeleton` para detalhe) e `loadingLabel` |
| Rodapé | `SheetFooter`; Excluir ou a informação de apoio vêm antes, com `className="md:me-auto"` |
| Gatilho com aviso de descarte | um `Button` com `guard.setOpen(true)` (do `useUnsavedGuard`), no lugar do `SheetTrigger` |
| Tabela no Sheet | `stackOnNarrow` da Table |

Carregando: `<SheetBody loading={carregando}>`, com o esqueleto do formulário (`FormSkeleton`) por padrão; outra forma vai em `fallback` (`DetailSkeleton` para ver o detalhe de um registro). O principal fica desabilitado até o conteúdo chegar, também quando a carga falha (decidido em 17/12/2026): `<Button disabled={!carregou}>`, com `carregou` ligado só quando os dados chegam. O `loading` do corpo desliga também na falha, para o Alert entrar, e por isso não serve de estado do principal. Erro ao salvar: o `disabled` do principal não muda (ele continua habilitado), a mensagem vai no `FieldError` do campo e num `Alert` no topo do `SheetBody` (decidido em 18/12/2026). Quando a carga termina, o `SheetBody` leva o foco ao primeiro campo do corpo, se a pessoa não apertou Tab nem clicou enquanto carregava.

```tsx
<SheetBody loading={carregando} fallback={<FormSkeleton fields={3} />}>
  <FormularioDoContato dados={dados} />
</SheetBody>
<SheetFooter>
  <Button variant="secondary">Cancelar</Button>
  <Button disabled={!carregou}>Salvar</Button>
</SheetFooter>
```

## O que muda no código

Nada pendente.
