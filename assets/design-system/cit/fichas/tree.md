# Tree

**Para que serve:** navegar e escolher um item numa hierarquia (pastas, categorias, organograma), pelo mouse ou pelo teclado de árvore, com seleção simples ou múltipla.
**Status:** `beta` · **Código:** `registry/cit/ui/tree.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Escolher a categoria de um chamado numa árvore de três níveis | A lista tem um nível só → **Select**, **Combobox** ou **Radio Group** (Guia 1) |
| Navegar por pastas de documentos ou por um organograma | São telas do produto → **cabeçalho global** e **Navigation Menu** (decisão de 14/12: sem menu lateral) |
| Marcar várias pessoas ou unidades de uma estrutura (seleção múltipla) | São registros com vários campos para comparar → **Table** |
| | São blocos de conteúdo que abrem e fecham → **Accordion** ou **Collapsible** (Guia 7) |

**Parecidos:** Guia 1 (escolher valores), Guia 7 (abrir e fechar conteúdo). A Sidebar continua no @cit para casos específicos, mas não é a navegação de produto; a árvore escolhe dados, não leva a telas.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Árvore | `Tree` (`role="tree"`) | Sim |
| Item | cada `TreeNode` de `items` (`role="treeitem"`) | Sim |
| Seta de abrir e fechar | desenhada pelo componente quando o item tem filhos | Só em item com filhos |
| Caixa de marcar | desenhada na seleção múltipla | Só na múltipla |
| Ícone | `icon` do item, 16px | Não |

Os itens vêm por dados (`items`, com `children`). Só os visíveis são desenhados, em lista plana, com o nível, a posição e o total de irmãos ditos ao leitor de tela.

## Variantes

| Variante | Prop | Quando usar |
|---|---|---|
| Seleção simples (padrão) | `selectionMode="single"` | Escolher um item: a categoria, a pasta de destino |
| Seleção múltipla | `selectionMode="multiple"` | Marcar vários: pessoas de um organograma, unidades |

Sem tamanhos. Linha de 32px no computador e 44px no celular.

## Conteúdo

- Rótulo curto, primeira letra maiúscula, sem ponto final.
- Ícone opcional e decorativo (pasta, pessoa). Ou todos os itens do mesmo nível têm ícone, ou nenhum.
- Recuo de 24px por nível.
- Item desabilitado continua visível e alcançável pelo teclado, mas não pode ser escolhido.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Texto `foreground` | Sempre |
| Hover | Fundo `muted` | Ponteiro em cima |
| Foco | Contorno de 2px na cor `--ring`, afastado 2px (decisão 18), só na linha | Navegando pelo teclado |
| Escolhido (simples) | Fundo `accent`, texto `accent-foreground` em peso 500 | Item escolhido |
| Marcado (múltipla) | Caixa no Primário com o check | Item marcado |
| Aberto | Seta virada para baixo e filhos à vista | Item com filhos aberto |
| Desabilitado | Texto `--disabled-text`, caixa em `--disabled-fill` (decisão 18), sem hover | `disabled` no item |

## Comportamento e teclado

O teclado segue o padrão de árvore do WAI-ARIA. Um só item fica na ordem do Tab; dentro da árvore, andam as setas.

| Tecla | Faz |
|---|---|
| ↓ e ↑ | Próximo e anterior visível |
| → | Abre o item fechado; no aberto, vai ao primeiro filho |
| ← | Fecha o item aberto; no filho, volta ao pai |
| Home e End | Primeiro e último visível |
| Enter e Espaço | Escolhem o item (na múltipla, marcam e desmarcam) |
| `*` | Abre todos os irmãos do item |
| Letras | Vão ao próximo item visível que começa com o que foi digitado |
| Ctrl+A ou Cmd+A | Na múltipla, marca todos os visíveis |

- Clique na linha: escolhe (ou marca). Clique na seta: abre ou fecha, sem escolher.
- Escolher **não** acompanha o foco: andar com as setas só move o foco; a escolha é por Enter, Espaço ou clique.
- A seta gira com animação; com movimento reduzido, não anima.

## Responsivo

- Linha de 44px de altura abaixo de 768px (área de toque, decisão 18).
- A árvore ocupa a largura de onde está; texto longo corta com reticências.

## Acessibilidade

- `role="tree"` com nome (`aria-label` ou `aria-labelledby`); itens com `aria-level`, `aria-setsize`, `aria-posinset`, `aria-expanded` (só com filhos) e `aria-selected`.
- Na múltipla, `aria-multiselectable` na árvore. A caixa de marcar é só desenho: o estado é o `aria-selected` da linha.
- Desabilitado com `aria-disabled`, e continua alcançável.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Árvore para escolher a categoria de três níveis | Árvore como menu de telas do produto |
| Nome da árvore ("Categorias") | Árvore sem nome para o leitor de tela |
| Item indisponível desabilitado, com o motivo por perto | Item indisponível escondido sem explicação |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: linha de 32px (44px abaixo de 768px), texto de 14px, 8px entre seta, caixa, ícone e texto, recuo de 24px por nível, seta e ícone de 16px, 4px entre linhas.

## A decidir pela UX

- Na múltipla, marcar o pai marca os filhos (com o estado "alguns" no pai)? Hoje cada item é independente.
- Na simples, a escolha acompanha o foco das setas? Hoje não acompanha.
- Filhos que carregam do servidor ao abrir: o carregando e o erro dentro da árvore.
- Árvore com busca (filtrar e abrir até o item achado).
- Se o estado aberto fica guardado entre visitas.

## O que muda no código

- Componente novo (decisão 20). Faltam os pontos "A decidir pela UX" acima.
