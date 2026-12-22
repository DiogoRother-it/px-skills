# Toggle Group

**Para que serve:** alternar como o mesmo conteúdo aparece, ou filtrar uma lista entre opções que se excluem, com botões lado a lado em que um fica pressionado.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha (usa o visual do Toggle)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Alternar a exibição: lista ou grade dos chamados, dia ou semana na agenda de atendimentos | Trocar de conteúdo na mesma página (Dados, Histórico, Anexos do chamado) → **Tabs** (Guia 2) |
| Filtrar a lista entre opções que se excluem: Todos, Abertos, Fechados | Ligar um único formato ou filtro ("Só os meus") → **Toggle** (Guia 2) |
| Agrupar os Toggles de uma barra de ferramentas, como a do editor (seleção múltipla) | Escolher o valor de um campo de formulário → **Radio** (Guia 2) ou **Select** (Guia 1) |
| São poucas opções curtas, e todas cabem à vista | Executar 2 a 5 ações relacionadas (Aprovar, Reprovar) → **Button Group** (Guia 4) |
| | Escolher a ordem da lista ("Ordenar por") → **Dropdown Menu** com item de rádio, em menu de exibição |
| | Uma configuração com efeito imediato → **Switch** (Guia 2) |

**Parecidos:** Guias 2 (ligar e escolher) e 4 (ações agrupadas). **Filtrar lista nunca é aba** (ficha das Tabs): uma aba muda o que a pessoa vê; o Toggle Group muda quais itens ela vê ou como os vê. A aparência segmentada é só do Toggle Group (decisão da UX, 2026-11-26), para quem vê saber pela forma se troca de conteúdo ou filtra.

## Qual usar (Guia 2)

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | Checkbox |
| Ligar ou desligar algo com efeito imediato, sem salvar | Switch |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas | Toggle |
| Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) | **Toggle Group** |
| Trocar de conteúdo na mesma página | Tabs |
| Escolher o valor de um campo de formulário | Radio |

Não use Tabs para filtrar uma lista (use Toggle Group).

## Variantes

O que varia é o modo de escolha e a forma. A forma separada existe só como **pílulas, para filtros rápidos** (decidido em 22/12/2026). Fora disso, escolher um valor entre opções soltas é Radio (decidido em 17/12/2026).

| Formato | Identificador | Quando usar |
|---|---|---|
| Uma opção | seleção única (padrão) | **Alternar a exibição e filtrar entre opções que se excluem.** É o caso do Guia 2 |
| Várias opções | seleção múltipla | Só para juntar Toggles de uma barra de ferramentas (negrito, itálico, lista). Cada item liga e desliga sozinho |
| Segmentado | `outline`, forma `segmented` (padrão): itens colados, borda única | **O padrão do DS** para alternar a exibição (lista ou grade, dia ou semana) |
| Pílulas | `outline`, forma `pills`: pílulas soltas, de ponta redonda, com 8px entre elas | **Só para filtros rápidos** na barra acima de uma lista ou tabela ("Todos", "Minhas aprovações", "Vencidos"), de escolha única ou múltipla (decidido em 22/12/2026). Tamanho `sm` |
| Sem borda | `default` | Dentro de uma barra que já tem borda ou fundo (a barra do editor) |

**Filtros rápidos com várias escolhas ao mesmo tempo** (por exemplo, prioridade Alta e Crítica juntas, na barra acima da tabela), decisão da UX de 17/12/2026: o recomendado é o **Multi-select**, que não ocupa espaço na barra. O Toggle Group de seleção múltipla também vale, quando o PX quer as opções à vista e elas cabem na barra.

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas e filtros acima da tabela |
| Médio | 40 | `default` (padrão) | Alternar a exibição no cabeçalho da página ou da seção |

O tamanho vem do grupo e vale para todos os itens. **Sem o grande de 48px** (`lg`), como no Toggle: ficam o `sm` e o padrão (decidido em 17/12/2026).

## Especificação

**Anatomia**

