# Sidebar

**Para que serve:** uma barra lateral com uma lista de destinos agrupados, que pode encolher para só ícones e vira painel no celular. Fica no catálogo para casos específicos: não é a navegação dos produtos, que fica no Cabeçalho global.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ferramentas internas e áreas de administração com muitas telas fora do menu do produto, como o painel de controle interno (decidido em 18/12/2026; ver abaixo) | **Navegação de um produto do CITSmart X AI** → **Cabeçalho global**, com o menu do produto (decidido em 14/12/2026; fundamentos, seção 4, "Navegação dos produtos") |
| | Trocar entre seções de uma mesma página → **Tabs** (Tabs vertical para página de configurações, a partir de 1024px) |
| | Sumário de uma página longa → **Page Toc** |
| | Navegar numa hierarquia de pastas ou categorias e escolher um item → **Tree** |
| | Tarefa secundária num painel lateral (editar, filtrar, ver detalhe) → **Sheet** pela direita |
| | Sistema simples, de poucas páginas, ou fluxo em ordem → **Cabeçalho global** ou **Stepper** |

**Casos específicos:** ferramentas internas e áreas de administração com muitas telas fora do menu do produto, como o painel de controle interno. Nunca como navegação de produto do CITSmart X AI (decidido em 18/12/2026).

**Parecidos:** Cabeçalho global (navegação do produto), Tabs, Page Toc e Tree.

## Variantes e tamanhos

**Aparência**

| Variante | Identificador | Como fica |
|---|---|---|
| Barra | `sidebar` (padrão) | Colada na borda da tela, com uma borda separando do conteúdo |
| Flutuante | `floating` | Afastada 8px da borda, com raio, borda e sombra de card |
| Embutida | `inset` | Colada na borda, sem borda própria; o conteúdo fica num cartão com raio e sombra ao lado dela |

**Como encolhe**

| Modo | Identificador | Como fica |
|---|---|---|
| Some | `offcanvas` (padrão) | Fechada, sai da tela inteira |
| Só ícones | `icon` | Fechada, encolhe para 64px, só com os ícones; o nome vira Tooltip |
| Fixa | `none` | Não encolhe |

**Lado:** `left` (padrão) ou `right`.

**Tamanhos do item do menu**

| Tamanho | Altura | Identificador | Texto |
|---|---|---|---|
| Pequeno | 28px | `sm` | 12px |
| Médio | 32px | `default` (padrão) | 14px |
| Grande | 48px | `lg` | 14px |

Item do submenu: 28px de altura, com texto de 12px (`sm`) ou 14px (`md`, padrão).

**Aparência do item:** uma só, `default` (sem borda). O `outline` (fundo da página com contorno de 1px) sai do DS (decidido em 18/12/2026): continua funcionando, deprecado, até a próxima versão maior. Não use em tela nova.

Variante, modo e tamanho: siga os padrões do código (barra, some e médio).

## Especificação

**Anatomia**

1. **Barra:** o contêiner, na altura da tela.
2. **Cabeçalho** (opcional): marca, seletor ou busca no topo.
3. **Busca** (opcional): campo de 32px.
4. **Conteúdo:** a parte que rola, com os grupos.
5. **Grupo:** um conjunto de itens com rótulo.
6. **Rótulo do grupo.**
7. **Ação do grupo** (opcional): um botão de ícone ao lado do rótulo.
8. **Menu:** a lista de itens.
9. **Item:** ícone, nome e, se houver, contagem e ação.
10. **Contagem** (opcional), à direita do item.
11. **Ação do item** (opcional): botão de ícone à direita, que pode aparecer só no hover.
12. **Submenu:** a lista de segundo nível, com uma linha à esquerda.
13. **Separador** entre grupos.
14. **Rodapé** (opcional): conta, configurações.
15. **Gatilho:** o botão que abre e fecha a barra.
16. **Trilho:** uma faixa fina na borda da barra que também abre e fecha com o clique.
17. **Área do conteúdo:** a página, ao lado da barra.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Largura aberta | 256px | variável própria da Sidebar, 16rem |
| Largura só ícones | 64px | variável própria da Sidebar, 4rem |
| Largura no celular | 288px | 18rem |
| Altura | a da tela | `h-svh` |
| Espaço da `floating` e da `inset` | 8px | `p-2` |
| Cabeçalho e rodapé | 8px de espaço interno, 8px entre as partes | `p-2`, `gap-2` |
| Conteúdo | 8px entre os grupos | `gap-2` |
| Grupo | 8px de espaço interno | `p-2` |
| Rótulo do grupo | 32px de altura, 8px nas laterais | `h-8`, `px-2` |
| Menu | 4px entre os itens | `gap-1` |
| Item | 8px de espaço interno, 8px entre ícone e nome, raio de 8px | `p-2`, `gap-2`, `rounded-md` |
| Item no modo só ícones | 32px por 32px, centralizado | `size-8` |
| Ícone do item | 16px | `size-4` |
| Contagem | 20px de altura, no mínimo 20px de largura, raio de 8px | `h-5`, `min-w-5`, `rounded-md` |
| Ação do grupo e do item | 20px, ícone de 16px | `w-5` |
| Submenu | 16px de margem nas laterais, 8px de espaço nas laterais e 4px em cima e embaixo, linha de 1px à esquerda | `mx-4`, `px-2`, `py-1`, `border-l` |
| Item do submenu | 28px de altura, 8px nas laterais | `h-7`, `px-2` |
| Separador no modo só ícones | 32px de largura, centralizado, 4px em cima e embaixo | `w-8`, `my-1` |
| Gatilho | 28px, ícone de painel | `size-7` |
| Trilho | 16px de largura, linha de 2px no hover | `w-4` |
| Área do conteúdo na `inset` | 8px de margem, raio de 16px | `m-2`, `rounded-xl` |
| Busca | 32px | `h-8` |
| Item e item do submenu, abaixo de 768px | no mínimo 44px de altura (decisão 18) | `max-md:min-h-11` |
| Ações e gatilho, abaixo de 768px | área de toque de 44px, sem mudar o desenho | `touch-target` nas ações; o `Button` do gatilho já tem a área |

