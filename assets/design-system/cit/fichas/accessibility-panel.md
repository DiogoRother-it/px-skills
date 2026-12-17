# Accessibility Panel

**Para que serve:** uma entrada no menu da conta do cabeçalho global que abre um painel com preferências visuais (tamanho do texto, contraste, movimento, espaçamento, links, foco) guardadas no navegador e aplicadas pelos tokens do tema.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha · **Tema:** `registry/cit/theme/accessibility.css`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| No menu da conta do cabeçalho global (decidido em 17/12/2026) | Tema claro e escuro, idioma → itens próprios do **menu da conta**, fora do painel (ficha do Cabeçalho global) |
| | Configuração do produto → página de configurações |

## Variantes

Nenhuma. O produto escolhe quais preferências aparecem; o padrão é tudo o que o tema cumpre sem token novo (sem a fonte para dislexia).

## Especificação

**Anatomia**

| Parte | O que é | Obrigatória |
|---|---|---|
| 1. Botão | Button Fantasma, tamanho `icon` (40px), com o ícone `accessibility` de 20px e Tooltip "Acessibilidade" | Sim |
| 2. Painel | Popover alinhado ao fim do botão, com título e descrição | Sim |
| 3. Tamanho do texto | Toggle Group `outline`: Padrão, Grande, Maior | Sim |
| 4. Preferências | um Switch por preferência, com rótulo e dica | Sim |
| 5. Restaurar padrão | Button Fantasma `sm` no pé, à direita | Sim |

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Botão | 40px | tamanho `icon` do Button |
| Ícone | 20px | `size-5` |
| Largura do painel | 320px, no máximo a largura da tela menos 32px | `w-80`, `max-w-[calc(100vw-2rem)]` |
| Altura do painel | no máximo o espaço disponível, com rolagem | `max-h-(--available-height)`, `overflow-y-auto` |
| Espaço interno do painel | 16px | `p-4` do Popover |
| Distância do painel ao botão | 4px | o padrão do Popover |
| Espaço entre os blocos | 16px | `gap-4` |
| Espaço entre o rótulo do tamanho e o Toggle Group | 8px | `gap-2` |
| Espaço entre as preferências | 8px, e 4px em cima e embaixo de cada uma | `gap-2`, `py-1` |
| Espaço entre o texto e o Switch | 16px | `gap-4` |
| Pé | linha em cima e 8px de espaço | `border-t pt-2` |
| Raio do painel | 8px | `rounded-md` do Popover |

**Cores**

| Peça | Token |
|---|---|
| Painel | fundo `popover`, texto `popover-foreground`, borda `border`, sombra `--shadow-priority` (do Popover) |
| Descrição do painel e dica de cada preferência | `muted-foreground` |
| Linha do pé | `border` |
| Botão, Toggle Group e Switch | os da ficha de cada um |

**Tipografia**

| Peça | Estilo |
|---|---|
| Título do painel | 14px, peso 500: `text-label` (no código `text-sm font-medium`) |
| Descrição do painel | `text-body` (14/20px), no código `text-sm` |
| Rótulo do tamanho do texto e de cada preferência | `text-label` (no código `text-sm font-medium`) |
| Dica de cada preferência | `text-body-sm` (12/16px), no código `text-xs` |

## O que o tema cumpre

Cada escolha vira um atributo no `<html>` e o `accessibility.css` aplica pelos tokens:

| Preferência | Atributo | Como o tema cumpre | Situação |
|---|---|---|---|
| Tamanho do texto | `data-a11y-text="lg"` ou `"xl"` | Fonte da raiz em 112,5% ou 125%; como tudo é em rem, a página cresce inteira, como o zoom. Os degraus são esses dois (decidido em 17/12/2026) | Cumpre |
| Contraste alto | `data-a11y-contrast="high"` | `--muted-foreground` vira `--foreground` e `--border` vira `--input` (3:1) | Cumpre em parte: a paleta de alto contraste (Primário, status, link a 7:1) fica para depois (decidido em 17/12/2026) |
| Reduzir movimento | `data-a11y-motion="reduce"` | Animações e transições terminam na hora; o Page Toc salta sem rolagem suave | Cumpre. As classes `motion-reduce:` e o check do Button seguem só a configuração do sistema |
| Espaçamento de texto | `data-a11y-spacing="wide"` | Entrelinha 1,5, letras 0,12 e palavras 0,16 (WCAG 1.4.12) | Cumpre, sem o espaço entre parágrafos |
| Sublinhar links | `data-a11y-links="underline"` | Todo `<a href>` sublinhado, menos o Button que é link | Cumpre |
| Foco reforçado | `data-a11y-focus="strong"` | `--focus-ring-width` passa de 2px para 4px | Cumpre (token da decisão 18) |
| Fonte para dislexia | `data-a11y-font="dyslexia"` | Usa `--font-dyslexia`, com a fonte Atkinson Hyperlegible. A fonte fica fora do pacote e só é carregada quando a preferência é ligada (decidido em 17/12/2026) | **Depende de token novo**; fora do padrão |
| Cursor grande | | Não entra; no lugar dele fica o foco reforçado (decidido em 17/12/2026) | Não se aplica |

## Conteúdo

- Rótulo curto com dica de uma linha ("Reduzir movimento" e "Sem animações e transições").
- Todos os textos configuráveis, em pt-BR por padrão.

## Estados

O botão segue o Button Fantasma. O painel não tem estado próprio; cada Switch muda na hora (efeito imediato, sem "Salvar": ficha do Switch).

## Comportamento

- Cada escolha vale na hora, fica guardada só no navegador (armazenamento local, localStorage, chave `cit-a11y`), e não na conta, e passa para as outras abas abertas (decidido em 17/12/2026).
- Para a página não abrir sem as preferências e mudar em seguida, a casca aplica as preferências guardadas antes de montar a tela.
- "Restaurar padrão" volta tudo ao padrão.
- Esc fecha o painel e devolve o foco ao botão.
- Um painel aberto por vez no cabeçalho (ficha do Cabeçalho global).

## Responsivo

- Painel de 320px, no máximo a largura da tela menos 32px, com rolagem quando não cabe na altura.

## Acessibilidade

- Botão só com ícone com Tooltip e nome ("Acessibilidade", decisão 2).
- Cada Switch tem o rótulo e a dica ligados (`aria-labelledby` e `aria-describedby`); o Toggle Group tem o rótulo "Tamanho do texto".

## Implementação React (@cit)

Arquivo: `registry/cit/ui/accessibility-panel.tsx`, com `registry/cit/theme/accessibility.css`.

- `AccessibilityPanel`: props `features` (o que aparece; padrão `DEFAULT_ACCESSIBILITY_FEATURES`, sem `dyslexiaFont`), `labels` (os textos, padrão `DEFAULT_ACCESSIBILITY_PANEL_LABELS`), `className` (do botão) e `align` (padrão `end`).
- `useAccessibilityPreferences()`: devolve `preferences`, `setPreference` e `reset`; todas as instâncias e abas ficam iguais.
- `applyStoredAccessibilityPreferences()`: a casca chama antes de montar o app (no `main.tsx`). `applyAccessibilityPreferences(prefs)` escreve os atributos no `<html>`.
- A chave do armazenamento é `ACCESSIBILITY_STORAGE_KEY` (`cit-a11y`).

## O que muda no código

- Componente e CSS novos (decisão 20). O `accessibility.css` vai com o item e é importado depois do `brands.css`.
- **Lugar:** o componente é um botão próprio para o cabeçalho global. Passa a abrir pelo menu da conta.
- **Fonte para dislexia:** definir `--font-dyslexia` com a Atkinson Hyperlegible, fora do pacote, carregada só quando a preferência é ligada.