| Parte | Obrigatória |
|---|---|
| 1. Grupo (`role="group"`) | Sim |
| 2. Itens, cada um com um valor próprio | Sim, de 2 a 5 (pílulas: de 2 a 7) |
| 3. Nome do grupo: `aria-label` no grupo, ou rótulo visível ligado a ele | Sim (ver "Acessibilidade") |
| 4. Ícone do item, 16px | Não. Sem rótulo, o ícone é obrigatório, com tooltip (ver "Acessibilidade") |
| 5. Rótulo do item | Não |

**Medidas por tamanho** (do item)

| Identificador | Altura | Largura mínima | Padding lateral | Gap ícone e rótulo | Ícone | Fonte |
|---|---|---|---|---|---|---|
| `sm` | 32px (`h-8`) | nenhuma (`min-w-0`) | 16px (`px-4`) | 8px (`gap-2`) | 16px (`size-4`) | 14px peso 500 |
| `default` | 40px (`h-10`) | nenhuma | 16px | 8px | 16px | 14px peso 500 |

**Item só com ícone: quadrado** (decidido em 18/12/2026), como o Button só com ícone: 40 × 40px no `default` e 32 × 32px no `sm`, com o padding lateral de 8px (`px-2`) e a largura mínima igual à altura (`min-w-10`, `min-w-8`). Leva tooltip com o nome da opção.

| Espaçamento | Cantos | Borda (`outline`) | Espaço entre itens |
|---|---|---|---|
| 0 (padrão, segmentado) | só o primeiro e o último, 8px (`rounded-md` = `--radius`); os do meio, retos | 1px em `--input`, sem dobrar entre os itens: cada item entra 1px por cima do anterior. O pressionado fica por cima dos vizinhos, com a borda `--primary` nos quatro lados, também no meio do grupo | 0 |
| Pílulas (filtros rápidos) | todos redondos (`rounded-full`) | 1px em `--input` em cada pílula, com a sombra `shadow-flat` do Toggle `outline`; a pressionada com borda `--primary` | 8px (`gap-2`), também entre as linhas |

O grupo ocupa só a largura dos itens, até a largura disponível. **No segmentado, os itens nunca quebram para a linha de baixo** (decidido em 18/12/2026); **as pílulas quebram**, com 8px entre as linhas (decidido em 22/12/2026): abaixo de 768px, o grupo que não cabe vira Select (ver "Responsivo"). Área de toque abaixo de 768px: no mínimo 44 × 44px por item, por dentro.

**Cores por variante e estado** (fundo / texto / borda): as mesmas do Toggle.

| Identificador | Solto | Hover | Pressionado | Desabilitado | Pressionado e desabilitado |
|---|---|---|---|---|---|
| `default` | transparente / herdado / sem borda | `--accent` / `--accent-foreground`, sem borda | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` | `--disabled-bg` / `--disabled-text` |
| `outline` | transparente / herdado / `--input`; no segmentado, sem sombra | `--accent` / `--accent-foreground` / `--input` (a borda não muda) | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` / `--disabled-border` | `--disabled-bg` / `--disabled-text` / `--disabled-border` |

Hover igual nas duas variantes, sem borda nova: a borda `--primary` é só do pressionado (decidido em 18/12/2026, ficha do Toggle). Foco: contorno sólido de 2px em `--ring`, afastado 2px, por cima dos vizinhos. Sem opacidade no desabilitado (decisão 18). No tema centralit, `--accent` é #f4f9ec no claro e #212f1e no escuro.

**Tipografia:** `text-label` (14/20px, peso 500). O item não quebra linha.

## Conteúdo