**Cores**

| Parte | Estado | Texto | Fundo | Outros |
|---|---|---|---|---|
| Barra | | `--sidebar-foreground` | `--sidebar` | borda `--sidebar-border` |
| Rótulo do grupo | | `--sidebar-foreground` a 70% | | |
| Item | Padrão | `--sidebar-foreground` a 60% | transparente | |
| Item | Hover e pressionado | `--sidebar-accent-foreground` | `--sidebar-accent` | |
| Item | Atual | `--sidebar-accent-foreground`, peso 500 | `--sidebar-accent` | ícone preenchido |
| Item | Desabilitado | `--disabled-text` (decisão 18) | transparente | |
| Item | Foco | | | contorno de 2px em `--ring`, afastado 2px |
| Item `outline` (deprecado) | Padrão | | `--background` | contorno de 1px em `--sidebar-border` |
| Item `outline` (deprecado) | Hover | `--sidebar-accent-foreground` | `--sidebar-accent` | contorno de 1px em `--sidebar-accent` |
| Item do submenu | Padrão | `--sidebar-foreground` a 60% | | ícone em `--sidebar-accent-foreground` |
| Item do submenu | Atual | `--sidebar-accent-foreground` | `--sidebar-accent` | |
| Contagem | | `--sidebar-foreground`; no item atual ou em hover, `--sidebar-accent-foreground` | | |
| Linha do submenu e separador | | | | `--sidebar-border` |
| `floating` | | | | borda `--sidebar-border`, raio de 12px, sombra `--shadow-card` |
| Área do conteúdo na `inset` | | | `--background` | sombra `--shadow-card`; o fundo atrás vira `--sidebar` |

**Tipografia**

| Parte | Estilo |
|---|---|
| Item `default` e `lg`, item do submenu `md` | `text-body` (14/20px); no código, `text-sm`. No item atual, peso 500 |
| Item `sm`, item do submenu `sm` | `text-body-sm` (12/16px); no código, `text-xs` |
| Rótulo do grupo e contagem | `text-caption` (12/16px, peso 500); no código, `text-xs font-medium` |

**Tempos**

| O quê | Valor |
|---|---|
| Abrir e fechar (largura e posição) | `--duration-base` (200ms), curva `--ease-standard` |
| Rótulo do grupo sumindo no modo só ícones | `--duration-base` (200ms), curva `--ease-standard` |
| Tooltip no modo só ícones | aparece depois de 500ms |
| Movimento reduzido | abre e fecha na hora |

## Conteúdo

- **Nome do item: substantivo curto**, o nome da tela ("Chamados", "Relatórios"). Primeira letra maiúscula, o resto minúsculo.
- **Ícone em todos os itens de primeiro nível**: no modo só ícones, é o que sobra na tela.
- **Rótulo de grupo** curto, sem caixa alta.
- **No máximo 2 ou 3 níveis** de hierarquia (`ds-components_v4.md`). O submenu é o segundo nível.
- **Contagem** só com número, quando há o que contar.
- Textos padrão para o leitor de tela: "Alternar barra lateral" (gatilho e trilho), "Barra lateral" e "Exibe a barra lateral no celular." (título e descrição do painel no celular). Podem ser trocados e vêm em pt-BR.

## Estados

| Estado | Como fica |
|---|---|
| Aberta | Largura de 256px, com nomes e rótulos |
| Fechada, `offcanvas` | Fora da tela; o conteúdo ocupa a largura toda |
| Fechada, `icon` | 64px, só ícones; rótulos de grupo, submenus, contagens e ações somem; o nome do item aparece em Tooltip |
| Item atual | Fundo `--sidebar-accent`, texto mais forte e ícone preenchido |
| Item com hover | Fundo `--sidebar-accent` |
| Item desabilitado | Texto em `--disabled-text`, sem opacidade, sem clique (decisão 18) |
| Item com foco | Contorno de 2px em `--ring` (decisão 18) |
| Carregando | Itens de Skeleton com ícone opcional e barra de texto de largura variada |
| Painel no celular | Abre por cima, pela esquerda, como um Sheet |

