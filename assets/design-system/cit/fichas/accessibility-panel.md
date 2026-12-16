# Accessibility Panel

**Para que serve:** um botão com o símbolo de acessibilidade, para o cabeçalho global, que abre um painel com preferências visuais (tamanho do texto, contraste, movimento, espaçamento, links, foco) guardadas no navegador e aplicadas pelos tokens do tema.
**Status:** `beta` · **Código:** `registry/cit/ui/accessibility-panel.tsx` e `registry/cit/theme/accessibility.css`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| No cabeçalho global, junto das ações comuns | Tema claro e escuro, idioma → **menu da conta** (ficha do Cabeçalho global) |
| | Configuração do produto → página de configurações |

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Botão | Button Fantasma `icon` (40px) com o ícone `accessibility` de 20px e tooltip "Acessibilidade" | Sim |
| Painel | Popover alinhado ao fim do botão, com título e descrição | Sim |
| Tamanho do texto | Toggle Group: Padrão, Grande, Maior | Sim |
| Preferências | um Switch por preferência, com rótulo e dica | Sim |
| Restaurar padrão | Button Fantasma `sm` no pé | Sim |

## O que o tema cumpre

Cada escolha vira um atributo no `<html>` e o `accessibility.css` aplica pelos tokens:

| Preferência | Atributo | Como o tema cumpre | Situação |
|---|---|---|---|
| Tamanho do texto | `data-a11y-text="lg"` ou `"xl"` | Fonte da raiz em 112,5% ou 125%; como tudo é em rem, a página cresce inteira, como o zoom | Cumpre |
| Contraste alto | `data-a11y-contrast="high"` | `--muted-foreground` vira `--foreground` e `--border` vira `--input` (3:1) | Cumpre em parte: paleta de alto contraste (Primário, status, link a 7:1) **depende de token novo** |
| Reduzir movimento | `data-a11y-motion="reduce"` | Animações e transições terminam na hora; o Page Toc salta sem rolagem suave | Cumpre. As classes `motion-reduce:` e o check do Button seguem só a configuração do sistema |
| Espaçamento de texto | `data-a11y-spacing="wide"` | Entrelinha 1,5, letras 0,12 e palavras 0,16 (WCAG 1.4.12) | Cumpre, sem o espaço entre parágrafos |
| Sublinhar links | `data-a11y-links="underline"` | Todo `<a href>` sublinhado, menos o Button que é link | Cumpre |
| Foco reforçado | `data-a11y-focus="strong"` | `--focus-ring-width` passa de 2px para 4px | Cumpre (token da decisão 18) |
| Fonte para dislexia | `data-a11y-font="dyslexia"` | Usa `--font-dyslexia` | **Depende de token novo** e da fonte instalada; fora do padrão (`features`) |
| Cursor grande | | Precisa de imagens de cursor | **Depende de recurso novo**; não implementado (ficou o foco reforçado) |

## Conteúdo

- Rótulo curto com dica de uma linha ("Reduzir movimento" e "Sem animações e transições").
- Todos os textos por `labels`.

## Estados

O botão segue o Button Fantasma. O painel não tem estado próprio; cada Switch muda na hora (efeito imediato, sem "Salvar": ficha do Switch).

## Comportamento

- Cada escolha vale na hora, fica guardada no navegador (`localStorage`, chave `cit-a11y`) e passa para as outras abas abertas.
- Para a página não abrir sem as preferências e mudar em seguida, a casca chama `applyStoredAccessibilityPreferences()` antes de montar.
- "Restaurar padrão" volta tudo ao padrão.
- Esc fecha o painel e devolve o foco ao botão.
- Um painel aberto por vez no cabeçalho (ficha do Cabeçalho global).

## Responsivo

- Painel de 320px, no máximo a largura da tela menos 32px, com rolagem quando não cabe na altura.

## Acessibilidade

- Botão só com ícone com tooltip e nome ("Acessibilidade", decisão 2).
- Cada Switch tem o rótulo e a dica ligados (`aria-labelledby` e `aria-describedby`); o Toggle Group tem o rótulo "Tamanho do texto".

## Medidas

Do código, hoje: botão de 40px, ícone de 20px, painel de 320px, 16px entre os blocos.

## A decidir pela UX

- Onde fica no cabeçalho global (entre a ajuda e as notificações, ou no menu da conta).
- Paleta de alto contraste (tokens novos) e se ela vale no claro e no escuro.
- Fonte para dislexia: qual fonte (OpenDyslexic, Atkinson Hyperlegible) e se entra no pacote.
- Cursor grande: entra ou fica só o foco reforçado.
- As preferências seguem a conta (servidor) ou só o navegador (como está)?
- Os degraus do tamanho do texto (112,5% e 125%).

## O que muda no código

- Componente e CSS novos (decisão 20). O `accessibility.css` vai com o item e é importado depois do `brands.css`.
