# Floating Action Button

**Para que serve:** dar acesso à ação principal e recorrente da tela ("Adicionar", "Novo") num botão redondo só com ícone, fixo no canto de baixo e sempre visível, com a opção de abrir algumas ações rápidas acima dele.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Há uma ação principal, recorrente, que precisa estar à mão em qualquer ponto da rolagem (criação rápida: "Adicionar") | A tela tem muitas ações diferentes → **Button** no cabeçalho da página (ficha do Page Header) |
| Interfaces de celular (documentação antiga) | A tela é densa e as ações já estão visíveis → **Button** onde a ação acontece |
| Poucas ações rápidas de criação, reunidas num ponto só (ações rápidas) | São ações sobre um item → **Dropdown Menu** (Guia 4) |
| | A ação leva a outra página e não precisa flutuar → **Link** (Guia 5) |
| | A ação precisa de rótulo para ser entendida → **Button** com rótulo |

**Parecidos:** Guia 4 (ações agrupadas). **Um FAB por tela**, sempre a ação principal global. A versão com ações rápidas substitui o FAB simples: nunca os dois na mesma tela.

**FAB ou Primário do cabeçalho:** o FAB só aparece no celular, em tela de lista em que criar é a ação mais frequente. No desktop, a ação principal continua no Primário do Page Header. Nunca os dois na mesma largura (decidido em 18/12/2026).

## Variantes e tamanhos

| Formato | Identificador | Quando usar |
|---|---|---|
| FAB simples | `fab` | Uma ação só |
| Ações rápidas | `speed-dial` | O FAB abre de 2 a 5 ações, empilhadas em coluna acima dele (decidido em 18/12/2026) |

| Variante | Identificador | Quando usar |
|---|---|---|
| Primário | `default` (padrão) | O caso comum: a ação principal |
| Secundário | `secondary` | Sai do DS (decidido em 18/12/2026). Continua funcionando no código até a próxima versão maior (regra de saída do @cit); não use em tela nova |

| Posição | Identificador |
|---|---|
| Canto de baixo, à direita | `bottom-right` (padrão) |
| Canto de baixo, à esquerda | `bottom-left` |

**Tamanho:** um só, 56 × 56px. O FAB não segue a escala de 32, 40 e 48 do Button. As ações rápidas têm 48 × 48px.

**Ações rápidas:** de 2 a 5, como no Guia 4 (decidido em 18/12/2026).

## Especificação

**Anatomia**

1. Botão principal: redondo, só com ícone, fixo no canto da tela.
2. Ícone: o da ação; nas ações rápidas, o "+", que gira 45° e vira "×" com o menu aberto.
3. Tooltip: o nome da ação, à esquerda do botão (à direita no canto esquerdo).
4. Ações rápidas (só no formato menu): botões redondos só com ícone, em coluna acima do principal; a primeira fica mais perto dele.
5. Tooltip de cada ação rápida, à esquerda dela (à direita no canto esquerdo).
6. Camada de fundo (só no formato menu, aberto): invisível, cobre a tela e fecha o menu no clique fora.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Botão principal | 56 × 56px | `size-14` |
| Ícone do principal | 24px | `size-6` |
| Raio | redondo | `rounded-full` |
| Distância da borda da tela | 16px de baixo e do lado abaixo de 768px; 24px a partir de 768px, igual à margem do corpo (decidido em 18/12/2026) | margem do corpo (fundamentos) |
| Ação rápida | 48 × 48px | `size-12` |
| Ícone da ação rápida | 20px | `size-5` |
| Espaço entre as ações e o principal | 16px | `gap-4` |
| Camada | 50, acima do conteúdo (o valor de `--z-overlay`); a camada de fundo, 40 | |

**Cores por variante e estado** (fundo / texto / borda)

| Parte | Padrão | Hover | Desabilitado |
|---|---|---|---|
| Principal `default` | `--primary` / `--primary-foreground` / sem borda | `--primary-hover` | `--disabled-bg` / `--disabled-text` / `--disabled-border`, sem sombra |
| Principal `secondary` (sai do DS) | `--background` / `--foreground` / `--border` | `--accent` / `--accent-foreground` | `--disabled-bg` / `--disabled-text` / `--disabled-border`, sem sombra |
| Ação rápida | `--background` / `--foreground` / `--border` | `--accent` / `--accent-foreground` | não tem |

**Sombra:** `--shadow-priority` no principal e nas ações rápidas (tudo que flutua sobre a página). Na variante `secondary`, que sai do DS, `--shadow-flat`.

**Foco:** contorno sólido de 2px em `--ring`, afastado 2px (decisão 18), no principal e em cada ação rápida.

**Movimento:** as ações rápidas entram de 16px abaixo, com a opacidade de 0 a 1, em `--duration-base` (200ms), uma depois da outra com 30ms de diferença; o "+" gira 45°. Com movimento reduzido, sem transição.

**Tipografia:** o FAB não tem texto na tela. O tooltip segue a ficha do Tooltip.

## Conteúdo

- **Ícone universal** da ação, que se entende sem texto ("+" para adicionar).
- **Tooltip obrigatório**, com verbo: "Novo chamado", "Adicionar anexo". É dele que sai o nome acessível.
- **Ações rápidas:** cada uma com ícone e tooltip, todas da mesma família (criação rápida).
- Textos padrão do formato menu: "Abrir ações" (fechado), "Fechar ações" (aberto) e "Ações rápidas" (nome do menu).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Estados

