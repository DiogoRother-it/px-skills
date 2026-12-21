# DS Foundations v4

> **O que é este arquivo**
> Define os elementos fundamentais que sustentam todas as interfaces — cores, tipografia, espaçamento, ícones, grid, motion, border radius, sombras e princípios de UX.
> São as regras de base. Nenhum componente ou pattern existe fora dessas definições.
> Idêntico ao `ds-foundations.md` original, exceto a seção 5 (Ícones), atualizada para a stack shadcn/ui.
>
> **Hierarquia dos documentos**
> `ds-foundations_v4.md` (este) → base visual e princípios, agnóstico de produto
> `ds-components_v4.md` → specs de comportamento de componente + mapeamento shadcn/ui
> `ds-patterns.md` → estruturas de tela reutilizáveis
> `uikit-[projeto].html` → tokens reais de cor e componentes implementados (prevalece sobre este arquivo para valores visuais)
> `Engineering-directives_v4.md` → como essas regras viram código na stack shadcn/ui

---

## Tokens em qualquer stack

Os fundamentos valem para qualquer stack (decisão 22). Os tokens existem em dois formatos, com os mesmos nomes e valores:

| Formato | Arquivo | Para quem |
|---|---|---|
| Variáveis CSS | `registry/cit/theme/brands.css` | Qualquer app web. É a fonte |
| JSON no padrão DTCG | `registry/cit/theme/tokens.json` | Qualquer stack ou ferramenta de tokens (Style Dictionary, Tokens Studio, preset do Tailwind, Angular, app nativo) |

O JSON é gerado do CSS (`node scripts/build-tokens.mjs`, que roda no build) e traz, para cada marca, o tema claro e o escuro já resolvidos. Um teste falha se os dois saírem de sincronia. O nome do token é o mesmo nos dois: `primary` no JSON é `--primary` no CSS.

## 1. Cores

### O que é
Sistema de tokens visuais que comunicam identidade, hierarquia, estados e feedback. Cores nunca devem ser usadas de forma arbitrária — sempre por papel semântico.

### Papéis semânticos
- **Primary** → ações principais e destaque
- **Neutral** → textos, backgrounds, bordas
- **Feedback / Success** → confirmações e estados positivos
- **Feedback / Error** → erros e estados destrutivos
- **Feedback / Warning** → alertas e atenção necessária
- **Feedback / Info** → informações complementares
- **Disabled** → cores próprias, sem opacidade (decisão 18 da UX, 2026-12-15, que substitui a decisão 4). Botões, controles e campos usam `--disabled-bg` (fundo), `--disabled-border` (borda), `--disabled-text` (texto e marcador) e `--disabled-fill` (caixa do Checkbox, bolinha do Radio e trilho do Switch), no claro e no escuro. Botão com fundo fica com fundo, borda e texto de desabilitado (o Primário e o Perigo também ficam cinza); Fantasma e Link, só o texto. Item de menu, aba e opção, só o texto. Rótulo e ajuda de campo desabilitado também em `--disabled-text`. Os tokens ficam no `:root` do tema e valem para qualquer marca

### Regras de uso
- Usar cores por papel semântico, não por aparência ("quero essa cor porque é bonita" não é critério)
- Sempre usar tokens (`var(--token)`), nunca valores hexadecimais hardcoded
- Garantir contraste mínimo WCAG AA entre texto e fundo
- **Texto secundário** (`--muted-foreground`): `#63636b` no claro (5,95:1 sobre o fundo branco) e `#a1a1aa` no escuro (7,76:1 sobre o fundo `#09090b`). Os dois passam do piso de 4,5:1 da WCAG AA, então o texto secundário vale para qualquer texto, sem exceção (decidido em 17/12/2026)
- Não usar cor como único indicador de estado — sempre combinar com texto ou ícone
- Limitar número de cores competindo na mesma tela
- **Disabled:** sempre com as cores de desabilitado, nunca com opacidade (ver acima)
- **Cor de cada produto:** definida pela diretoria (decidido em 14/12/2026). O PX e o dev não escolhem a cor de um produto; ela entra no tema pela marca, como as outras cores

### Hierarquia visual por cor
- Alta ênfase → cores mais fortes (primary)
- Média ênfase → neutros mais escuros
- Baixa ênfase → neutros claros

### Hover do controle desligado
`--input-hover` é um tom acima do `--input`, para o hover do trilho desligado do Switch (decidido em 17/12/2026). No claro, `#52525b` (7,73:1 sobre o branco). No escuro clareia, como o `--primary-hover`: `#a1a1aa`, que a 80% sobre o fundo dá 5,29:1, com a bolinha a 3,42:1 sobre o trilho. O trilho desligado, sem hover, é o `--input` cheio no escuro: 3,8:1 sobre o card (decidido em 20/12/2026).

