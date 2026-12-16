# Sheet

**Para que serve:** abrir uma tarefa secundária num painel lateral, sem sair da tela: editar, filtrar, ver o detalhe de um item.
**Status:** `stable` · **Código:** `registry/cit/ui/sheet.tsx` (aviso de alterações não salvas em `registry/cit/ui/unsaved-guard.tsx`)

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

O Sheet não tem variante de cor. O que varia é o lado de onde ele entra (`side`).

| Lado | Nome no código | Quando usar |
|---|---|---|
| Direita | `right` (padrão) | **Sempre.** É o Sheet do DS (Guia 3) |
| Esquerda | `left` | **Só para navegação**: o menu da Sidebar no celular (decisão da UX, 2026-11-26) |
| Topo | `top` | **Sai do DS** (decisão da UX, 2026-11-26) |
| Base | `bottom` | **Sai do DS**: o painel de baixo do celular é o Responsive Dialog (decisão da UX, 2026-11-26) |

## Tamanhos

Largura, nos lados `right` e `left`, a partir de 640px de tela. Abaixo disso, o Sheet ocupa 75% da tela em qualquer tamanho.

| Tamanho | Largura máxima | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 320 | `sm` | Filtros, poucos campos curtos |
| Médio | 384 | padrão | Formulário de edição comum, detalhe de um item |
| Grande | 512 | `lg` | Formulário com campos lado a lado ou texto longo |
| Extra grande | 672 | `xl` | Detalhe com várias seções ou abas |
| Tabela | 60% da tela | `2xl` | Sheet que carrega uma **tabela**. É o único em porcentagem da tela, porque o que manda é quantas colunas cabem. Mais que 60% e o Sheet vira outra tela |

**Piso de largura** (`floor`): garante no mínimo 35% da tela a partir de 640px, para o Sheet não virar uma faixa estreita longe do conteúdo. **Ligado por padrão**; desligar só com motivo (decisão da UX, 2026-11-26). Com piso, o piso vence o tamanho.

A documentação antiga fala em Pequeno, Médio, Grande e Full. **Full não existe no código** e não entra: tarefa que pede a tela toda é página própria.

## Conteúdo

O Sheet tem três partes, nesta ordem:

| Parte | Nome no código | O que leva |
|---|---|---|
| Cabeçalho | `SheetHeader` | Título (`SheetTitle`), descrição opcional (`SheetDescription`) e o X de fechar no canto. Fica fixo; uma sombra embaixo separa do corpo quando o conteúdo rola por baixo |
| Corpo | `SheetBody` | O conteúdo. **É a única parte que rola** |
| Rodapé | `SheetFooter` | Os botões da tarefa. Fica fixo no fim do painel |

- **Título com o objeto da tarefa:** "Editar chamado", "Filtros", "Detalhe do contrato". Primeira letra maiúscula, o resto minúsculo.
- **Descrição** só quando ajuda a decidir: o número do item, o que acontece ao salvar. Uma linha.
- **Título longo** quebra em duas linhas; não corta com reticências.
- **Rodapé só quando há ação.** Sheet só de leitura (detalhe) não tem rodapé; fecha pelo X.
- **Rótulo do X:** "Fechar" por padrão (`closeLabel`). Ele é o tooltip e o nome acessível.

## Posição

- **Rodapé: o primário fica sempre por último, à direita.** Cancelar (Secundário), depois Salvar (Primário), o grupo alinhado à direita.
- **Excluir** no rodapé usa o **Perigo secundário** (`destructive-secondary`), à esquerda do rodapé, separado do grupo Cancelar e Salvar. Ele abre o Alert Dialog, que tem o Perigo cheio.
- Informação de apoio no rodapé (um resumo, "3 filtros ativos") vai à esquerda do grupo.
- No código, o `SheetFooter` já monta a fila à direita (a partir de 768px) e a pilha com o primário em cima (abaixo de 768px): basta pôr os botões na ordem Cancelar, Salvar. Excluir ou a informação de apoio vêm antes, com `className="md:me-auto"`.
- Um único Primário no Sheet.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Painel na lateral direita, fundo da página escurecido, página atrás sem rolagem | Depois do clique no gatilho |
| Carregando | Skeleton no corpo, com a forma do conteúdo; cabeçalho, X e rodapé já aparecem, com o botão principal desabilitado | O conteúdo vem do servidor (`SheetBody` com `loading`) |
| Vazio | Estado vazio no corpo, com título específico e a ação, se houver | O item não tem o que mostrar |
| Erro ao carregar | Alert no corpo, com "Tentar novamente" (Guia 8) | O conteúdo não carregou |
| Erro ao salvar | O Sheet **continua aberto**, o botão volta ao rótulo, mensagem no campo ou Alert no topo do corpo (Guia 8) | O servidor recusou |
| Com alterações não salvas | Ao pedir para fechar, abre o aviso de descarte (ver "Comportamento") | A pessoa mexeu e não salvou |

## Carregamento

**Abrir carregando** (o conteúdo vem do servidor):

