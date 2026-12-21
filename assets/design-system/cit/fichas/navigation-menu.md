# Navigation Menu

**Para que serve:** a fila de domínios do menu do produto no cabeçalho global, em que cada domínio abre a lista das suas telas.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Onde cabe no ecossistema

A navegação do CITSmart X AI é o **cabeçalho global**, sem menu lateral (decisão de 14/12). O produto não monta a própria barra: usa o cabeçalho e preenche só os domínios e as telas (ficha do cabeçalho global).

- **Cabe:** dentro do cabeçalho global, como a peça do **menu do produto**. A ficha do cabeçalho lista o Navigation Menu entre as peças do componente novo.
- **Não cabe:** solto numa tela, como segunda barra de navegação, como menu lateral ou para navegar entre partes de uma mesma tela.

Quem desenha uma tela de produto não usa o Navigation Menu diretamente. Usa o cabeçalho global.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Montar o menu do produto dentro do cabeçalho global: no ITSM, os domínios "Atendimento", "Problemas" e "Mudanças", cada um abrindo as suas telas | Navegar entre partes da mesma tela (Dados, Histórico, Anexos) → **Tabs** (Guia 2) |
| | Uma barra de navegação própria do produto → **Cabeçalho global** |
| | Menu lateral → não existe mais (decisão de 14/12). Toda navegação fica no cabeçalho |
| | Ações sobre um item ou da tela → **Dropdown Menu** (Guia 4) ou botões no conteúdo |
| | Ir para uma tela por busca → **Command** (Guia 1), pela busca do cabeçalho |
| | Um link solto no conteúdo → **Link** (Guia 5) |
| | Mostrar onde a pessoa está no meio do conteúdo → **Breadcrumb**, opcional e nunca na home |

**Fora do cabeçalho global, não se usa.** O Navigation Menu só existe dentro do cabeçalho; um portal sem o cabeçalho também não monta o menu solto (decidido em 17/12/2026).

**Parecidos:** Guia 5 (ir ou fazer). A ficha do **Cabeçalho global** é a regra da barra.

## Variantes

Nenhuma no código. A orientação é sempre horizontal no cabeçalho.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | **Menu**: o conjunto | Sim |
| 2 | **Fila** de domínios | Sim |
| 3 | **Posição** na fila | Sim, uma por domínio |
| 4 | **Domínio que abre telas**: um botão, com a seta para baixo à direita | Sim, quando o domínio tem telas |
| 5 | **Seta** do domínio | Junto do domínio |
| 6 | **Painel das telas** de cada domínio | Junto do domínio |
| 7 | **Tela**: um link, só com o nome, sem descrição embaixo | Sim |
| 8 | **Painel flutuante**: a caixa que mostra o painel do domínio aberto, montada pelo próprio menu | Automático |

**Domínio sem telas** é aceito: vira um link direto na fila, sem seta e sem painel (decidido em 17/12/2026).

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Fila, espaço entre os domínios | 4px | `gap-1` |
| Domínio, altura | 40px, como os botões do cabeçalho global, com área de toque mínima | `h-10`, `touch-target` |
| Domínio, espaço interno | 16px nas laterais, 8px em cima e embaixo | `px-4 py-2` |
| Domínio, raio | 8px | `rounded-md` (`--radius`) |
| Ícone do domínio | 16px, à esquerda do nome, a 8px dele (decidido em 18/12/2026) | `size-4`, `me-2` |
| Seta | 16px, a 4px do texto, centrada; gira 180 graus em 300ms | `size-4`, `ms-1`, `--duration-slow` |
| Painel flutuante, distância do domínio | 8px, embaixo, alinhado ao início | deslocamento de 8 |
| Painel flutuante, raio e borda | 8px, borda de 1px | `rounded-md`, `border` |
| Painel flutuante, deslocamento entre domínios | 300ms, curva padrão | `--duration-slow`, `--ease-standard` |
| Painel flutuante, ao abrir e fechar | cresce de 90% e aparece em 200ms | `scale-90`, `opacity-0`, `--duration-base` |
| Painel das telas, troca de domínio | desliza metade da largura para o lado do novo domínio e aparece, em 200ms | `data-activation-direction`, `--duration-base` |
| Painel das telas, espaço interno | 8px | `p-2` |
| Tela, espaço interno | 8px | `p-2` |
| Tela, raio | 4px | `rounded-sm` (`--radius` - 4px) |
| Ícone na tela | 16px | `size-4` |