- **Opções paralelas:** todas do mesmo tipo e no mesmo formato ("Lista", "Grade"; "Dia", "Semana", "Mês").
- **Curtas:** uma ou duas palavras. O item não quebra linha.
- **Quantidade: de 2 a 5 itens** (decidido em 17/12/2026). **Pílulas de filtro rápido: de 2 a 7** (decidido em 22/12/2026); os outros filtros vão para o Sheet de filtros.
- **Filtro começa por "Todos"** quando há a opção de não filtrar.
- **Só com ícone** quando o ícone é conhecido (lista, grade). Cada item é um quadrado de 40px (32px no `sm`) e leva nome acessível e tooltip (ver "Acessibilidade").
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Item solto | Fundo transparente; no `outline`, borda `--input` | Opção não escolhida |
| Hover | Fundo `--accent` e texto `--accent-foreground`, nas duas variantes; a borda não muda (decidido em 18/12/2026) | Ponteiro em cima |
| Pressionado | Fundo `--accent`, texto `--accent-foreground` e borda de 1px na cor `--primary` (3:1 ou mais), como no Toggle | Opção escolhida |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18), por cima dos vizinhos | Navegando pelo teclado |
| Desabilitado | Texto em `--disabled-text` no item ou no grupo inteiro; pressionado e desabilitado, fundo `--disabled-bg`. Sem opacidade (decisão 18) | A opção não se aplica agora |

## Comportamento

- **Teclado:** Tab entra no grupo uma vez só; as setas andam entre os itens, voltando ao primeiro depois do último; Espaço ou Enter pressiona. Tab de novo sai do grupo.
- **Uma opção:** pressionar um item solta o outro. **Sempre há um item pressionado**: a lista sempre aparece de algum jeito, e o filtro sempre tem um valor ("Todos"). Clicar no item já pressionado não solta: o componente recusa a troca para o vazio.
- **Efeito imediato.** A exibição troca na hora; o filtro aplica na hora (decisão 14).
- **A escolha da exibição fica guardada** entre visitas, por tela, no navegador (decidido em 17/12/2026).
- **Filtro que vai ao servidor:** a lista mostra o carregamento dela (Skeleton, Guia 8), o grupo não.
- **Pílula que abre um menu** (por exemplo "Todas as aprovações", que deixa escolher de quem): fica logo depois do grupo, com a mesma altura, ponta redonda e as cores de pílula. A parte do rótulo liga o filtro; a seta, com nome próprio ("Escolher aprovadores"), abre um Dropdown Menu. Ligada, as duas partes ficam com o fundo `--accent` e a borda `--primary`.

## Responsivo

- No celular, área de toque de no mínimo 44 × 44px em cada item (decisão 18), a mesma do Toggle, sem mudar o desenho.
- **Pílulas que não cabem na largura** (decidido em 22/12/2026): descem para a linha de baixo, com 8px entre as linhas, e continuam à vista. Não viram Select.
- **Segmentado que não cabe na largura** (decisão da UX, 17/12/2026): abaixo de 768px, o grupo que não cabe vira **Select**, com as mesmas opções e o mesmo valor. Se couber, continua Toggle Group. **Os itens nunca quebram para a linha de baixo** (decidido em 18/12/2026). A troca por Select é de quem monta a tela, que conhece as opções e o nome do campo; o componente só garante que os itens não quebram.
- **Barra de ferramentas que não cabe** (vários Toggles num grupo com seleção múltipla, como a do Rich Text Editor): o grupo não traz um menu "Mais" pronto, por enquanto (decidido em 21/12/2026). Quem monta a tela leva os menos usados para um Dropdown Menu no fim da barra, até existir um componente de barra de ferramentas (ficha do Toggle).

## Acessibilidade

