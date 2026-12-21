# Accessibility Panel

**Para que serve:** uma entrada no menu da conta do cabeçalho global que abre um Sheet pela direita com preferências visuais (tamanho do texto, contraste, movimento, espaçamento, links, foco) guardadas no navegador e aplicadas pelos tokens do tema.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha · **Tema:** `registry/cit/theme/accessibility.css`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| No menu da conta do cabeçalho global (decidido em 17/12/2026), item "Acessibilidade", que abre o painel num **Sheet pela direita** (decidido em 18/12/2026) | Tema claro e escuro, idioma → itens próprios do **menu da conta**, fora do painel (ficha do Cabeçalho global) |
| | Um botão próprio de acessibilidade na barra do cabeçalho → o item do **menu da conta** |
| | Configuração do produto → página de configurações |

## Variantes

Nenhuma. O produto escolhe quais preferências aparecem; o padrão é tudo o que o tema cumpre sem token novo (sem a fonte para dislexia).

## Especificação

**Anatomia**

| Parte | O que é | Obrigatória |
|---|---|---|
| 1. Entrada | Item "Acessibilidade" do menu da conta (ficha do Cabeçalho global) | Sim |
| 2. Painel | Sheet pela direita, tamanho `sm`, com título, descrição e o X (decidido em 18/12/2026) | Sim |
| 3. Tamanho do texto | Toggle Group `outline`: Padrão, Grande, Maior | Sim |
| 4. Preferências | um Switch por preferência, com rótulo e dica | Sim |
| 5. Restaurar padrão | Button Fantasma no rodapé do Sheet, à direita | Sim |

**Medidas**

| Item | Valor | Origem |
|---|---|---|
| Largura do painel | 320px a partir de 640px de tela (com o piso de 35% da tela do Sheet); largura toda abaixo de 640px | tamanho `sm` do Sheet |
| Altura do painel | a tela toda; só o corpo rola | as do Sheet |
| Espaço interno do cabeçalho, do corpo e do rodapé | 16px | `p-4` do Sheet |
| Espaço entre os blocos do corpo | 16px | `gap-4` |
| Espaço entre o rótulo do tamanho e o Toggle Group | 8px | `gap-2` |
| Espaço entre as preferências | 8px, e 4px em cima e embaixo de cada uma | `gap-2`, `py-1` |
| Espaço entre o texto e o Switch | 16px | `gap-4` |
| Rodapé | o do Sheet: 16px de espaço interno, botão à direita a partir de 768px, na largura toda abaixo | o rodapé do Sheet |

**Cores**

| Peça | Token |
|---|---|
| Painel | os do Sheet: fundo `--background`, borda `--border`, sombra `--shadow-modal`, fundo da tela `--overlay-scrim` |
| Descrição do painel e dica de cada preferência | `--muted-foreground` |
| Botão, Toggle Group e Switch | os da ficha de cada um |

**Tipografia**

| Peça | Estilo |
|---|---|
| Título do painel | o do Sheet (peso 600) |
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
| Fonte para dislexia | `data-a11y-font="dyslexia"` | Usa `--font-dyslexia`, com a fonte Atkinson Hyperlegible. A fonte fica fora do pacote e só é carregada quando a preferência é ligada (decidido em 17/12/2026) | Cumpre quando o app carrega a fonte; sem ela, fica a fonte do tema. Fora do padrão |
| Cursor grande | | Não entra; no lugar dele fica o foco reforçado (decidido em 17/12/2026) | Não se aplica |

## Conteúdo

- Rótulo curto com dica de uma linha ("Reduzir movimento" e "Sem animações e transições").
- Todos os textos configuráveis, em pt-BR por padrão.

## Estados

O painel segue os estados do Sheet (fechado, aberto). Não tem estado próprio além deles; cada Switch muda na hora (efeito imediato, sem "Salvar": ficha do Switch).

## Comportamento

- Cada escolha vale na hora, fica guardada só no navegador (armazenamento local, localStorage, chave `cit-a11y`), e não na conta, e passa para as outras abas abertas (decidido em 17/12/2026).
- Para a página não abrir sem as preferências e mudar em seguida, a casca aplica as preferências guardadas antes de montar a tela.
- "Restaurar padrão" volta tudo ao padrão.
- **Abre pelo menu da conta:** o item "Acessibilidade" fecha o menu e abre o Sheet pela direita (decidido em 18/12/2026). A tela atrás fica escurecida, e cada mudança aparece nela na hora.
- Fecha pelo X, Esc e clique fora, como todo Sheet; o foco volta ao botão da conta. Não tem "Salvar" nem aviso de descarte: tudo já valeu.
- Um painel aberto por vez no cabeçalho (ficha do Cabeçalho global).

## Responsivo

- O do Sheet: 320px a partir de 640px de tela; abaixo de 640px, a largura toda. O corpo rola quando não cabe na altura.

## Acessibilidade

- O título do Sheet ("Acessibilidade") é o nome do painel para o leitor de tela; o X tem o nome "Fechar".
- Foco preso no Sheet enquanto aberto, como em todo Sheet.
- Cada Switch tem o rótulo e a dica ligados (`aria-labelledby` e `aria-describedby`); o Toggle Group tem o rótulo "Tamanho do texto".

## Implementação React (@cit)

Arquivo: `registry/cit/ui/accessibility-panel.tsx`, com `registry/cit/theme/accessibility.css`.

- `AccessibilitySheet` (decidido em 18/12/2026): o painel num `SheetContent` pela direita, tamanho `sm`. Props `open` e `onOpenChange` (obrigatórias: quem abre é o item do menu da conta), `features` (o que aparece; padrão `DEFAULT_ACCESSIBILITY_FEATURES`, sem `dyslexiaFont`) e `labels` (os textos, padrão `DEFAULT_ACCESSIBILITY_PANEL_LABELS`; o `labels.title` é também o rótulo do item do menu, e `labels.close` o nome do X).
- `AccessibilityPanel`: o botão próprio com Popover, `@deprecated`; sai na próxima versão maior. Props `features`, `labels`, `className` (do botão) e `align` (padrão `end`).
- `useAccessibilityPreferences()`: devolve `preferences`, `setPreference` e `reset`; todas as instâncias e abas ficam iguais.
- `applyStoredAccessibilityPreferences()`: a casca chama antes de montar o app (no `main.tsx`). `applyAccessibilityPreferences(prefs)` escreve os atributos no `<html>`.
- A chave do armazenamento é `ACCESSIBILITY_STORAGE_KEY` (`cit-a11y`).
- O `accessibility.css` vai com o item e é importado depois do `brands.css`. Ele define o `--font-dyslexia` com a Atkinson Hyperlegible e a fonte do tema como reserva, sem especificidade (o app troca no `:root` dele). O `@font-face` da Atkinson Hyperlegible é do app, fora do pacote; o navegador só baixa a fonte quando a preferência é ligada.
- O item "Acessibilidade" do menu da conta é montado por quem monta o cabeçalho, como no exemplo abaixo.

```tsx
const [acessibilidade, setAcessibilidade] = React.useState(false)

<DropdownMenuItem onClick={() => setAcessibilidade(true)}>Acessibilidade</DropdownMenuItem>
<AccessibilitySheet open={acessibilidade} onOpenChange={setAcessibilidade} />
```

## O que muda no código

Nada pendente.