### Texto na cor da marca
`--primary-ink` é o texto na cor da marca: link, Botão Link, página atual do Breadcrumb, identificador clicável do Table Cards, ação do Toast, link de suporte do Exception State, links do Rich Text Editor (decidido em 21/12/2026). Ele garante 4,5:1 sobre `--background`, `--card`, `--page`, `--muted` e `--accent`, no claro e no escuro, nas duas marcas. Ícone e borda seguem no `--primary`, que só precisa de 3:1. Sem marca, o `--primary-ink` é o próprio `--primary` do tema.

| Marca e tema | Valor | `--background` | `--card` | `--page` | `--muted` | `--accent` |
|---|---|---|---|---|---|---|
| centralit, claro | `#2e7d0d` (o próprio `--primary`) | 5,18:1 | 5,18:1 | 4,71:1 | 4,71:1 | 4,84:1 |
| centralit, escuro | `#78a853` (o `--primary` dava 4,45:1 sobre o `--accent`) | 7,13:1 | 6,59:1 | 7,13:1 | 5,34:1 | 5,05:1 |
| run2biz, claro | `oklch(0.53 0.13 245.792)` (o `--primary` dava 4,13:1 sobre o `--page`) | 5,21:1 | 5,21:1 | 4,74:1 | 4,74:1 | 4,78:1 |
| run2biz, escuro | `oklch(0.68 0.12 245.8)` (o próprio `--primary`) | 6,99:1 | 6,46:1 | 6,99:1 | 5,24:1 | 5,28:1 |

Medido no navegador, com a cor composta sobre o fundo real. Também passa sobre o `--popover` (5,18:1, 5,95:1, 5,21:1 e 5,84:1) e sobre o `--destructive-bg` (4,73:1, 5,63:1, 4,77:1 e 5,53:1).

### Marca run2biz
A run2biz tem todos os tokens que o `centralit` define, para não depender do tema do shadcn. Os neutros (zinco), o raio, o `--input` e os gráficos 2 a 5 são os do `centralit`; o que é cor de marca sai do azul da primária. Status, desabilitado e sombras vêm da base do tema. Contraste dos pares novos:

| Par | Claro | Escuro |
|---|---|---|
| `--accent-foreground` sobre `--accent` (e o mesmo par da barra lateral) | 7,05:1 | 10,52:1 |
| `--foreground` sobre `--background` | 19,90:1 | 18,10:1 |
| `--muted-foreground` sobre `--background` e sobre `--muted` | 5,95:1 e 5,42:1 | 7,76:1 e 5,81:1 |
| `--secondary-foreground` sobre `--secondary` | 18,10:1 | 13,55:1 |
| `--input` sobre `--background` | 4,83:1 | 4,12:1 |
| `--border-brand` sobre `--background` | 3,61:1 | 3,34:1 |
| `--chart-1` sobre `--background` e sobre `--card` | 4,54:1 | 6,97:1 e 6,44:1 |

> **Tokens reais de cor vivem no `uikit-[projeto].html`.** Este arquivo define os papéis; o UIKit define os valores.

---

## 2. Tipografia

### O que é
Sistema de estilos de texto que define hierarquia visual, legibilidade e consistência entre produtos. Baseado na fonte **Inter**.

### Escala tipográfica

Tokens do tema (decisão 21), tirados do que os componentes do @cit já usam: nenhuma tela mudou. Em rem, para crescer com o tamanho do texto do painel de acessibilidade. Fonte Inter (decisões 12 e 17).

| Estilo | Classe | Tamanho / linha | Peso | Letras | Onde o código já usa |
|---|---|---|---|---|---|
| Display | `text-display` | 32 / 40px | 600 | 0 | Nenhum componente usa hoje |
| Título 1 | `text-title-1` | 24 / 32px | 600 | 0 | Título da página (Page Header), tela de exceção, telas de acesso; valor do Metric Card e do Stat Group (com linha de 24px) |
| Título 2 | `text-title-2` | 20 / 28px | 600 | 0 | Título do Empty de página |
| Título 3 | `text-title-3` | 18 / 28px | 600 | 0 | Título do Dialog e do Alert Dialog |
| Título 4 | `text-title-4` | 16 / 24px | 600 | 0 | Título de card, de Empty de seção, do Filter Panel, do passo do Tour e do Internal Control |
| Corpo grande | `text-body-lg` | 16 / 24px | 400 | 0 | Texto digitado nos campos abaixo de 768px (Input, Textarea, Tag Input, Rich Text Editor) |
| Corpo | `text-body` | 14 / 20px | 400 | 0 | Texto padrão do sistema: descrição, célula de tabela, ajuda de campo, campo a partir de 768px |
| Rótulo | `text-label` | 14 / 20px | 500 | 0 | Rótulo de campo, botão, item de menu, aba |
| Corpo pequeno | `text-body-sm` | 12 / 16px | 400 | 0 | Metadados, descrição de item denso, contagem |
| Legenda | `text-caption` | 12 / 16px | 500 | 0 | Badge, título de grupo da sidebar, etiqueta |
| Código | `font-mono text-code` | 12 / 16px | 400 | 0 | Número de versão, identificador, chave (Internal Control) |