- O corpo mostra o Skeleton com a forma do conteúdo; **cabeçalho, X e rodapé ficam** na tela desde a abertura.
- O botão principal fica **desabilitado até carregar**. Cancelar e o X continuam ativos.
- Até 300ms, o corpo fica vazio; passou disso, entra o Skeleton (padrão Loading State). O leitor de tela ouve "Carregando" uma vez.
- Se a carga falha, o Skeleton dá lugar ao Alert com "Tentar novamente" (`loading` desligado e o Alert como filho do corpo).
- No código: `<SheetBody loading={carregando}>`, com o esqueleto do formulário (`FormSkeleton`) por padrão; outra forma vai em `fallback` (`DetailSkeleton` para ver o detalhe de um registro). O principal recebe o mesmo estado: `<Button disabled={carregando}>`.

```tsx
<SheetBody loading={carregando} fallback={<FormSkeleton fields={3} />}>
  <FormularioDoContato dados={dados} />
</SheetBody>
<SheetFooter>
  <Button variant="secondary">Cancelar</Button>
  <Button disabled={carregando}>Salvar</Button>
</SheetFooter>
```

**Salvar.** O Salvar do rodapé segue o Guia 8, "Carregamento no botão":

- O botão mostra o anel e não aceita outro clique. Os outros botões que gravam ou excluem ficam bloqueados.
- **Cancelar e o X continuam ativos.**
- No sucesso: check no botão, toast, e o Sheet fecha.
- No erro: o botão volta ao rótulo e o Sheet fica aberto, com a mensagem.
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
  - **O gatilho é um Button comum** com `guard.setOpen(true)`. O `SheetTrigger` abre por fora do controle do aviso; não use os dois juntos.
- **Por cima do Sheet**, só Dialog ou Alert Dialog. Com eles abertos, Esc e clique fora agem só sobre eles.

## Responsivo

- Abaixo de 640px o Sheet ocupa 75% da largura. No celular (abaixo de 768), o Sheet ocupa a **largura toda**.
- Rodapé no celular: botões na largura toda, empilhados, com o primário **em cima** (regra do Button).
- Tabela dentro do Sheet empilha pela largura do painel, não da tela (`stackOnNarrow`, ver ficha da Table).
- Área de toque do X: 32px no código; no celular, dentro de uma área de 44px.

## Acessibilidade

- **Título obrigatório.** É o nome do painel para o leitor de tela. Se o desenho não quer título visível, ele existe só para o leitor de tela.
- O X tem tooltip e nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso no painel enquanto aberto, e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Sheet na lateral direita para editar o item da linha | Sheet na esquerda ou no topo para tarefa comum |
| Cancelar, depois Salvar, alinhados à direita no rodapé | Salvar à esquerda, ou botões soltos no meio do corpo |
| Excluir (Perigo secundário) no rodapé, que abre o Alert Dialog por cima | Excluir com Perigo cheio ao lado do Salvar |
| Aviso de descarte ao fechar com alterações | Fechar no clique fora e perder o que foi digitado |
| Tamanho `2xl` para o Sheet que tem tabela | Tabela rolando de lado dentro de um Sheet `default` |
| Página própria para o fluxo de várias etapas | Wizard dentro do Sheet |
| Alert Dialog por cima do Sheet | Sheet por cima de Sheet, ou Dialog que abre Sheet |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: larguras máximas de 320, 384, 512 e 672px e 60% da tela (`sm` a `2xl`), 75% da tela abaixo de 640px, piso de 35% da tela, ligado por padrão (`floor`). Espaço interno de 16px no cabeçalho, no corpo e no rodapé; 16px entre as partes; 8px entre título e descrição e entre os botões do rodapé, em fila à direita a partir de 768px e empilhados abaixo disso, com o primário em cima. X de 32px (`icon-sm`, variante `secondary`), a 16px do topo e da direita. Título em peso 600; descrição de 14px na cor `muted-foreground`. Sombra `shadow-header-bottom` sob o cabeçalho. Fundo escurecido em `--overlay-scrim` (preto a 50%). Camada `--z-overlay`. Abre em `--duration-slower` (500ms) com `ease-enter` e fecha em `--duration-slow` (300ms) com `ease-exit`, deslocando 40px.

## O que muda no código

Diferenças entre esta ficha e o código ou a documentação atual:
- **Carregando o conteúdo:** ao abrir carregando, o foco vai para o Cancelar do rodapé, o primeiro botão que dá para usar, porque o corpo ainda não tem campo; quando o conteúdo chega, o foco não vai para o primeiro campo. *Espera decisão: mover o foco para o primeiro campo quando a carga termina.*
- **Principal no erro ao carregar:** o código não liga nada sozinho; quem monta decide se o principal continua desabilitado. *Espera decisão: o principal fica desabilitado enquanto o erro está na tela.*
- **Largura no celular:** o código usa 640px (`sm`) como corte e 75% de largura abaixo dele. O DS diz que celular é abaixo de 768. Proposta: largura toda abaixo de 768.
- **Lados:** o código tem `top`, `right`, `bottom` e `left`. O DS usa só a direita. Os outros ficam até a UX decidir.

Das decisões da UX de 2026-11-26:
- Tirar `top` e `bottom`; `left` só para a navegação no celular.
