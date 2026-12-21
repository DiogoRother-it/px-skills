# Split Button

**Para que serve:** oferecer a ação principal num botão e, colado nele, uma seta que abre as variações dessa mesma ação (Salvar / Salvar e novo, Salvar como rascunho).
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Há uma ação padrão, a mais usada, e variações dela (Salvar, com Salvar e novo e Salvar como rascunho no menu) | Só existe uma ação → **Button** |
| As ações são da mesma família, com frequências diferentes | As ações do menu não são variações da principal → **Dropdown Menu** (Guia 4) |
| | São 2 a 5 ações de mesmo peso, todas à vista → **Button Group** (Guia 4) |
| | Lista de ações sobre um item ("…" na linha) → **Dropdown Menu** (Guia 4) |
| | É ir para outra página → **Link** (Guia 5) |

**Parecidos:** Guia 4 (ações agrupadas). A regra do Guia 4: não use Split Button com ações que não são variações da principal.

## Qual usar (Guia 4)

| Situação | Use |
|---|---|
| 2 a 5 ações relacionadas, todas visíveis | Button Group |
| Uma ação principal frequente com variações dela (Salvar / Salvar e novo) | **Split Button** |
| Lista de ações sobre um item (botão "…" na linha ou "Ações" no cabeçalho) | Dropdown Menu |
| Atalho pelo botão direito | Context Menu, sempre repetindo ações que já estão visíveis em outro lugar |

## Variantes e tamanhos

**Variante:** a do Button, aplicada às duas partes juntas (a ação e a seta têm sempre a mesma variante). O padrão é o Primário (`default`).

**Variantes aceitas:** só o Primário (`default`) e o Secundário (`secondary`) (decidido em 18/12/2026).

**Tamanhos:** três, sempre com texto. Não existe Split Button só com ícone nem denso.

| Tamanho | Altura | Identificador | Seta (quadrada) |
|---|---|---|---|
| Pequeno | 32px | `sm` | 32 × 32px, o `icon-sm` do Button |
| Médio | 40px | `default` (padrão) | 40 × 40px, o `icon` do Button |
| Grande | 48px | `lg` | 48 × 48px, o `icon-lg` do Button |

## Especificação

**Anatomia**

1. Botão da ação principal: um Button com rótulo e ícones opcionais no início e no fim.
2. Divisor: a borda de 1px entre a ação e a seta.
3. Botão da seta: um Button só com ícone, quadrado, com a seta para baixo (`chevron-down`) e tooltip.
4. Menu: um Dropdown Menu com as variações da ação, alinhado pela direita do botão da seta.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Altura e padding da ação | os do tamanho do Button | ficha do Button |
| Botão da seta | quadrado, com a altura do tamanho | tamanho só com ícone do Button |
| Ícone da seta | 16px | `size-4` |
| Espaço entre a ação e a seta | 0, as bordas se sobrepõem em 1px | margem negativa de 1px |
| Raio | 8px nos cantos de fora (`--radius`); 0 nos cantos da junta | `rounded-md` do Button |
| Menu | o do Dropdown Menu (no mínimo 128px de largura) | ficha do Dropdown Menu |

**Cores por variante e estado:** as da variante do Button, nas duas partes, em todos os estados (ficha do Button). O divisor é uma borda de 1px na cor do texto da variante a 20% de opacidade.

**Tipografia:** a do Button: `text-label` (14/20px, peso 500). Itens do menu, a do Dropdown Menu.

## Conteúdo

- **Ação principal com verbo**, a mais usada, como no Button: "Salvar".
- **Itens do menu são variações da ação principal**, diretamente relacionados a ela: "Salvar e novo", "Salvar como rascunho". Nada de ações de outro assunto no menu (Guia 4).
- **Rótulo do botão da seta** (tooltip e nome acessível): padrão "Mais ações".
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.
- Numa fila de botões, o Split Button segue a regra da fila: o secundário antes, a ação principal por último, à direita.

## Estados

As duas partes seguem os estados do Button (sem opacidade, decisão 18). O que é próprio do Split Button:

| Estado | Ação principal | Seta |
|---|---|---|
| Padrão | ativa | ativa |
| Hover e foco | cada parte sozinha, com o hover e o contorno de 2px em `--ring` da variante | cada parte sozinha |
| Carregando | anel girando no lugar do ícone final e não aceita outro clique (Guia 8) | desabilitada, para o menu não abrir no meio da requisição |
| Desabilitado | cores de desabilitado | cores de desabilitado: desabilitar a ação desabilita a seta junto |
| Menu aberto | sem mudança | o menu aberto abaixo dela |

## Comportamento e teclado

- **Clique na ação** executa a ação principal. **Clique na seta** abre o menu; não executa nada.
- **Tab** para em duas paradas: a ação e depois a seta.
- Na ação: **Enter** e **Espaço** executam, como no Button.
- Na seta: **Enter**, **Espaço** ou **seta para baixo** abrem o menu. Dentro dele, o teclado do Dropdown Menu: setas sobem e descem pelos itens, Enter aciona, **Esc** fecha e o foco volta à seta.
- O menu fecha ao escolher um item, com Esc ou clicando fora.

## Responsivo

- Abaixo de 768px, a ação e a seta têm cada uma a área de toque de 44 × 44px do Button (decisão 18), por dentro, sem mudar o desenho.
- O menu segue o responsivo do Dropdown Menu: continua ancorado na seta e, abaixo de 768px, cada item tem no mínimo 44px de altura.

## Acessibilidade

- A ação é um botão com o rótulo como nome acessível.
- A seta é um botão só com ícone: **tooltip obrigatório**, e o nome acessível sai dele ("Mais ações"). Como no Dropdown Menu, quando houver mais de um na tela, o nome diz de qual ação são as opções ("Mais opções de salvar").
- A seta é anunciada como botão que abre menu (`aria-haspopup="menu"`, `aria-expanded`); os itens, como itens de menu (`role="menuitem"`).
- No carregamento, a ação fica com `aria-busy` e o anúncio segue a ficha do Button.
- Foco sempre visível nas duas partes; volta à seta quando o menu fecha.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Salvar" com "Salvar e novo" e "Salvar como rascunho" no menu | "Salvar" com "Excluir" e "Exportar" no menu |
| Cancelar (Secundário), depois o Split Button de Salvar, à direita | Split Button à esquerda do Cancelar |
| Tooltip "Mais opções de salvar" na seta | Seta sem tooltip nem nome acessível |
| Um Button quando só existe uma ação | Split Button com um item só no menu, igual à ação principal |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/split-button.tsx`. Exporta `SplitButton`, uma composição de `Button` e `DropdownMenu`.

| Prop | O que é |
|---|---|
| `variant` | `default` (Primário, padrão) ou `secondary`, aplicada às duas partes. As outras variantes do `Button` ainda passam no tipo por uma assinatura `@deprecated`, até a próxima versão maior |
| `size` | `"sm"`, `"default"` (padrão) ou `"lg"`; a seta usa `icon-sm`, `icon` e `icon-lg` |
| `children` | O rótulo da ação principal |
| `menu` | Os itens do menu (`DropdownMenuItem` e os outros itens do Dropdown Menu) |
| `startIcon` / `endIcon` | Ícones antes e depois do rótulo da ação |
| `loading` | Carregamento na ação; trava a seta |
| `disabled` | Desabilita a ação e a seta |
| `menuLabel` | Tooltip e nome acessível da seta (padrão "Mais ações") |
| demais props de `button` | Vão para o botão da ação (o `onClick` é a ação principal) |

```tsx
<SplitButton
  onClick={salvar}
  loading={salvando}
  menuLabel="Mais opções de salvar"
  menu={
    <>
      <DropdownMenuItem onClick={salvarENovo}>Salvar e novo</DropdownMenuItem>
      <DropdownMenuItem onClick={salvarRascunho}>Salvar como rascunho</DropdownMenuItem>
    </>
  }
>
  Salvar
</SplitButton>
```

O que o React já faz sozinho:
- Desabilita a seta quando a ação está `disabled` ou `loading`.
- Põe o tooltip na seta (o `Button` só com ícone exige) e o nome acessível sai dele.
- Alinha o menu pela direita da seta (`align="end"`).
- Cola as duas partes: cantos da junta retos, sobreposição de 1px e o divisor em `border-s-current/20` (só a borda da junta; no Secundário, as outras bordas da seta seguem no `--border`).

## O que muda no código

Nada pendente.