| Estado | Como fica |
|---|---|
| Padrão | Cor da variante, com sombra |
| Hover | O fundo de hover da variante (tabela de cores) |
| Foco | Contorno de 2px em `--ring`, afastado 2px |
| Desabilitado | Cores de desabilitado, sem sombra, sem opacidade (decisão 18); sem hover nem clique |
| Menu aberto | "+" girado em "×", tooltip "Fechar ações", ações rápidas visíveis |
| Menu fechado | Ações rápidas escondidas, fora do Tab |

## Comportamento e teclado

**FAB simples**
- **Tab** chega; **Enter** e **Espaço** acionam.

**Ações rápidas**
- **Clique** no principal abre e fecha o menu. Clique fora fecha.
- No principal: **Enter** ou **Espaço** abrem e fecham; **seta para baixo** abre com o foco na primeira ação; **seta para cima** abre com o foco na última.
- Dentro do menu: **setas para cima e para baixo** passam pelas ações (voltam ao início no fim), **Home** vai à primeira, **End** à última, **Enter** aciona a ação e fecha o menu.
- **Esc** fecha e devolve o foco ao principal, com um Esc só, mesmo com o tooltip da ação aberto (corrigido em 20/12/2026). **Tab** fecha o menu e segue a ordem normal.
- Escolher uma ação fecha o menu e o foco volta ao principal.

## Responsivo

- O FAB fica fixo no canto, a 16px das bordas abaixo de 768px e a 24px a partir de 768px, igual à margem do corpo (decidido em 18/12/2026).
- No celular, 56px já passa dos 44 × 44px de área de toque (decisão 18); as ações rápidas, de 48px, também.
- O FAB só aparece no celular, em tela de lista em que criar é a ação mais frequente; no desktop, a ação fica no Primário do Page Header (decidido em 18/12/2026).

## Acessibilidade

- O principal é um botão (`button`) só com ícone: **tooltip obrigatório**, e o nome acessível (`aria-label`) sai dele.
- Formato menu: o principal é anunciado como botão que abre menu (`aria-haspopup="menu"`, `aria-expanded`, `aria-controls`), e o nome muda entre "Abrir ações" e "Fechar ações".
- O menu é `role="menu"` com nome ("Ações rápidas"); cada ação é `role="menuitem"`, com o nome do tooltip.
- Foco itinerante no menu: só a ação ativa entra no Tab; com o menu fechado, nenhuma.
- O ícone é decorativo (`aria-hidden="true"`).
- Movimento reduzido: as ações aparecem sem transição.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Um FAB por tela, com a ação principal | Dois FABs, ou o FAB simples e o de ações rápidas juntos |
| Tooltip "Novo chamado" no "+" | "+" sem tooltip |
| Ações rápidas de criação da mesma família | Ações rápidas misturando criar, excluir e exportar |
| Button no cabeçalho numa tela densa de ações | FAB numa tela que já mostra todas as ações |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/floating-action-button.tsx`. Exporta `FloatingActionButton` (FAB simples), `FloatingActionMenu` (ações rápidas) e `fabVariants`.

`FloatingActionButton`:

| Prop | O que é |
|---|---|
| `tooltip` | Obrigatória: tooltip e nome acessível |
| `variant` | `"default"` (padrão) ou `"secondary"` (`@deprecated`: sai do DS, continua funcionando até a próxima versão maior) |
| `position` | `"bottom-right"` (padrão) ou `"bottom-left"` |
| `children` | O ícone |
| demais props de `button` | `onClick`, `disabled` etc. (`type="button"` por padrão) |

`FloatingActionMenu`:

| Prop | O que é |
|---|---|
| `actions` | Lista de `{ icon, label, onClick }`; o `label` vira tooltip e nome acessível |
| `variant`, `position` | Como no FAB simples |
| `openLabel` / `closeLabel` | Nome do principal fechado e aberto (padrão "Abrir ações" e "Fechar ações") |
| `menuLabel` | Nome do menu (padrão "Ações rápidas") |

```tsx
<FloatingActionButton tooltip="Novo chamado" onClick={novoChamado}>
  <Plus />
</FloatingActionButton>

<FloatingActionMenu
  actions={[
    { icon: <Ticket />, label: "Novo chamado", onClick: novoChamado },
    { icon: <Paperclip />, label: "Adicionar anexo", onClick: anexar },
  ]}
/>
```

O que o React já faz sozinho:
- Posiciona o FAB fixo (`fixed`, camada `--z-overlay`) no canto escolhido, a 16px das bordas abaixo de 768px e a 24px a partir dele. O véu do menu aberto fica em `--z-dropdown`.
- Tooltip para dentro da tela (à esquerda no `bottom-right`, à direita no `bottom-left`) e `aria-label` a partir do `tooltip` ou do `label`.
- No menu: abre e fecha, foco itinerante pelas setas, Home e End, Esc devolve o foco, Tab fecha, clique fora fecha, o "+" gira 45°, entrada escalonada de 30ms por ação e `motion-reduce:transition-none`.

## O que muda no código

Nada pendente. O limite de um FAB por tela é regra de uso: o código não impede dois.
