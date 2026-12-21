# Responsive Dialog

**Para que serve:** abrir a mesma tarefa curta do Dialog em qualquer tela: no computador é o Dialog centralizado; no celular vira um painel que sobe da base da tela.
**Status:** `beta` (0.0.0), "comportamento de sheet no mobile a validar" · **Implementação de referência:** React (@cit), no fim da ficha (usa o Dialog e o Sheet)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tarefa é de Dialog (curta, pede foco total) e a tela roda no celular: informar o motivo da reabertura de um chamado | A tela só existe no computador → **Dialog** (Guia 3) |
| Todo Dialog com formulário, em produto que roda no celular | A tarefa depende do contexto que fica atrás (a linha, a lista) → **Sheet** (Guia 3) |
| Conteúdo que no celular fica apertado num Popover | É confirmar uma ação destrutiva ou irreversível → **Alert Dialog** (Guia 3) |
| | É um fluxo longo, com várias etapas → **Página própria** (Guia 3) |
| | É navegação no celular → **Sheet** pela esquerda (menu da Sidebar) |

**Parecidos:** Guia 3 (sobreposições). O Responsive Dialog **não é outro componente de uso**: é o Dialog que sabe virar painel. Todas as regras de conteúdo, rodapé, carregamento e aviso de descarte são as da ficha do Dialog. Esta ficha diz só o que muda.

## Qual usar (Guia 3)

| Situação | Use |
|---|---|
| Tarefa secundária sem sair da tela: editar, filtrar, ver detalhe | Sheet (lateral direita) |
| Tarefa curta que pede foco total | Dialog (tamanho sm, padrão ou lg) |
| Visualizar um documento, imagem ou anexo grande, sem formulário | Dialog `fullscreen` |
| Dialog que precisa funcionar no celular | **Responsive Dialog** (vira painel de baixo) |
| Confirmar ação destrutiva ou irreversível | Alert Dialog (não fecha clicando fora) |
| Conteúdo ou ação rápida ancorada num elemento | Popover |
| Explicar um elemento, sem interação | Tooltip |
| Fluxo longo, várias etapas | Página própria |

**O painel de baixo do celular é sempre o Responsive Dialog.** O Sheet pela base (`bottom`) saiu do DS como uso direto (decisão da UX, 2026-11-26) e fica só como peça interna deste componente.

## Tamanhos

No computador, os do Dialog: pequeno (`sm`), padrão e grande (`lg`), com as mesmas regras de escolha. O `fullscreen` é só para visualizar documento ou imagem (decisão da UX, 2026-11-26) e não é caso de Responsive Dialog.

No celular, um só: largura toda, altura do conteúdo até 90% da tela.

## Especificação

**Anatomia**

As partes são as do Dialog. Cada uma vira a peça do Dialog no computador e a do Sheet pela base no celular.

| Parte | No computador | No celular | Obrigatória |
|---|---|---|---|
| 1. Raiz | Dialog | Sheet | Sim |
| 2. Gatilho | gatilho do Dialog | gatilho do Sheet | Não (pode abrir pelo estado) |
| 3. Painel | painel do Dialog | painel do Sheet pela base | Sim |
| 4. Cabeçalho, com título e descrição | cabeçalho do Dialog | cabeçalho do Sheet | Título sim; descrição não |
| 5. Corpo | corpo do Dialog | corpo do Sheet | Sim. **É a única parte que rola** |
| 6. Rodapé | rodapé do Dialog | rodapé do Sheet | Quando há ação. O botão Fechar do rodapé vale nas duas formas |
| 7. Fechar | fechar do Dialog | fechar do Sheet | Não |

**Medidas**

A partir de 768px: as do Dialog (larguras de 320, 512 e 768px, padding de 24px, raio de 12px; ver a ficha do Dialog).

Abaixo de 768px:

| Parte | Medida | Origem no código |
|---|---|---|
| Painel | largura toda; altura do conteúdo até 90% da tela; cantos de cima com raio 12px (decisão 8); borda de 1px em cima; 16px entre cabeçalho, corpo e rodapé | `inset-x-0 bottom-0`, `max-h-[90dvh]`, `rounded-t-lg` (`--radius` mais 4px), `border-t`, `gap-4` |
| Cabeçalho | 16px de espaço interno, 8px entre título e descrição | `p-4`, `gap-2` |
| Corpo | 16px de espaço interno | `p-4` |
| Rodapé | 16px de espaço interno, 8px entre os botões; empilhados, com o primário em cima e primeiro no Tab | `p-4`, `gap-2`, `flex-col` |
| X | 32 × 32px, ícone de 16px, a 16px do topo e do fim | Button `icon-sm`, `top-4 end-4` |

**Cores:** as do Dialog no computador e as do Sheet no celular (fundo `--background`, borda `--border`, sombra `--shadow-modal`, fundo da tela `--overlay-scrim`). No celular, o cabeçalho tem a sombra `--shadow-header-bottom`.

**Tipografia:** as do Dialog no computador (título em `text-title-3`, descrição em `text-body`) e as do Sheet no celular (título em 16/24px, peso 600, herdado da página (decidido em 21/12/2026); descrição em `text-body`).

**Movimento:** no computador, o do Dialog. No celular, o painel entra deslizando 40px de baixo para cima, em `--duration-slower` (500ms) na entrada e `--duration-slow` (300ms) na saída, com `--ease-enter` e `--ease-exit`.

**Corte:** 768px. A forma é escolhida já na primeira renderização, sem piscar o Dialog antes do painel.

## Conteúdo

As regras do Dialog valem inteiras: título com o objeto da tarefa ("Motivo da reabertura"), descrição só quando ajuda a decidir, primário com o verbo ("Reabrir chamado"), rodapé só quando há ação, sem etapas.

- **Pense no celular primeiro:** o conteúdo precisa caber em 90% da altura sem virar rolagem longa. Formulário com mais de uma tela de rolagem no celular é sinal de página própria.
- **Campos numa coluna.** Campos lado a lado do tamanho `lg` empilham no celular.

## Estados

Os do Dialog: fechado, aberto, carregando, erro ao carregar, erro ao salvar, com alterações não salvas. No erro ao salvar, o primário continua habilitado e a mensagem aparece no campo e no topo do corpo, como no Dialog (decidido em 18/12/2026). No celular, "aberto" é o painel encostado na base, com o fundo da tela escurecido.

## Comportamento

- **Computador:** igual ao Dialog. Abre com fade e leve zoom, centralizado; fecha pelo X, Esc, clique fora e Cancelar.
- **Celular (abaixo de 768):** o painel sobe da base da tela. Fecha pelo X, Esc, clique fora (no fundo escurecido) e Cancelar.
- **Arrastar o painel para baixo fecha**, no celular, como o X e o Cancelar (decidido em 17/12/2026). O arraste começa pelo cabeçalho e o painel acompanha o dedo. **Soltar depois de 25% da altura do painel fecha**; antes disso, o painel volta ao lugar (decidido em 18/12/2026).
- **Foco:** preso no painel enquanto aberto; volta ao gatilho ao fechar. Igual nas duas formas.
- **Estado de aberto controlado pela tela** é obrigatório. Ao cruzar 768px (girar o tablet, redimensionar a janela), a raiz troca de Dialog para Sheet e remonta; o estado de aberto e o que foi digitado precisam morar fora dele.
- **Aviso de descarte:** no computador, segue o Dialog (o aviso substitui o Dialog, Guia 3). No celular, o painel é um Sheet e o aviso abre por cima dele (ficha do Unsaved Guard).
- **Carregamento no rodapé:** Guia 8, como no Dialog.

## Responsivo

É o ponto do componente:

| Tela | Forma |
|---|---|
| A partir de 768 | Dialog centralizado, no tamanho escolhido |
| Abaixo de 768 | Painel de baixo, largura toda, cantos de cima arredondados, até 90% da altura, corpo rolando |