### Cores por estado

| Parte e estado | Texto | Fundo | Outros |
|---|---|---|---|
| Domínio, fechado | herdado do cabeçalho | `--background` | |
| Domínio, hover | `--accent-foreground` | `--accent` | |
| Domínio, foco | `--accent-foreground` | `--accent` | contorno de 2px em `--ring`, afastado 2px |
| Domínio, aberto | `--accent-foreground` | `--accent` a 50% (no hover e no foco, `--accent`) | |
| Painel flutuante | `--popover-foreground` | `--popover` | borda `--border`, sombra `--shadow-priority` |
| Tela, hover e foco | `--accent-foreground` | `--accent` | |
| Tela atual | `--accent-foreground` | `--accent`, como no `NavbarLink` do arquivo de referência | |
| Ícone na tela | `--muted-foreground` | | |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Domínio | `text-label` (14/20px, peso 500) | `text-sm font-medium` |
| Tela | `text-body` (14/20px, peso 400) | `text-sm` |

## Conteúdo

- **Domínio com ícone** no título, à esquerda do nome, com 16px (decidido em 18/12/2026). O clique abre as telas do domínio (ficha do cabeçalho global).
- **Telas só com texto, sem ícone.**
- **Nome do domínio:** substantivo curto, do vocabulário do produto ("Atendimento", "Mudanças"). Primeira letra maiúscula, o resto minúsculo.
- **Nome da tela:** o mesmo título que a tela mostra no topo ("Fila de chamados", "Base de conhecimento").
- **Sem descrição embaixo do nome da tela.** A tela mostra só o nome (decidido em 17/12/2026).
- **Até 7 domínios na fila e até 12 telas por domínio** (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Domínio com a seta para baixo | Padrão |
| Hover | Fundo `accent` no domínio ou na tela | Ponteiro em cima |
| Foco | Fundo `accent` e contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Domínio com fundo `accent` a 50%, seta virada para cima, painel embaixo | Clique ou teclado (ver "Comportamento") |
| Atual | O domínio da tela atual marcado como ativo; a tela atual com `aria-current="page"` (ficha do cabeçalho global). O visual segue o arquivo de referência `topbar-padrao.html` | Sempre que a pessoa está numa tela do domínio |
| Desabilitado | Não existe. Domínio ou tela a que a pessoa não tem acesso não aparece no menu (decidido em 17/12/2026) | Nunca |

## Comportamento

- **Abre só pelo clique** (ficha do cabeçalho global). Passar o ponteiro não abre o painel nem troca de domínio (decidido em 17/12/2026).
- **Teclado:** Tab passa pelos domínios. Enter, Espaço ou seta para baixo abrem o painel; Tab passa pelas telas; **Esc fecha e devolve o foco ao domínio** (RQ-08 e RQ-31).
- **Um painel aberto por vez.** Abrir um domínio fecha o outro, e abrir qualquer painel do cabeçalho fecha os demais (ficha do cabeçalho global).
- **Trocar de domínio com o painel aberto** move o painel para o novo domínio, sem fechar e abrir.
- **O clique numa tela leva à tela** e fecha o painel. O menu só navega: não executa ação.
- **Animação:** o painel cresce de 90% e aparece; com movimento reduzido, abre de uma vez, sem girar a seta e sem deslizar entre domínios.

## Responsivo

As larguras são as do cabeçalho global:

| Largura | Como fica |
|---|---|
| 1440px ou mais | Fila de domínios completa |
| 1280 a 1439px | Fila completa; a marca fica só com o símbolo |
| 640 a 1279px | Os domínios saem da fila e vão para o botão de menu |
| Abaixo de 640px | Menu em tela cheia, em acordeão, com a ajuda no pé |

O Navigation Menu só aparece a partir de 1280px. Abaixo disso, o cabeçalho troca por outro formato. Qual componente monta o botão de menu e o acordeão: ficha do cabeçalho global.

## Acessibilidade

- O menu do produto fica num `<nav>` com nome: "Navegação do {Produto}" (ficha do cabeçalho global).
- **Tela atual com `aria-current="page"`**, não só a cor.
- O domínio é um botão que abre e fecha, com o estado anunciado (`aria-expanded`); as telas são links.
- A seta é decorativa e fica escondida do leitor de tela.
- Foco sempre visível, no domínio e na tela.
- Contraste AA no claro e no escuro (RQ-30), com a primária da decisão 17.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Menu do produto dentro do cabeçalho global | Uma segunda barra de navegação abaixo do cabeçalho |
| "Atendimento" com ícone, abrindo "Fila de chamados" sem ícone | Ícone em cada tela do painel |
| Tabs para Dados, Histórico e Anexos do chamado | Navigation Menu para trocar de seção na mesma tela |
| Ações da tela no conteúdo | "Novo chamado" como item do menu |
| Tela atual com `aria-current="page"` | Tela atual marcada só pela cor |
| Esc fecha e o foco volta ao domínio | Painel que só fecha clicando fora |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/navigation-menu.tsx`, sobre o Navigation Menu do Base UI.

| Parte | Componente | Props |
|---|---|---|
| Menu | `NavigationMenu` | `align` (padrão `start`); monta sozinho o painel flutuante |
| Fila | `NavigationMenuList` | |
| Posição | `NavigationMenuItem` | |
| Domínio que abre telas | `NavigationMenuTrigger` | |
| Painel das telas | `NavigationMenuContent` | |
| Ícone do domínio | `icon` do `NavigationMenuTrigger` | sai com 16px, a 8px do nome, com `aria-hidden` |
| Tela | `NavigationMenuLink` | `href`, `active` (põe `aria-current="page"`) |
| Painel flutuante | `NavigationMenuViewport` e `NavigationMenuPositioner` | `side` (padrão `bottom`), `sideOffset` (padrão 8), `align`, `alignOffset` |
| Estilo do domínio | `navigationMenuTriggerStyle` | para um `NavigationMenuLink` direto na fila |

```tsx
<nav aria-label="Navegação do ITSM">
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger icon={<HeadsetIcon />}>Atendimento</NavigationMenuTrigger>
        <NavigationMenuContent>
          <NavigationMenuLink href="/fila" active>Fila de chamados</NavigationMenuLink>
          <NavigationMenuLink href="/kb">Base de conhecimento</NavigationMenuLink>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</nav>
```

O que o React já faz sozinho:
- O Base UI abre e fecha o painel, dá o teclado (Enter, Espaço, seta para baixo, Esc com o foco de volta ao domínio), anuncia o estado do domínio e move o painel entre domínios sem fechar.
- Abre só pelo clique ou pelo teclado: o `NavigationMenu` cancela a abertura e a troca de domínio pelo ponteiro, que o Base UI faria depois de 50ms. O `onValueChange` de quem monta não recebe essas mudanças canceladas.
- O painel das telas desliza para o lado do novo domínio pelo `data-activation-direction` do Base UI; com movimento reduzido, a seta, o painel e o deslocamento entre domínios não animam.
- O `NavigationMenuIndicator` está `@deprecated`: montava uma seta sobre o ícone do gatilho, que não é seta de indicação. Sai na próxima versão maior.
- A seta do domínio já sai com `aria-hidden`.
- O ícone do domínio (`icon`) sai com 16px (decidido em 18/12/2026) e `aria-hidden`. Um ícone passado direto nos filhos do domínio também fica com 16px, mas sem o espaço de 8px: prefira o `icon`.
- O `NavigationMenuLink` fica numa linha (`flex items-center`): a tela mostra só o nome, e uma descrição passada nos filhos não empilha embaixo.
- O `NavigationMenuList` e o `NavigationMenuContent` contam os domínios e as telas e avisam no console, só no desenvolvimento, quando passam de 7 domínios ou de 12 telas por domínio.
- As medidas desta ficha foram lidas do código.

## O que muda no código

Nada pendente.
