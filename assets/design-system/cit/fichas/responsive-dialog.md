# Responsive Dialog

**Para que serve:** abrir a mesma tarefa curta do Dialog em qualquer tela: no computador é o Dialog centralizado; no celular vira um painel que sobe da base da tela.
**Status:** `beta` (0.0.0), "comportamento de sheet no mobile a validar" · **Código:** `registry/cit/ui/responsive-dialog.tsx` (usa `dialog.tsx`, `sheet.tsx` e o `useIsMobile` de `registry/cit/hooks/use-mobile.ts`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A tarefa é de Dialog (curta, pede foco total) e a tela roda no celular: informar o motivo da reabertura de um chamado | A tela só existe no computador → **Dialog** (Guia 3) |
| Todo Dialog com formulário, em produto que roda no celular | A tarefa depende do contexto que fica atrás (a linha, a lista) → **Sheet** (Guia 3) |
| Conteúdo que no celular fica apertado num Popover | É confirmar uma ação destrutiva ou irreversível → **Alert Dialog** (Guia 3) |
| | É um fluxo longo, com várias etapas → **Página própria** (Guia 3) |
| | É navegação no celular → **Sheet** `left` (menu da Sidebar) |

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

**O painel de baixo do celular é sempre o Responsive Dialog.** O Sheet `bottom` saiu do DS como uso direto (decisão da UX, 2026-11-26) e fica só como peça interna deste componente.

## Anatomia

As partes têm os nomes do Dialog com o prefixo `ResponsiveDialog`. Cada uma vira a peça do Dialog no computador e a do Sheet no celular.

| Parte | Nome no código | No computador | No celular | Obrigatória |
|---|---|---|---|---|
| Raiz | `ResponsiveDialog` | `Dialog` | `Sheet` | Sim |
| Gatilho | `ResponsiveDialogTrigger` | `DialogTrigger` | `SheetTrigger` | Não (pode abrir pelo estado) |
| Painel | `ResponsiveDialogContent` | `DialogContent` | `SheetContent side="bottom"` | Sim |
| Cabeçalho | `ResponsiveDialogHeader`, com `ResponsiveDialogTitle` e `ResponsiveDialogDescription` | `DialogHeader` | `SheetHeader` | Título sim; descrição não |
| Corpo | `ResponsiveDialogBody` | `DialogBody` | `SheetBody` | Sim. **É a única parte que rola** |
| Rodapé | `ResponsiveDialogFooter` | `DialogFooter` | `SheetFooter` | Quando há ação. O botão Fechar do rodapé (`showCloseButton`, `closeLabel`) vale nas duas formas |
| Fechar | `ResponsiveDialogClose` | `DialogClose` | `SheetClose` | Não |

## Tamanhos

No computador, os do Dialog: pequeno (`sm`), padrão e grande (`lg`), com as mesmas regras de escolha. O `fullscreen` é só para visualizar documento ou imagem (decisão da UX, 2026-11-26) e não é caso de Responsive Dialog.

No celular, um só: largura toda, altura do conteúdo até 90% da tela.

## Conteúdo

As regras do Dialog valem inteiras: título com o objeto da tarefa ("Motivo da reabertura"), descrição só quando ajuda a decidir, primário com o verbo ("Reabrir chamado"), rodapé só quando há ação, sem etapas.

- **Pense no celular primeiro:** o conteúdo precisa caber em 90% da altura sem virar rolagem longa. Formulário com mais de uma tela de rolagem no celular é sinal de página própria.
- **Campos numa coluna.** Campos lado a lado do tamanho `lg` empilham no celular.

## Estados

Os do Dialog: fechado, aberto, carregando, erro ao carregar, erro ao salvar, com alterações não salvas. No celular, "aberto" é o painel encostado na base, com o fundo da tela escurecido.

## Comportamento

- **Computador:** igual ao Dialog. Abre com fade e leve zoom, centralizado; fecha pelo X, Esc, clique fora e Cancelar.
- **Celular (abaixo de 768):** o painel sobe da base da tela. Fecha pelo X, Esc, clique fora (no fundo escurecido) e Cancelar.
- **Arrastar o painel para baixo para fechar:** o código não tem. A decidir pela UX.
- **Foco:** preso no painel enquanto aberto; volta ao gatilho ao fechar. Igual nas duas formas.
- **Estado de aberto controlado** (`open` e `onOpenChange`) é obrigatório, como o comentário do código avisa. Ao cruzar 768px (girar o tablet, redimensionar a janela), a raiz troca de Dialog para Sheet e remonta; o estado de aberto e o que foi digitado precisam morar fora dele.
- **Aviso de descarte:** no computador, segue o Dialog (o aviso substitui o Dialog, Guia 3). No celular, o painel é um Sheet e o aviso abre por cima dele (ficha do Unsaved Guard).
- **Carregamento no rodapé:** Guia 8, como no Dialog.

## Responsivo

É o ponto do componente:

| Tela | Forma |
|---|---|
| A partir de 768 | Dialog centralizado, no tamanho escolhido |
| Abaixo de 768 | Painel de baixo, largura toda, cantos de cima arredondados, até 90% da altura, corpo rolando |

- **Rodapé no celular:** botões na largura toda, empilhados, com o primário **em cima** (regra do Button).
- Área de toque do X e dos botões: no mínimo 44px no celular.
- O painel respeita a barra do sistema na base do celular: A decidir pela UX junto com a validação do `beta`.

## Acessibilidade

- **Título obrigatório** nas duas formas. É o nome do painel para o leitor de tela.
- O X tem nome acessível ("Fechar"). Não tire o X, mesmo com Cancelar no rodapé.
- Foco preso enquanto aberto e devolvido ao gatilho ao fechar.
- Esc sempre fecha (ou abre o aviso de descarte).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Responsive Dialog para o motivo da reabertura do chamado, num produto que roda no celular | Dialog centralizado espremido numa tela de 360px |
| Estado de aberto controlado, fora do componente | Responsive Dialog sem `open`, que fecha sozinho ao girar o tablet |
| Formulário curto, numa coluna | Formulário de cadastro inteiro num painel que rola três telas |
| Primário em cima, na largura toda, no celular | Primário escondido embaixo do Cancelar |
| Sheet pela direita para editar o item da linha | Responsive Dialog para edição que depende da lista atrás |
| Responsive Dialog para o painel de baixo | Sheet `bottom` montado direto na tela |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit, nas duas larguras (acima e abaixo de 768).

Do código, hoje: no computador, as medidas do Dialog (larguras de 320, 512 e 768px, padding de 24px, raio de 12px, ver ficha do Dialog). No celular, painel do Sheet `bottom`: largura toda, altura até 90% da tela (`90dvh`), cantos de cima `rounded-t-lg` (12px no tema centralit, igual à decisão 8), borda de 1px em cima, espaço interno de 16px no cabeçalho, no corpo e no rodapé, 8px entre os botões do rodapé, X de 32px (`icon-sm`). Entra deslizando 40px de baixo para cima. Corte em 768px (`useIsMobile`, lido já na primeira renderização, sem piscar o Dialog antes do painel). No celular, o painel recebe os mesmos props do `ResponsiveDialogContent` (`showCloseButton`, `closeLabel` e os do Base UI), menos o `size`, que não se aplica.

## O que muda no código

- **Sheet `bottom`:** fica só como implementação interna. Tirar da lista de lados de uso direto do Sheet sem quebrar este componente.
- **Cabeçalho diferente nas duas formas:** no celular o cabeçalho é o do Sheet (16px de espaço interno, sombra embaixo quando rola); no computador, o do Dialog (24px, sem sombra). A ficha do Dialog já propõe a mesma sombra. *Espera decisão: sombra do cabeçalho do Dialog.*
- **Status `beta`:** validar o comportamento no celular (rodapé, teclado virtual cobrindo campos, barra do sistema) antes de tornar padrão. *Espera decisão: validação do `beta` no celular.*