- **Nome do grupo obrigatório:** `aria-label` ("Exibição", "Situação") ou rótulo visível ligado ao grupo.
- **Cada item anuncia o estado** com `aria-pressed`: "Grade, botão de alternância, pressionado".
- **Item só com ícone:** nome acessível e tooltip com o mesmo nome, como o Button só com ícone (decisão 2; quadrado de 40px, decidido em 18/12/2026). O tooltip é obrigatório; o texto dele vira o nome acessível.
- **Estado não só pela cor.** O pressionado tem a borda de 1px em `--primary`, como no Toggle.
- Foco sempre visível, por cima da borda dos vizinhos.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Toggle Group "Todos, Abertos, Fechados" acima da lista de chamados | Abas "Todos, Abertos, Fechados" para filtrar a lista |
| Pílulas nos filtros rápidos, com a ligada em `--accent` e borda `--primary` | Pílula ligada em verde cheio, igual ao botão principal: parece uma ação |
| Segmentado para alternar lista ou grade | Pílulas para alternar a exibição |
| Lista ou grade com um sempre pressionado | Grupo em que a pessoa solta tudo e a lista fica sem modo |
| Tabs para Dados, Histórico e Anexos do chamado | Toggle Group para trocar de seção do chamado |
| Radio para a prioridade no formulário do chamado | Toggle Group como campo de formulário |
| Ícones de lista e grade com tooltip | Ícones sem nome acessível |
| Button Group para Aprovar e Reprovar | Toggle Group com ações que não ficam pressionadas |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/toggle-group.tsx`, que usa o `toggleVariants` do `registry/cit/ui/toggle.tsx`.

| Conceito da ficha | Na implementação |
|---|---|
| Grupo | `ToggleGroup` (`role="group"`), com `variant` e `size`. O `spacing` (número; padrão 0) continua aceito, marcado `@deprecated`: o segmentado é sempre colado |
| Forma | `shape`: `segmented` (padrão) ou `pills`. Em `pills` o grupo usa `gap-2`, cada item `rounded-full`, o `spacing` é ignorado e o item marca `data-shape="pills"` |
| Sempre um pressionado | Na seleção única, o grupo recusa a troca para o vazio (`eventDetails.cancel()`); o `onValueChange` não recebe `[]` |
| Guardar a exibição | `storageKey` (uma chave por tela, como `"chamados:exibicao"`): guarda a escolha no `localStorage` e a devolve na próxima visita, no modo não controlado |
| Item e seu valor | `ToggleGroupItem` com `value` |
| Tooltip do item | `tooltip` no `ToggleGroupItem`: envolve o item num `Tooltip`, como no Button e no Toggle. No item só com ícone (sem texto nos filhos), o texto do tooltip vira o `aria-label`, a menos que um explícito seja passado. O tipo não cobra o `tooltip`, porque o item não tem tamanho só de ícone |
| Item só com ícone | Sem texto nos filhos, o item fica com o `px-2` e o `min-w-10` (ou `min-w-8`) do Toggle: quadrado. Marca `data-icon-only` |
| Seleção múltipla | `multiple` no `ToggleGroup`; sem ele, seleção única |
| Volta ao primeiro depois do último | `loopFocus` (Base UI) |
| Grupo inteiro desabilitado | `disabled` no `ToggleGroup` |
| Espaço entre itens | `gap` de `--spacing` vezes o `spacing` |
| Borda que não dobra | no `outline` segmentado, cada item depois do primeiro leva `-ms-px`; o pressionado sobe com `z-[1]` e o foco com `z-10` |
| De 2 a 5 itens (pílulas: de 2 a 7) | o `ToggleGroup` conta os itens ao montar e avisa no console, só no desenvolvimento, quando passa disso |
| Realce com Tooltip | o pressionado também vale por `aria-pressed` e `aria-checked`, além do `data-pressed`: o item com `tooltip` é montado como gatilho do Tooltip e o realce não depende de qual atributo chega ao botão |
| Quebra de linha | segmentado: `flex-nowrap`, e a troca por `Select` abaixo de 768px é de quem monta a tela; pílulas: `flex-wrap` com `gap-2` |
| Área de toque | `touch-target`, vindo do Toggle |

O item com rótulo troca o `px-2` e a largura mínima do Toggle por `px-4` e `min-w-0`; o só com ícone fica com os do Toggle.

O tamanho `lg` (do Toggle) e o `spacing` estão marcados `@deprecated` e saem na próxima versão maior. A troca por `Select` abaixo de 768px fica com quem monta a tela (ver "Responsivo").

## O que muda no código

Nada pendente.