- **Rodapé no celular:** botões na largura toda, empilhados, com o primário **em cima** (regra do Button). Empilhados, o Tab segue a tela: passa primeiro pelo primário, em cima, e depois pelos de baixo (decidido em 21/12/2026).
- Área de toque do X e dos botões: no mínimo 44px no celular.
- **O painel respeita a área segura do celular:** o rodapé fica acima da barra do sistema na base da tela (decidido em 17/12/2026).

## Acessibilidade

- **Título obrigatório** nas duas formas. É o nome do painel para o leitor de tela.
- O X tem nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso enquanto aberto e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte), também com o foco no X do canto e o tooltip dele aberto: um Esc só fecha o painel (corrigido em 21/12/2026).
- O Tab do último controle volta direto ao primeiro (e o Shift+Tab do primeiro, ao último), sem passar por nada fora do painel; o painel é `aria-modal="true"`, e o leitor de tela não sai dele enquanto está aberto (corrigido em 21/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Responsive Dialog para o motivo da reabertura do chamado, num produto que roda no celular | Dialog centralizado espremido numa tela de 360px |
| Estado de aberto controlado, fora do componente | Responsive Dialog sem estado de aberto controlado, que fecha sozinho ao girar o tablet |
| Formulário curto, numa coluna | Formulário de cadastro inteiro num painel que rola três telas |
| Primário em cima, na largura toda, no celular | Primário escondido embaixo do Cancelar |
| Sheet pela direita para editar o item da linha | Responsive Dialog para edição que depende da lista atrás |
| Responsive Dialog para o painel de baixo | Sheet pela base montado direto na tela |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/responsive-dialog.tsx`. Usa `registry/cit/ui/dialog.tsx`, `registry/cit/ui/sheet.tsx` e o `useIsMobile` de `registry/cit/hooks/use-mobile.ts` (corte em 768px, lido já na primeira renderização).

| Parte | Componente | No computador | No celular |
|---|---|---|---|
| Raiz | `ResponsiveDialog` | `Dialog` | `Sheet` |
| Gatilho | `ResponsiveDialogTrigger` | `DialogTrigger` | `SheetTrigger` |
| Painel | `ResponsiveDialogContent` | `DialogContent` | `SheetContent side="bottom"`, com `max-h-[90dvh] rounded-t-lg` |
| Cabeçalho | `ResponsiveDialogHeader`, com `ResponsiveDialogTitle` e `ResponsiveDialogDescription` | `DialogHeader` | `SheetHeader` |
| Corpo | `ResponsiveDialogBody` | `DialogBody` | `SheetBody` |
| Rodapé | `ResponsiveDialogFooter` (`showCloseButton`, `closeLabel`) | `DialogFooter` | `SheetFooter` |
| Fechar | `ResponsiveDialogClose` | `DialogClose` | `SheetClose` |

- **Use o modo controlado** (`open` e `onOpenChange`): ao cruzar 768px, a raiz troca de `Dialog` para `Sheet` e remonta.
- No celular, o painel recebe as mesmas props do `ResponsiveDialogContent` (`showCloseButton`, `closeLabel` e as do Base UI), menos o `size`, que não se aplica.
- **Arrastar para fechar (celular):** o arraste começa pelo cabeçalho (fora dos botões e campos), o painel acompanha o dedo, e soltar depois de um quarto da altura do painel fecha pelo `onOpenChange` de quem monta; antes disso, volta ao lugar. O `ResponsiveDialog` usa o `actionsRef` do Base UI para fechar (o `actionsRef` de quem monta continua valendo).
- **Área segura (celular):** o `ResponsiveDialogFooter` soma `env(safe-area-inset-bottom)` aos 16px de baixo.
- **Sombra do cabeçalho:** nas duas formas, quando o corpo rola (no computador, pelo `data-scrolled` do `DialogBody`).
- O Sheet `bottom` fica só por dentro deste componente: no `SheetContent`, `top` e `bottom` estão `@deprecated`.

## O que muda no código

- **Status `beta`:** validar o comportamento no celular (rodapé, teclado virtual cobrindo campos, barra do sistema) antes de tornar padrão. *Validação pendente com um produto real, não é decisão da UX.*
