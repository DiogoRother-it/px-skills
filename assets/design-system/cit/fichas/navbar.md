# Navbar

**Para que serve:** a barra genérica do topo (marca à esquerda, links no meio, ações à direita), que vira um botão de menu no celular. É a peça antiga que serve de base ao Cabeçalho global: produto do CITSmart X AI usa o Cabeçalho global, não o Navbar.
**Status:** `deprecated` para uso direto: o Navbar é só peça interna do Cabeçalho global (decidido em 18/12/2026) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Só como peça interna do Cabeçalho global, dentro dele (decidido em 18/12/2026) | **Barra do topo de um produto do CITSmart X AI ou da Início** → **Cabeçalho global**. O produto não monta a própria barra (ficha do Cabeçalho global) |
| | **Qualquer uso direto**, fora do Cabeçalho global → **Cabeçalho global**. O uso direto do Navbar está `deprecated` (decidido em 18/12/2026) |
| | Menu do produto, com domínios e telas → **Navigation Menu**, dentro do Cabeçalho global |
| | Navegação lateral → **não existe mais** nos produtos (decidido em 14/12/2026). Para casos específicos, **Sidebar** |
| | Trocar entre seções de uma mesma página → **Tabs** |
| | Ações da tela (Exportar, Novo) → **Page Header**, no conteúdo, nunca na barra |
| | Tela de acesso ou de exceção antes de o cabeçalho carregar → sem barra (fundamentos, seção 4) |

**Uso direto:** o Navbar passa a ser só peça interna do Cabeçalho global, que é montado sobre ele. O uso direto está `deprecated` (decidido em 18/12/2026).

**Parecidos:** Cabeçalho global (a barra dos produtos), Navigation Menu, Sidebar.

## Variantes e tamanhos

Um só, com uma opção:

| Opção | Identificador | Como fica |
|---|---|---|
| Fixa no topo | `sticky` (padrão) | Fica presa no topo enquanto a página rola, e ganha sombra quando sai do topo |
| Rola com a página | `static` | Sobe com o conteúdo |

**Altura:** 56px, a mesma do Cabeçalho global.

## Especificação

**Anatomia**

1. **Barra:** a faixa do topo, na largura toda.
2. **Marca:** logo e nome, à esquerda.
3. **Links:** a fila de destinos, depois da marca. Some abaixo de 768px.
4. **Link atual:** o destino da página em que a pessoa está.
5. **Ações:** à direita (busca, notificações, menu da conta), montadas por quem usa.
6. **Botão de menu:** só abaixo de 768px, abre o painel com os links.
7. **Painel do celular:** um Sheet pela esquerda, com título e os links um embaixo do outro.
8. **Faixa:** 2px na cor primária, embaixo da barra inteira.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Barra, altura | 56px | `h-14` |
| Barra, espaço nas laterais | 16px abaixo de 768px, 24px a partir de 768px (o mesmo do corpo da página) | `px-4`, `md:px-6` |
| Espaço entre marca, links e ações | 16px | `gap-4` |
| Faixa embaixo | 2px | `border-b-2` |
| Marca | 8px entre logo e nome | `gap-2` |
| Link | 36px de altura, 16px nas laterais, 8px em cima e embaixo, raio de 8px | `h-9`, `px-4`, `py-2`, `rounded-md` |
| Ações | à direita, 8px entre elas | `ms-auto`, `gap-2` |
| Botão de menu | 40px, ícone de menu | Button `icon` |
| Painel do celular | 288px | `w-72` |
| Link do painel | 40px de altura, 16px nas laterais, raio de 8px, 4px entre os links | `h-10`, `px-4`, `rounded-md`, `gap-1` |
| Área de toque | 44px abaixo de 768px, nos links e no botão de menu | `touch-target` |
| Camada | 20, a mesma do Cabeçalho global (decidido em 18/12/2026) | `--z-sticky` |

**Cores**

| Parte | Estado | Texto | Fundo | Outros |
|---|---|---|---|---|
| Barra | | | `--background` | faixa `--primary` |
| Barra | Rolada | | | sombra `--shadow-header-bottom` |
| Link | Padrão | `--foreground` | `--background` | |
| Link | Hover | `--accent-foreground` | `--accent` | |
| Link | Atual | `--accent-foreground` | `--accent` | |
| Link | Desabilitado | `--disabled-text` (decisão 18) | | |
| Link | Foco | | | contorno de 2px em `--ring`, afastado 2px |
| Link do painel | Padrão, hover e atual | os mesmos do link | | |

O Cabeçalho global define a sua própria marcação da tela atual, pelo arquivo de referência; ela substitui o fundo `--accent` quando o Navbar for usado dentro dele.

**Tipografia**

| Parte | Estilo |
|---|---|
| Marca | peso 600 |
| Link e link do painel | `text-label` (14/20px, peso 500); no código, `text-sm font-medium` |
| Título do painel do celular | o do Sheet |

## Conteúdo