Cada estilo é um grupo de variáveis no `:root` do tema (`brands.css`): `--type-<estilo>-size`, `--type-<estilo>-line`, `--type-<estilo>-weight` e `--type-<estilo>-tracking` (por exemplo `--type-title-1-size: 1.5rem`). O `@theme` liga cada grupo a uma classe do Tailwind (`text-title-1`), que aplica as quatro medidas de uma vez. `leading-*`, `font-*` e `tracking-*` na mesma classe ainda ganham do estilo (o título do Dialog usa `leading-none`). O `text-code` não troca a família: use junto de `font-mono`.

```tsx
<h1 className="text-title-1 text-foreground">Chamados</h1>
<p className="text-body text-muted-foreground">Abertos nos últimos 7 dias.</p>
<span className="font-mono text-code">v1.3.0</span>
```

Os componentes do @cit hoje escrevem as classes do Tailwind com os mesmos valores (`text-2xl font-semibold` é o Título 1; `text-sm` é o Corpo). Tela nova usa os estilos; trocar as classes dos componentes não muda nada na tela e fica para quando cada um for mexido.

### Regras de uso
- Nunca usar `text-transform: uppercase` — usar `font-weight` e `letter-spacing` para hierarquia
- Nunca pular níveis de hierarquia (H1 → H4 sem H2 e H3)
- Manter line-height adequado para legibilidade (mínimo 1.4 para body)
- 12px não é texto corrido: Corpo pequeno, Legenda e Código ficam com linha de 16px, e o mínimo de 1,4 não vale para eles (decidido em 17/12/2026)
- Limitar variações de peso na mesma tela (máx. 2–3 pesos distintos)
- Em labels e eyebrows: title case (primeira letra de cada palavra em maiúscula), nunca caixa alta completa

### Hierarquia progressiva
Precisa aumentar destaque? → Aumente peso antes de aumentar tamanho. Use cor com moderação.
Precisa reduzir destaque? → Use tons neutros mais suaves. Prefira Caption para informações secundárias.

### Decisões da escala (17/12/2026)
- **Display:** 32px com linha de 40px e peso 600, como os títulos. Nenhum componente usa hoje.
- **Corpo pequeno e Legenda:** ficam os dois estilos, o Corpo pequeno com peso 400 e a Legenda com 500.
- **Linha de 12px:** fica em 16px. 12px não é texto corrido, então o mínimo de 1,4 não vale para ele.
- **Pesos dos títulos:** 600 em todos, do Display ao Título 4.
- **Letras dos títulos:** sem ajuste (0) em todos os títulos. O título do Page Header também perde o `tracking-tight`.
- **Lint de tipografia** (`scripts/check-tipografia.mjs`): 40 e 48px saem; o lint aceita só os tamanhos da escala, de 12 a 32px.

### O que muda no código
- `registry/cit/theme/brands.css`: `--type-display-weight` passa de 700 para 600.
- Page Header: o título perde o `tracking-tight`.
- `scripts/check-tipografia.mjs`: tirar 40 e 48px da lista de tamanhos aceitos.

---

## 3. Espaçamento

### O que é
Escala baseada em múltiplos de 8px que define distâncias entre elementos. Responsável por ritmo visual, organização e hierarquia.

### Escala
| Valor | Uso |
|---|---|
| 4px | Mínimo — detalhes internos, ajustes finos, ícone + texto |
| 8px | Pequeno — itens diretamente relacionados |
| 16px | Padrão — elementos dentro da mesma seção |
| 24px | Separação de blocos distintos |
| 32px | Seções principais |
| 48px+ | Separações de áreas grandes |

### Regras de uso
- **Nunca** usar valores fora da escala (3px, 10px, 13px, 27px, etc.)
- Elementos relacionados → espaçamento menor
- Separação de grupos → espaçamento maior
- Em layouts responsivos: manter proporção da escala, não necessariamente os valores absolutos
- Componentes shadcn/ui vêm com espaçamento próprio por padrão — auditar e ajustar pra essa escala antes de considerar o componente pronto (ver `Engineering-directives_v4.md`)

---

## 4. Grid

### O que é
Sistema de colunas, margens e espaçamentos horizontais que define como elementos são posicionados e como o layout se adapta a diferentes dispositivos.

### Breakpoints

Quatro pontos de quebra, os do Tailwind (decisão 9 da UX, 2026-11-26): **640** (`sm`), **768** (`md`), **1024** (`lg`) e **1280** (`xl`). **Celular é abaixo de 768.**

**Celular (abaixo de 768px)**
- 4 colunas | Margin: 16px | Gutter: 16px
- Layouts simples e lineares, preferir coluna única. A partir de 640px dá para usar duas colunas de cards

**Tablet (768 a 1023px)**
- 8 colunas | Margin: 24px | Gutter: 24px
- Distribuição equilibrada, cards em múltiplas colunas