## Comportamento e teclado

- **Abre e fecha pelo gatilho, pelo trilho ou pelo atalho Ctrl+B** (Cmd+B no Mac).
- **O estado aberto ou fechado fica guardado** no navegador por 7 dias.
- **No modo só ícones**, o nome do item aparece num Tooltip à direita, depois de 500ms.
- **Ação do item só no hover** (opcional): aparece também quando o item tem foco ou o menu dele está aberto; no celular, fica sempre à vista.
- **Teclado:** Tab passa pelos itens na ordem da tela; Enter ativa. O trilho não entra no Tab: o gatilho e o atalho fazem a mesma coisa.

## Responsivo

- **Abaixo de 768px**, a Sidebar vira um painel que abre por cima, pela esquerda, com 288px (Sheet pela esquerda, só para navegação, decisão 13). O gatilho abre o painel.
- **A partir de 768px**, ocupa a lateral e empurra o conteúdo (`sidebar`) ou fica ao lado dele (`floating` e `inset`).
- Quando há Sidebar, ela tem 256px e o conteúdo respeita essa área (fundamentos, seção 4).
- **Área de toque de 44px** no celular, em todo item, ação e gatilho (decisão 18). Opção que ocupa a largura ganha a altura de 44px na própria linha.

## Acessibilidade

- **A barra é uma região de navegação** (`nav`) com nome acessível, e o menu é uma lista (`ul` e `li`).
- **O item da página atual tem** `aria-current="page"`.
- O gatilho tem nome acessível ("Alternar barra lateral").
- O painel do celular é um diálogo com título e descrição só para o leitor de tela.
- No modo só ícones, o nome do item continua sendo o nome acessível; o Tooltip é só para quem vê.
- Ícones decorativos, escondidos do leitor de tela.
- Foco sempre visível (decisão 18).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Cabeçalho global como navegação de produto do CITSmart X AI | Sidebar como menu de produto do CITSmart X AI |
| Ícone em todo item de primeiro nível | Itens sem ícone num modo que encolhe para ícones |
| No máximo 2 ou 3 níveis | Submenu dentro de submenu |
| Item atual marcado na tela e para o leitor de tela | Item atual só pela cor |
| Tabs para as seções de uma página | Sidebar para trocar abas de uma página |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/sidebar.tsx`, o componente oficial do shadcn (base Base UI), com o hook `useIsMobile` (`registry/cit/hooks/use-mobile.ts`, corte em 768px). Cores pelos tokens `--sidebar-*` do tema.

| Parte | Componente | Props |
|---|---|---|
| Estado | `SidebarProvider` | `defaultOpen` (padrão `true`), `open`, `onOpenChange` |
| Barra | `Sidebar` | `side` (`left` ou `right`), `variant` (`sidebar`, `floating`, `inset`), `collapsible` (`offcanvas`, `icon`, `none`), `mobileTitle`, `mobileDescription`, `navLabel` (nome do `nav`, padrão "Barra lateral") |
| Gatilho e trilho | `SidebarTrigger`, `SidebarRail` | `label` (padrão "Alternar barra lateral") |
| Partes | `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarSeparator`, `SidebarInput`, `SidebarInset` | |
| Grupo | `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent` | `render` no rótulo e na ação |
| Menu | `SidebarMenu`, `SidebarMenuItem` | |
| Item | `SidebarMenuButton` | `isActive`, `variant` (`default`; `outline` com `@deprecated`, sai na próxima versão maior), `size` (`sm`, `default`, `lg`), `tooltip`, `render` (para virar link) |
| Extras do item | `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSkeleton` | `showOnHover` na ação; `showIcon` no Skeleton |
| Submenu | `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton` | `isActive`, `size` (`sm`, `md`) |
| Hook | `useSidebar` | `state`, `open`, `setOpen`, `openMobile`, `isMobile`, `toggleSidebar` |

```tsx
<SidebarProvider>
  <Sidebar collapsible="icon">
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Operação</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Chamados" render={<a href="/chamados" />}>
              <Inbox />
              <span>Chamados</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarRail />
  </Sidebar>
  <SidebarInset>…</SidebarInset>
</SidebarProvider>
```

O que o React já faz sozinho:
- Guarda o estado no cookie `sidebar_state` (7 dias) e liga o atalho Ctrl+B ou Cmd+B.
- Abaixo de 768px, troca a barra por um `Sheet` com título e descrição em `sr-only`.
- No modo `icon`, mostra o `tooltip` do item só com a barra fechada e fora do celular, com o atraso de 500ms do `TooltipProvider`.
- Desabilitado em `--disabled-text`, sem opacidade; foco com `focus-visible:focus-ring`.
- A barra é um `nav` com o nome do `navLabel`, nas três formas (fixa, recolhível e painel do celular).
- O `isActive` do item e do item do submenu põe `aria-current="page"` (e o `data-active` do desenho).
- Abaixo de 768px, item e item do submenu com 44px de altura mínima; ações com `touch-target`.

## O que muda no código

Nada pendente.
