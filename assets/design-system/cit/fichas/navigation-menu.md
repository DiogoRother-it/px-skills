# Navigation Menu

**Para que serve:** a fila de domínios do menu do produto no cabeçalho global, em que cada domínio abre a lista das suas telas.
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/navigation-menu.tsx`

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

Outro uso fora do cabeçalho global (um portal sem o cabeçalho, por exemplo): **A decidir pela UX**.

**Parecidos:** Guia 5 (ir ou fazer). A ficha do **Cabeçalho global** é a regra da barra.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Menu | `NavigationMenu` | Sim |
| Fila | `NavigationMenuList` | Sim |
| Posição | `NavigationMenuItem` | Sim, uma por domínio |
| Domínio que abre telas | `NavigationMenuTrigger`, com a seta para baixo à direita | Sim, quando o domínio tem telas |
| Painel das telas | `NavigationMenuContent` | Junto do gatilho |
| Tela | `NavigationMenuLink` | Sim |
| Painel flutuante | `NavigationMenuViewport` (montado pelo próprio `NavigationMenu`) | Automático |

**Domínio sem telas** é um `NavigationMenuLink` direto na fila, sem seta. Se o menu do produto aceita domínio sem telas: **A decidir pela UX** (a ficha do cabeçalho só fala de domínios com subitens).

## Variantes

Nenhuma no código. A orientação é sempre horizontal no cabeçalho.

## Conteúdo

- **Domínio com ícone** no título, à esquerda do nome. O clique abre as telas do domínio (ficha do cabeçalho global).
- **Telas só com texto, sem ícone.**
- **Nome do domínio:** substantivo curto, do vocabulário do produto ("Atendimento", "Mudanças"). Primeira letra maiúscula, o resto minúsculo.
- **Nome da tela:** o mesmo título que a tela mostra no topo ("Fila de chamados", "Base de conhecimento").
- Descrição curta embaixo do nome da tela (o `NavigationMenuLink` aceita): **A decidir pela UX**.
- Quantos domínios cabem na fila e quantas telas por domínio: **A decidir pela UX**.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Domínio com a seta para baixo | Padrão |
| Hover | Fundo `accent` no domínio ou na tela | Ponteiro em cima |
| Foco | Fundo `accent` e contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Domínio com fundo `accent` a 50%, seta virada para cima, painel embaixo | Clique, teclado ou ponteiro (ver "Comportamento") |
| Atual | O domínio da tela atual marcado como ativo; a tela atual com `aria-current="page"` (ficha do cabeçalho global). O visual segue o arquivo de referência `topbar-padrao.html` | Sempre que a pessoa está numa tela do domínio |
| Desabilitado | Texto em `--disabled-text` no domínio, sem opacidade (decisão 18) | **A decidir pela UX** se existe: a ficha do cabeçalho diz que, sem o dado, a parte não aparece |

## Comportamento

- **Abrir pelo clique** (ficha do cabeçalho global). O código abre também **ao passar o ponteiro**, depois de 50ms (padrão do Base UI). Se o ponteiro abre: **A decidir pela UX**.
- **Teclado:** Tab passa pelos domínios. Enter, Espaço ou seta para baixo abrem o painel; Tab passa pelas telas; **Esc fecha e devolve o foco ao domínio** (RQ-08 e RQ-31).
- **Um painel aberto por vez.** Abrir um domínio fecha o outro, e abrir qualquer painel do cabeçalho fecha os demais (ficha do cabeçalho global).
- **Trocar de domínio com o painel aberto** move o painel para o novo domínio, sem fechar e abrir.
- **O clique numa tela leva à tela** e fecha o painel. O menu só navega: não executa ação.
- **Animação:** o painel cresce de 90% e aparece; com movimento reduzido, deve abrir de uma vez.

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
- **Tela atual com `aria-current="page"`**, não só a cor. O `NavigationMenuLink` faz isso com a prop `active`.
- O domínio é um botão que abre e fecha, com o estado anunciado; as telas são links.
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

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: fila com 4px entre os domínios. Domínio com 36px de altura, 16px nas laterais, texto de 14px peso 500, cantos `rounded-md`, fundo `background`; seta de 16px a 4px do texto, gira 180 graus em 300ms. Painel a 8px do domínio, alinhado ao início, cantos `rounded-md`, borda, fundo `popover`, sombra `shadow` do Tailwind, 8px de espaço interno. Tela com 8px de espaço, texto de 14px, 4px entre título e descrição, cantos `rounded-sm`, ícone de 16px em `muted-foreground`.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem entrada na documentação:** está na lista dos sem regra. A documentação antiga só diz "Navbar = NavigationMenu + layout próprio". Com a decisão de 14/12, ele é peça do cabeçalho global.
- **Animação entre domínios não funciona:** o `NavigationMenuContent` usa atributos do Radix (`data-[motion=from-start]` e parecidos). O Base UI 1.8.0 marca a direção com `data-activation-direction`. Trocar.
- **Classes que nunca valem:** o `NavigationMenuContent` tem um bloco inteiro em `group-data-[viewport=false]`, também do Radix. O `NavigationMenu` do Base UI não tem essa opção. Tirar ou reescrever.
- **`NavigationMenuIndicator` usa a parte errada:** monta a seta de indicação sobre o `NavigationMenu.Icon`, que no Base UI é o ícone do gatilho. Conferir se aparece; tirar ou trocar pela parte de seta.
- **Altura do domínio:** 36px (`h-9`), fora da escala de 24, 32, 40 e 48 (decisão 3). Os botões do cabeçalho global têm 40px. Alinhar com o arquivo de referência.
- **Sombra:** usa a `shadow` do Tailwind; os menus do @cit usam `shadow-priority` (correção 3.5, trocar as sombras do Tailwind).
- **Abre ao passar o ponteiro:** padrão do Base UI. Depende da decisão da UX acima.
- **Domínio sem ícone:** o gatilho não tem lugar para o ícone; cada tela monta o seu.
- **Tela atual:** pinta o fundo `accent` a 50%. Seguir o arquivo de referência do cabeçalho, como no `NavbarLink`.
- **Corte de 768px:** o painel muda de forma em `md` (768px). O cabeçalho usa 640, 1280 e 1440px.
- **Movimento reduzido:** falta o `motion-reduce` na seta, no painel e no deslocamento entre domínios.
- **Exemplo da vitrine:** "Catálogo" e "Docs" soltos no card, fora de um cabeçalho. Trocar por um menu do produto do ITSM dentro do cabeçalho global.