- **Só os destinos essenciais** na fila de links (`ds-components_v4.md`). Muitos destinos pedem o Navigation Menu, com domínios.
- **Nome do link: substantivo curto**, o nome da área. Primeira letra maiúscula, o resto minúsculo.
- **Marca à esquerda, ações à direita**, sempre.
- Textos padrão: "Menu" (título do painel do celular) e "Abrir menu" (nome e Tooltip do botão de menu). Podem ser trocados e vêm em pt-BR.

## Estados

| Estado | Como fica |
|---|---|
| Padrão | Barra branca com a faixa verde embaixo |
| Rolada | Com a página fora do topo, ganha a sombra de cabeçalho |
| Link atual | Fundo `--accent` |
| Link com hover | Fundo `--accent` |
| Link com foco | Contorno de 2px em `--ring` (decisão 18) |
| Celular | Links somem; o botão de menu abre o painel pela esquerda |

## Comportamento e teclado

- **Fixa no topo** por padrão; a sombra liga quando a página (ou o contêiner que rola) sai do topo, sem animação.
- **A barra de troca de página** (Page Progress) fica dentro dela, colada na faixa de baixo.
- **Teclado:** Tab passa pela marca (se for link), pelos links e pelas ações, na ordem da tela. Enter abre o link.
- **Painel do celular:** abre pelo botão de menu, com o foco dentro, Tab preso e Esc fechando, como todo Sheet; o foco volta ao botão ao fechar.

## Responsivo

- **Abaixo de 768px**, a fila de links some e o botão de menu aparece, abrindo o painel pela esquerda (Sheet pela esquerda, só para navegação, decisão 13).
- O espaço nas laterais acompanha o do corpo da página: 16px abaixo de 768px e 24px a partir dele.
- O Cabeçalho global usa outros cortes (640, 1280 e 1440px), pela ficha dele.

## Acessibilidade

- **A barra é o cabeçalho da página** (`header`), e a fila de links é uma região de navegação (`nav`) com nome acessível.
- **O link atual tem** `aria-current="page"`.
- O botão de menu tem nome acessível ("Abrir menu"), que sai do Tooltip (decisão 2).
- O painel do celular é um diálogo com título.
- A cor não é o único sinal do link atual: o `aria-current` diz para o leitor de tela.
- Foco sempre visível (decisão 18).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Cabeçalho global em produto do CITSmart X AI | Navbar montado à mão como barra de produto |
| Marca à esquerda, ações à direita | Ações espalhadas entre os links |
| Poucos links essenciais | Fila de links que não cabe na largura |
| Exportar e Novo no cabeçalho da página | Ações da tela na barra do topo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/navbar.tsx`. Composição sobre `NavigationMenu`, `Sheet` e `Button`.

| Parte | Componente | Props |
|---|---|---|
| Barra | `Navbar` | `sticky` (padrão `true`), `scrollRef` (contêiner que rola, quando não é a janela) |
| Marca | `NavbarBrand` | |
| Links | `NavbarNav`, `NavbarLink` | `aria-label` no `NavbarNav` (padrão "Navegação principal"); `active` no link |
| Ações | `NavbarActions` | |
| Celular | `NavbarMobile`, `NavbarMobileLink` | `title` (padrão "Menu"), `triggerLabel` (padrão "Abrir menu"), `triggerClassName` e as do `Sheet`; `active` no link |

```tsx
<Navbar>
  <NavbarMobile>
    <NavbarMobileLink href="/" active>Início</NavbarMobileLink>
    <NavbarMobileLink href="/relatorios">Relatórios</NavbarMobileLink>
  </NavbarMobile>
  <NavbarBrand>…</NavbarBrand>
  <NavbarNav>
    <NavbarLink href="/" active>Início</NavbarLink>
    <NavbarLink href="/relatorios">Relatórios</NavbarLink>
  </NavbarNav>
  <NavbarActions>…</NavbarActions>
</Navbar>
```

O que o React já faz sozinho:
- Liga a sombra (`data-elevated`, `shadow-header-bottom`) quando a janela ou o `scrollRef` sai do topo.
- `NavbarLink` e `NavbarMobileLink` põem `aria-current="page"` com `active`.
- O `Navbar` usa a camada `--z-sticky` e está marcado `@deprecated` para uso direto (até a próxima versão maior).
- O `NavbarNav` é um `nav` com nome ("Navegação principal").
- `NavbarNav` some abaixo de 768px (`hidden md:flex`); `NavbarMobile` aparece só abaixo dele (`md:hidden`), com o botão de ícone e o Tooltip.
- O `Navbar` é `sticky`, o que o `PageProgress` precisa para se posicionar.

## O que muda no código

- **Uso direto na vitrine:** marcar o exemplo do Navbar na vitrine como `deprecated` (o código já marca o `Navbar` com `@deprecated`).
- **Cabeçalho global:** o componente novo, sobre o Navbar, e as diferenças do `NavbarLink` ativo e dos cortes estão na ficha do Cabeçalho global ("O que muda no código").
- **Documentação:** `ds-components_v4.md` ainda apresenta o Navbar como "Navegação principal entre páginas, no topo". Pela decisão de 14/12/2026, a barra dos produtos é o Cabeçalho global.