**Desktop (1024px ou mais; a partir de 1280px, largo)**
- 12 colunas | Margin: 24px | Gutter: 24px
- Quando houver sidebar: fixa em 256px, subtraída da área de conteúdo
- Layouts complexos (dashboards, sistemas) costumam usar sidebar — não é obrigatória

**Widescreen (+1440px)**
- 12 colunas | Margin: 24px (recomendado) | Gutter: 24px
- Quando houver sidebar: fixa em 256px
- O PX pode mudar a margem no produto dele, por exemplo para centralizar o conteúdo com largura máxima em telas largas (decisão do Diogo, 17/12/2026)

**Margem lateral do corpo (16/12/2026):** 16px abaixo de 768px e 24px de 768px em diante, a mesma do cabeçalho global em cada largura, para a marca e o conteúdo começarem na mesma linha. É o que os produtos usam (o ITSM usa 24px na lista e nas barras). Substitui os 40px que este documento previa no desktop.

**Fundo da página (18/12/2026):** o token `--page`, cinza claro (#f4f4f5) no claro e #09090b no escuro, atrás do conteúdo. O cabeçalho global e os cards ficam brancos por cima. A estrutura da página está na ficha da [Casca de página](fichas/casca-de-pagina.md).

### Regras de uso
- Sempre alinhar componentes às colunas do grid
- Quando houver sidebar, mantê-la fixa em 256px; o conteúdo respeita essa área
- Não criar alinhamentos manuais fora das colunas

### Navegação dos produtos
A navegação dos produtos da Central IT fica **no cabeçalho global** (ficha `cabecalho-global.md`), sem menu lateral (decidido em 14/12/2026). Os domínios do produto ficam no menu do cabeçalho, e cada domínio abre as telas dele.
- A **Sidebar** continua no catálogo para casos específicos, mas não é a navegação de produto.
- **Telas sem o cabeçalho:** só as que a ficha delas manda abrir em tela cheia, como as telas de acesso e as telas de exceção que acontecem antes de o cabeçalho carregar (sem conexão na abertura, manutenção e sessão expirada).
- **Em telas menores**, o cabeçalho segue a ficha dele: de 640 a 1279px o menu do produto vai para um botão, e abaixo de 640px o menu abre em tela cheia, em acordeão.

---

## 5. Ícones

### O que é
Biblioteca **Lucide** como padrão único para todos os produtos. Três tamanhos oficiais. Lucide é a biblioteca de ícones do ecossistema shadcn/ui — cada ícone é um componente SVG com dimensão própria via prop `size`, sem o problema de espaço fantasma que ícones baseados em glifo de fonte têm.

### Escala

| Tamanho | Uso |
|---|---|
| **16px** | Dentro de controles: botões, campos, chips, itens de menu e de tabela |
| **20px** | Ícone solto (fora de controle) e navegação |
| **24px** | Destaque: estado vazio, cabeçalho de seção, ícone de alerta grande |

Decisão 7 da UX (2026-11-26).

### Regras de uso
- Sempre usar Lucide (`lucide-react`) — nunca ícone inline customizado fora da biblioteca, nunca emoji
- Respeitar a escala (16 / 20 / 24px via prop `size`) — nunca tamanhos arbitrários
- Manter alinhamento óptico com textos adjacentes
- Usar o mesmo ícone para a mesma ação em todo o sistema (ex: delete é sempre `Trash2`)
- Ícones são suporte à informação, não substituto completo de texto em contextos críticos

---

## 6. Border Radius

### Escala

| Valor | Uso |
|---|---|
| **0px** | Sem arredondamento — elementos rígidos, tabelas |
| **4px** | Leve — pequenos elementos |
| **8px** | Padrão — botões, inputs |
| **12px** | Intermediário: todo card (simples ou destacado), containers e **modais** (Dialog, Alert Dialog), igual ao card (decisão 8 da UX, 2026-11-26) |
| **16px** | Alto: elementos de destaque. Modal não usa 16px |
| **999px / full** | Total — chips, avatars, badges |

### Regras de uso
- Sempre usar valores da escala — nunca 3px, 7px, 10px ou valores arbitrários
- Manter consistência entre estados (hover, active, disabled seguem o mesmo radius do default)
- Radius menor para elementos estruturais; maior para elementos de ação ou destaque
- Usar full radius apenas quando faz sentido semântico (pills, chips)
- Na stack shadcn/ui: definir uma única variável `--radius` no `:root` e derivar os demais valores por `calc()`, não declarar radius solto por componente

---

## 7. Sombras

### Escala semântica

| Token CSS | Classe Tailwind | Valor | Uso |
|---|---|---|---|
| `--sh-flat` | `shadow-flat` | `0 1px 2px rgba(0,0,0,.05)` | Elementos discretos, sem elevação visível |
| `--sh-card` | `shadow-card` | `0 2px 6px rgba(0,0,0,.08)` | Cards padrão, leve separação do fundo |
| `--sh-priority` | `shadow-priority` | `0 4px 12px rgba(0,0,0,.10)` | Cards em destaque, menus, popovers, listas e elementos flutuantes (Tour, botão flutuante) |
| `--sh-modal` | `shadow-modal` | `0 8px 32px rgba(0,0,0,.14)` | Dialog, Alert Dialog e Sheet, máxima elevação |
| `--sh-header-bottom` | `shadow-header-bottom` | `0 6px 6px -6px rgba(0,0,0,.12)` | Só embaixo do cabeçalho ou rodapé fixo, quando a página já rolou |

No tema escuro, as sombras ficam mais densas (de 0,3 a 0,6 de opacidade) para continuarem visíveis sobre fundo escuro. Fora do `centralit` (run2biz, apigate), as sombras, os status e o desabilitado valem igual: ficam no `:root` do tema.

### Mapa de elevação (decidido em 17/12/2026)

Cada tipo de elemento tem um nível fixo. Quem monta a tela não escolhe a sombra: ela vem do componente.

| Nível | Token | Elementos |
|---|---|---|
| 0 | nenhum | Conteúdo da página: seções, tabela, lista, Alert, Badge, Empty State, Tooltip |
| 1 | `shadow-flat` | Controles: campo, botão, checkbox, radio, switch, toggle, abas |
| 2 | `shadow-card` | Card `elevated`, Sidebar flutuante ou inset |
| 3 | `shadow-priority` | Tudo que flutua sobre a página: Dropdown Menu, Context Menu, Popover, lista do Select, do Combobox e do Multi-select, painel do Navigation Menu, Toast, Tour, Floating Action Button, barra de ações em lote, Skip Link |
| 4 | `shadow-modal` | Dialog, Alert Dialog, Sheet |
| fixo | `shadow-header-bottom` | Cabeçalho e rodapé fixos, só com a página rolada; no topo da página, sem sombra |

O Tooltip fica sem sombra: o fundo escuro sobre o claro já o destaca, e ele some sozinho.

### Regras de uso
- Sombra comunica hierarquia e elevação; o nível vem do mapa acima
- **Hover:** só o Card clicável inteiro muda de sombra, subindo um nível (de `shadow-card` para `shadow-priority`). Botão, campo e item de lista mudam de cor no hover, não de sombra
- **Borda com sombra:** opcional. O elemento com sombra pode ter ou não a borda de 1px (`--border`). No tema escuro a sombra aparece pouco, então sem borda a separação fica só pela diferença de fundo
- **Controle sobre imagem:** um campo ou botão posto sobre uma imagem ou um banner (como a busca grande de um portal) usa `shadow-card` no lugar de `shadow-flat`, para se destacar da imagem (decidido em 21/12/2026)
- Uma camada sobre a outra usa o nível da camada de cima: um menu aberto dentro de um Dialog continua `shadow-priority`
- Valor de sombra escrito à mão (`shadow-[...]`) só para anel de destaque que não é elevação, como o indicador da Sidebar
- Nunca usar as classes utilitárias do Tailwind (`shadow-sm/md/lg/xl`) — usar apenas os tokens semânticos acima
- Não usar gradientes decorativos — gradientes apenas para encoding de dado físico/contínuo

---

## 8. Motion

### O que é
Animações e transições que indicam mudanças de estado, orientam o usuário e criam continuidade na experiência.

### Regra (decisão 21)

A regra que as fichas já seguiam, agora nos fundamentos. Vale para todo componente e toda tela.

1. **Duração e curva só pelos tokens do tema** (tabela abaixo). Nada de `duration-200`, `ease-out` ou `cubic-bezier(...)` escrito no componente.
2. **Nada em repetição, a não ser carregamento:** o anel (`animate-spin` do Loading, do Button e dos campos), o esqueleto (`animate-pulse` do Skeleton), a barra (Progress indeterminado) e o brilho (`shimmer`) do Attachment e do Trace, que conta como carregamento. Nenhum pulso, tremor ou brilho que volta sozinho fora disso. A única exceção é o pulso do Tour (`--animate-tour-pulse`), que fica (decidido em 17/12/2026).
3. **Entrada de tela discreta:** a tela ou o bloco novo entra só com esmaecer, na duração `--duration-base` (200ms), sem deslizar nem crescer (decidido em 17/12/2026); o dado que chega entra no lugar do esqueleto sem animação de troca (ficha do Skeleton).
4. **Com "reduzir movimento"** (o `prefers-reduced-motion` do sistema ou o "Reduzir movimento" do painel de acessibilidade, `data-a11y-motion="reduce"`): só o essencial, e parado. O anel, o esqueleto e o brilho param; a barra fica cheia e parada (ficha do Page Progress); abrir e fechar acontece na hora; rolagem sem suavizar. A informação continua: o estado de carregando segue visível e anunciado.

### Tokens de movimento

| Token | Valor | Classe | Onde se usa hoje |
|---|---|---|---|
| `--duration-fast` | 150ms | `duration-(--duration-fast)` | Abrir e fechar Dropdown Menu, Popover e Tooltip |
| `--duration-base` | 200ms | `duration-(--duration-base)` | Abrir e fechar Dialog e Alert Dialog; fundo do Sheet; abrir e fechar o Accordion e girar a seta dele |
| `--duration-slow` | 300ms | `duration-(--duration-slow)` | Sheet fechando |
| `--duration-slower` | 500ms | `duration-(--duration-slower)` | Sheet abrindo |
| `--delay-tooltip` | 500ms | lido pelo Tooltip | Atraso para o Tooltip abrir no mouse (decidido em 17/12/2026) |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | `ease-standard` | Mudança de estado no lugar: Accordion |
| `--ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | `ease-enter` | Entrada: Dialog, Alert Dialog, Sheet, Dropdown Menu, Popover, Tooltip |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | `ease-exit` | Saída: os mesmos |
| `--animate-progress-indeterminate` | 1,2s, em repetição | `animate-progress-indeterminate` | Barra do Progress sem andamento conhecido (carregamento) |
| `--animate-tour-fade-in` | 0,35s, uma vez | `animate-tour-fade-in` | Entrada do balão do Tour |
| `--animate-tour-pulse` | 2,2s, em repetição | `animate-tour-pulse` | Ponto que pulsa no alvo do Tour (a exceção da regra 2) |

Os `@keyframes` do Progress e do Tour ficam no tema (`brands.css`) e invertem o sentido em telas da direita para a esquerda (`--cit-dir`). O "reduzir movimento" do painel fica em `accessibility.css`: animações e transições terminam na hora.

### Fora da regra hoje

O que o código ainda faz diferente da regra. Não muda nada agora: entra quando cada componente for mexido.
- **Durações e curvas escritas à mão:** `duration-200` no Button, Bulk Actions Bar, Floating Action Button, Message Scroller, Navigation Menu, Sidebar, Table e Trace; `duration-100` no Item; `duration-300`, `duration-[0.35s]` e uma curva própria no Navigation Menu; `duration-400` no Message Scroller; `duration-500` e `ease-out` no Tour; `ease-linear` na Sidebar. O Page Progress anima pelo JavaScript, com tempos próprios (aparece depois de 150ms, cresce em 8s, termina em 200ms).
- **Painel de acessibilidade:** pelo `accessibility.css`, toda animação e transição de CSS termina na hora, então o anel e o esqueleto ficam parados. O que roda pelo JavaScript segue só o sistema: o check de sucesso do Button (700ms, 400ms com o sistema reduzido) e a barra do Page Progress, que continua crescendo com o painel ligado (ficha do Accessibility Panel).

### Valores à mão viram token (17/12/2026)
Valor de duração sem token vira o token mais próximo: 100ms passa a `--duration-fast` (150ms) e 400ms passa a `--duration-slow` (300ms).

### O que muda no código
- Item: `duration-100` vira `duration-(--duration-fast)`.
- Message Scroller: `duration-400` vira `duration-(--duration-slow)`.

### Outros números do tema

Foco (`--focus-ring-width`, 2px, e `--focus-ring-offset`, 2px, usados pelo utilitário `focus-ring`), área de toque (utilitário `touch-target`, 44 × 44px abaixo de 768px), altura de controle (`--control-h-xs` a `--control-h-lg`: 24, 32, 40 e 48), camadas (`--z-base` a `--z-tour`) e fundo de overlay (`--overlay-scrim`: preto a 50% no claro e 65% no escuro).

### Princípios
- **Rapidez** — animações não devem atrasar interação
- **Suavidade** — sem saltos bruscos, usar easing natural (evitar linear puro)
- **Consistência** — mesma interação = mesmo padrão de animação
- **Intenção** — toda animação tem motivo funcional, não decorativo

### Regras de implementação
- Apenas `transform` e `opacity` via `@keyframes`
- Sempre incluir `motion-reduce:` (o `prefers-reduced-motion`) em toda animação e transição, e contar com o `accessibility.css` para o painel
- Não empilhar múltiplas animações simultâneas na mesma tela
- Componentes com animação (Dialog, Accordion etc.) usam o Base UI e as classes do `tw-animate-css` com os tokens acima

---

## 9. Acessibilidade

### Princípio base
Acessibilidade não é camada adicional — é aplicada em todos os componentes e interfaces desde o início.

### Contraste
- Garantir contraste suficiente entre texto e fundo (referência WCAG AA)
- Manter contraste adequado em todos os estados (hover, disabled, focus)
- Nunca reduzir contraste por razões estéticas

### Navegação por teclado
- Toda interação deve ser possível via teclado
- Elementos interativos devem ter estado de foco visível. Um padrão só (decisão 18): contorno sólido de 2px na cor `--ring`, afastado 2px do elemento (`outline`, não `box-shadow`, para não brigar com as sombras). No código, `focus-visible:focus-ring`. O foco não troca a borda do campo, e o erro é uma borda `destructive` sólida, sem halo
- **Ordem do Tab** (decidido em 17/12/2026): o Tab passa por campos e ações na ordem em que aparecem na tela, de cima para baixo e da esquerda para a direita, e o Shift+Tab volta. Nenhum elemento sai dessa ordem: nada de ordem forçada (`tabindex` maior que 0), e elemento escondido ou desabilitado não recebe foco.
- **Rodapé empilhado no celular:** o Tab segue a tela, com o principal primeiro, em cima, e os de baixo depois. Na fila do computador, o secundário antes e o principal por último, à direita (decidido em 21/12/2026).
- **O que entra no Tab:** só o que a pessoa usa (campo, botão, link, controle). Texto, rótulo, ícone decorativo e o contêiner do campo (Field, Card) não entram.
- **Grupos andam pelas setas:** grupo de opções (Radio Group, Toggle Group), abas, barra de ferramentas, menu e lista de opções recebem o Tab uma vez só, e as setas andam por dentro. O Tab seguinte sai do grupo.
- **Painel que abre por cima** (Dialog, Sheet, Alert Dialog, menu): o foco vai para dentro ao abrir, o Tab fica preso no painel enquanto ele está aberto, e o foco volta para quem abriu ao fechar.
- **Primeiro da página:** o "Pular para o conteúdo" (ficha do Skip Link). Cada ficha diz o que o Tab faz dentro do componente.

### Área de toque e tamanho
- Abaixo de 768px (celular), todo controle interativo tem área de toque de no mínimo 44 × 44px (decisão 18). A área cresce por dentro, sem mudar o desenho: checkbox, radio, switch, X de chip e item de paginação continuam do tamanho de sempre. No código, o utilitário `touch-target` do tema (um `::after` invisível, centrado, de 44px, só abaixo de 768px). Opção de lista e de menu, que ocupa a largura, ganha `min-h-11` na própria linha
- No computador, a família de campos tem o tamanho `sm` (32px) para uso denso (filtros, barras de ferramentas, cabeçalho de card), além do padrão de 40px. Altura pelos tokens `--control-h-sm` e `--control-h-md`

### Semântica e estrutura
- Usar elementos HTML semânticos corretos
- Hierarquia clara de títulos sem pular níveis
- Não depender apenas de cor para transmitir informação

### Feedback e estados
- Sempre fornecer feedback claro para ações do usuário
- Estados de sucesso, erro e loading devem ser perceptíveis visual e semanticamente
- Mensagens de erro devem explicar o problema e como resolver

---

## 10. Princípios de UX

Usados como critério de decisão quando não existe regra explícita de componente ou padrão.

### Os 7 princípios

**1. Clareza acima de tudo**
A interface deve ser fácil de entender sem necessidade de explicação.
Priorizar textos claros, evitar ambiguidade em ações e informações, tornar evidente o que o usuário pode ou deve fazer.

**2. Hierarquia guia a atenção**
A informação mais importante deve ser percebida primeiro.
Usar tamanho, espaçamento e contraste para hierarquia. Destacar ações principais de forma consistente. Evitar que elementos compitam visualmente.

**3. Consistência reduz esforço cognitivo**
Elementos iguais devem se comportar e parecer iguais em todo o sistema.
Manter padrões de componentes. Reutilizar soluções existentes. Evitar variações desnecessárias.

**4. Eficiência na jornada**
O usuário deve concluir tarefas com o menor esforço possível.
Reduzir etapas desnecessárias. Evitar redundância. Priorizar fluxos diretos e previsíveis.

**5. Feedback é essencial**
Toda ação do usuário deve ter resposta clara da interface.
Comunicar sempre o resultado das ações. Tornar visíveis os estados de sucesso, erro e loading. Evitar ações "silenciosas".

**6. Previsibilidade cria confiança**
A interface deve se comportar de forma consistente e esperada.
Padrões devem se repetir em contextos similares. Evitar mudanças inesperadas de comportamento. Manter lógica consistente entre fluxos.

**7. Simplicidade não é ausência de complexidade**
Simplicidade é sobre reduzir o esforço de entendimento, não remover funcionalidades.
Organizar complexidade de forma progressiva. Mostrar informações no momento certo. Evitar sobrecarga visual e cognitiva.

### Como usar
Estes princípios entram na conversa quando há dúvida sobre estrutura de tela, organização de informação, hierarquia de ações, ou comportamento de fluxo — não quando há regra de componente já definida.

---

## 11. Convenções de tokens

### Nomenclatura
Tokens devem representar **função e contexto**, não aparência visual. Esta nomenclatura é a mesma convenção usada pelo shadcn/ui — não é coincidência, facilita a ponte entre este documento e os componentes reais.

```
primary / primary-foreground
secondary / secondary-foreground
muted / muted-foreground
accent / accent-foreground
destructive / destructive-foreground
background / foreground
border / input / ring
```

### Regras
- Nunca usar valor de cor hardcoded — sempre `var(--token)` ou classe mapeada
- Em conflito entre documentos: UIKit prevalece para tokens visuais; DS prevalece para specs de comportamento

---

## 12. Paleta categórica (charts)

### O que é
Cinco tokens de série para gráficos e mapas de categoria (papel de usuário, tipo de evento, etc.). Não são tokens de marca — são escala funcional para distinguir séries de dado.

### Tokens

Valores do tema `centralit` (`brands.css`). No claro, as cores 2, 4 e 5 são as cores de status (`success`, `destructive` e `highlight`). No escuro (decisão 21), cada uma tem a versão própria, na mesma ordem e na mesma família do claro: 2, 4 e 5 são os tons de status do escuro (`success`, `destructive-ink` e `highlight`), e a 3 segue a matiz da 3 do claro (OKLCH 58°) com croma de 70%, como a decisão 17 faz no escuro, e fica a mais clara das cinco, como no claro.

| Token | Classe Tailwind | Claro | Escuro | Papel |
|---|---|---|---|---|
| `--chart-1` | `text-chart-1` / `bg-chart-1` | `#2e7d0d` (primária) | `#6c9e4b` (primária do escuro) | Série principal |
| `--chart-2` | `text-chart-2` / `bg-chart-2` | `#059669` | `#6fcba2` | Série 2 |
| `--chart-3` | `text-chart-3` / `bg-chart-3` | `#d97706` | `#f3ac74` | Série 3 |
| `--chart-4` | `text-chart-4` / `bg-chart-4` | `#dc2626` | `#ed7b79` | Série 4 |
| `--chart-5` | `text-chart-5` / `bg-chart-5` | `#7c3aed` | `#a493e0` | Série 5 |

### Contraste

Mínimo de **3:1** para elemento gráfico (WCAG 1.4.11: barra, linha, fatia, ponto). A conta é a razão de contraste da WCAG: (L1 + 0,05) / (L2 + 0,05), com L a luminância relativa de cada cor (canais sRGB linearizados, 0,2126 R + 0,7152 G + 0,0722 B) e L1 a mais clara.

| Token | L claro | Claro: fundo e card `#ffffff` (L 1) | L escuro | Escuro: fundo `#09090b` (L 0,0028) | Escuro: card `#141417` (L 0,0071) |
|---|---|---|---|---|---|
| `--chart-1` | 0,1528 | 5,18:1 | 0,2815 | 6,28:1 | 5,80:1 |
| `--chart-2` | 0,2286 | 3,77:1 | 0,4870 | 10,18:1 | 9,40:1 |
| `--chart-3` | 0,2796 | 3,19:1 | 0,4982 | 10,39:1 | 9,60:1 |
| `--chart-4` | 0,1674 | 4,83:1 | 0,3355 | 7,30:1 | 6,75:1 |
| `--chart-5` | 0,1343 | 5,70:1 | 0,3414 | 7,42:1 | 6,85:1 |

Exemplos: `--chart-3` no card escuro, (0,4982 + 0,05) / (0,0071 + 0,05) = 9,60; `--chart-3` no branco, (1 + 0,05) / (0,2796 + 0,05) = 3,19. Todas passam de 3:1 nos dois temas; no escuro, também sobre o `popover` (`#1e1e22`, para o tooltip do gráfico): a menor é a 1, com 5,25:1. A 3 do claro (`#d97706`) é a mais justa, com 3,19:1 no branco e 3,05:1 sobre o `sunken` (`#fafafa`).

Antes, no escuro, só a 1 mudava: as outras ficavam com a cor do claro, e a 5 (`#7c3aed`) dava 3,23:1 no card e 2,92:1 no `popover`. A prancha 01 da vitrine mede o contraste na hora, sobre o fundo e o card do tema aberto.

### Regras de uso
- O `--chart-1` deve ser alinhado à cor primária do projeto ao aplicar o boilerplate
- Consumir sempre via `var(--chart-N)` em CSS/JS — nunca como atributo SVG direto (variável CSS não resolve em atributo SVG; usar `getComputedStyle` em runtime se necessário)
- Para mapas de categoria fora de gráficos (ex: badge de papel de usuário), preferir os tokens semânticos (`primary`, `success`, `warning`, `destructive`) antes de criar mapeamento ad-hoc
- Se o projeto precisar de mais de 5 séries, definir a extensão no `uikit-[projeto].html`, não aqui

### Decisões da paleta (17/12/2026)
- **Os tons do escuro:** aprovados como estão na tabela acima (os tons de status do escuro para a 2, a 4 e a 5, e a 3 derivada da 3 do claro).
- **Distância entre séries:** não há regra de distância entre séries vizinhas. A legenda (`ChartLegend`) basta para separar as séries.
