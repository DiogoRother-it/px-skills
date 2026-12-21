# Casca de página

**Para que serve:** a estrutura de toda tela de produto do CITSmart X AI: o cabeçalho global no topo, a barra de carregamento, o conteúdo com as margens do grid e o lugar dos avisos. O produto põe só o conteúdo da tela; o resto vem pronto e igual em todos.
**Status:** `stable` · **Tipo:** bloco ([`blocos.md`](../blocos.md)) · **Implementação de referência:** React (@cit), no fim da ficha · **Contrato dos espaços:** [`contratos/casca-de-pagina.schema.json`](../contratos/casca-de-pagina.schema.json)

Decidido em 18/12/2026. Junta regras que já estavam nos fundamentos e nas fichas do Cabeçalho global, do Skip Link, do Page Progress, do Page Header e do Toast, e acrescenta o espaço do topo, o fundo da página e o lugar dos avisos.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Qualquer tela de produto do CITSmart X AI ou da Início | Entrar, recuperar a senha, segundo fator → **Telas de acesso**, que têm o próprio layout |
| | O produto não pode abrir: sem conexão na abertura, manutenção, sessão expirada → **Exception State** em tela cheia |
| | Uma área dentro da tela → **Card**, **Tabs** ou **Sheet**; a casca é a página inteira |

**Uma casca só.** O produto não monta a própria estrutura de página. Ele usa esta e preenche os espaços.

## Especificação

### Anatomia

De cima para baixo:

| # | Parte | O que leva | Fonte |
|---|---|---|---|
| 1 | Pular para o conteúdo | O primeiro item da ordem do Tab; aparece só com o foco | ficha do Skip Link |
| 2 | Cabeçalho global | A barra do topo, presa ao rolar | ficha do Cabeçalho global |
| 3 | Barra de carregamento | A barra fina logo abaixo do cabeçalho, ao trocar de página | ficha do Page Progress |
| 4 | Área de conteúdo | A região principal (`main`), alvo do "Pular para o conteúdo", com o fundo da página | esta ficha |
| 4.1 | Breadcrumb | Opcional; nunca na home | ficha do Cabeçalho global |
| 4.2 | Cabeçalho da página | Título, descrição, status e as ações da tela | ficha do Page Header |
| 4.3 | Conteúdo | O que é da tela, no grid de 12 colunas | fundamentos, seção 4 |
| 5 | Avisos | O lugar dos Toasts, no canto de cima à direita, abaixo do cabeçalho | ficha do Toast |
| 6 | Painéis laterais | Pergunte à IA, agentes e notificações, que abrem à direita, por cima do conteúdo | ficha do Cabeçalho global |

### Medidas

| Parte | Medida | Token |
|---|---|---|
| Altura do cabeçalho | 56px | ficha do Cabeçalho global |
| Margem lateral do conteúdo | 16px abaixo de 768px; 24px de 768px em diante, igual ao cabeçalho. O PX pode mudar no produto dele | fundamentos, seção 4 |
| Espaço entre o cabeçalho e o início do conteúdo | 24px; 16px abaixo de 768px | `--spacing` (grid de 8px) |
| Espaço entre o cabeçalho da página e o conteúdo | 24px; 16px abaixo de 768px (decidido em 21/12/2026) | `--spacing` (grid de 8px) |
| Espaço no fim da página, embaixo do conteúdo | 24px; 16px abaixo de 768px. Com a barra de ações em lote na tela, a página ganha embaixo a altura da barra e a distância dela até a borda da tela, e o conteúdo termina 24px (16px abaixo de 768px) acima da barra: nada fica coberto (decidido em 21/12/2026) | `--spacing` (grid de 8px) |
| Largura máxima do conteúdo | Sem limite (padrão). O PX pode definir uma, centralizando o conteúdo em telas largas | fundamentos, seção 4 |
| Avisos | 24px abaixo do cabeçalho (80px do topo) e 24px da borda direita; abaixo de 768px, 16px abaixo do cabeçalho (72px do topo) e 16px dos lados | ficha do Toast |
| Grid do conteúdo | 12 colunas no desktop, 8 no tablet, 4 no celular | fundamentos, seção 4 |

### Cores

| Parte | Token |
|---|---|
| Fundo da página (atrás do conteúdo) | `--page`: #f4f4f5 no claro, #09090b no escuro |
| Fundo do cabeçalho | `--background` (branco no claro) |
| Cards e superfícies sobre a página | `--card` (branco no claro, #141417 no escuro) |
| Texto | `--foreground`; o secundário, `--muted-foreground` (5,4:1 sobre `--page` no claro) |

Elementos com fundo `--muted` ficam dentro de um card, nunca direto sobre a página: no claro, `--muted` e `--page` são o mesmo cinza.

### Sombra

O cabeçalho ganha `shadow-header-bottom` só depois que a página rola; no topo, fica sem sombra (fundamentos, seção 7).

## Estados

| Estado | Como fica |
|---|---|
| Carregando a página nova | A barra de carregamento aparece abaixo do cabeçalho. A página antiga fica até a nova estar pronta; depois de 300ms sem dados, o esqueleto da nova aparece (ficha do Page Progress) |
| Página não encontrada, sem permissão, erro do sistema | O Exception State ocupa a área de conteúdo; o cabeçalho continua, para a pessoa ir a outro lugar. O breadcrumb fica, para a pessoa subir um nível; o cabeçalho da página sai, e o título da exceção é o único `h1` da tela (decidido em 21/12/2026) |
| Sem conexão na abertura, manutenção, sessão expirada | O Exception State em tela cheia, sem a casca |

## Comportamento

- O cabeçalho fica preso no topo ao rolar; o conteúdo rola por baixo dele.
- Abrir um painel lateral não tira a pessoa da página: o painel fica por cima, e Esc fecha e devolve o foco a quem o abriu.

## Responsivo

| Largura | Como fica |
|---|---|
| Abaixo de 768px | Margem de 16px, grid de 4 colunas, avisos na largura da tela |
| 768 a 1023px | Margem de 24px, grid de 8 colunas |
| 1024px ou mais | Margem de 24px, grid de 12 colunas |

O cabeçalho segue as larguras da ficha dele (640, 1280 e 1440px).

## Acessibilidade

- Regiões: o cabeçalho é `header`, o menu do produto é `nav` com nome, a área de conteúdo é `main` com o id que o "Pular para o conteúdo" usa. Um `main` só por página.
- Um `h1` por página: o título do cabeçalho da página.
- Os avisos ficam numa região com `aria-live`, com nome ("Avisos").
- A ordem do Tab segue a ordem visual: pular para o conteúdo, cabeçalho, conteúdo (fundamentos, seção 9).

## O que é fixo e o que o produto preenche

Este é um bloco ([`blocos.md`](../blocos.md)). O contrato completo está em [`contratos/casca-de-pagina.schema.json`](../contratos/casca-de-pagina.schema.json).

**Fixo:** a ordem das partes, o fundo da página, o espaço do topo, o lugar dos avisos, o grid e as regiões de acessibilidade.

**O produto preenche:**

| Espaço | O que leva | Obrigatório | Formato | Sem o dado |
|---|---|---|---|---|
| `cabecalho` | Os espaços do Cabeçalho global | Sim | contrato do Cabeçalho global | Não existe tela de produto sem cabeçalho |
| `breadcrumb` | O caminho até a tela atual | Não | lista de itens com rótulo e destino; o último é a tela atual, sem destino | Não aparece. Na home, nunca aparece |
| `pagina` | O título, a descrição, o status e as ações da tela | O título, sim | contrato do Page Header | Sem descrição, status ou ações, a parte não aparece |
| `conteudo` | O conteúdo da tela | Sim | livre, no grid | |
| `largura-maxima` | Limite de largura do conteúdo, em px | Não | número | Sem limite |
| `margem-lateral` | Margem do conteúdo, se o produto quiser outra | Não | número em px, no grid de 8px, para 768px ou mais | 24px (16px abaixo de 768px) |
| `excecao` | Uma exceção no lugar do cabeçalho da página e do conteúdo; o breadcrumb fica | Não | contrato do Exception State | Mostra o conteúdo |

**Quando falta um dado:** a parte daquele espaço não aparece, e o resto da casca continua igual.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Usar a casca e preencher os espaços | Montar a estrutura da página no produto |
| Conteúdo em cards ou direto na página, sobre o `--page` | Fundo próprio da página, fora do token |
| Mudar a margem ou a largura máxima pelo espaço do contrato | Padding próprio no cabeçalho ou no conteúdo |
| Avisos pelo Toast da casca | Toast em outro canto ou cobrindo o cabeçalho |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/page-shell.tsx` (item `page-shell` do registry; o nome segue o dos outros arquivos do @cit, em inglês, como o `global-header` do Cabeçalho global). Exporta `PageShell`, `DEFAULT_PAGE_SHELL_LABELS` e os tipos `PageShellProps`, `PageShellPage`, `PageShellException` e `PageShellLabels`.

Os espaços do contrato viram props em camelCase:

| Espaço do contrato | Prop | O que é |
|---|---|---|
| `cabecalho` | `header` | As props do `GlobalHeader`, repassadas a ele |
| `breadcrumb` | `breadcrumb` | Lista de `BreadcrumbLevel` (`rotulo` → `label`, `destino` → `href`, ou `render` com o link do roteador); vira a `BreadcrumbTrail` no topo do `PageHeader`. Não passe na home |
| `pagina` | `page` | `title` (`titulo`), `description` (`descricao`), `status` (`status`, um `Badge`) e `actions` (`acoes`: `label`, `icon`, `href`, `primary`, como no `PageHeader`) |
| `conteudo` | `children` | O conteúdo, no grid de 4, 8 e 12 colunas. Filho sem `col-span-*` ocupa a linha toda |
| `largura-maxima` | `maxWidth` | Em px; centraliza o conteúdo |
| `margem-lateral` | `sideMargin` | Em px, de 768px em diante; abaixo de 768px fica 16px |
| `excecao` | `exception` | As props do `ExceptionState` com `kind` (`tipo`) `not-found`, `forbidden` ou `server-error`; entra no lugar do cabeçalho da página e do conteúdo, dentro do `<main>`; o breadcrumb fica |

Fora do contrato:

| Prop | O que é |
|---|---|
| `loading` | A troca de página: liga o `PageProgress` colado embaixo do cabeçalho. Na casca do app: `useRouterState({ select: (s) => s.isLoading })` |
| `contentId` | O `id` do `<main>`, alvo do `SkipLink`. Padrão `conteudo` |
| `toaster` | O `Toaster` do `sonner` da casca (80px do topo e 24px da direita; 72px e 16px no celular). Padrão `true`; desligue só se o app já tem um |
| `labels` | Textos (ADR-0014), padrão pt-BR: `skipLink` ("Pular para o conteúdo"), `loaded` ("Carregado"), `breadcrumbNav` ("Trilha de navegação"), `breadcrumbMore` ("Mais níveis"), `moreActions` ("Mais ações"), `toasts` ("Avisos"), `closeToast` ("Fechar aviso") |

```tsx
<PageShell
  loading={trocandoDePagina}
  header={{ product: { name: "ITSM", symbol: <Headset />, href: "/" }, menu, notifications, account }}
  breadcrumb={[
    { label: "Atendimento", href: "/atendimento" },
    { label: "Fila de atendimento" },
  ]}
  page={{
    title: "Fila de atendimento",
    description: "Chamados abertos para a sua equipe.",
    status: <Badge variant="success">Fila ativa</Badge>,
    actions: [
      { label: "Exportar", onClick: exportar },
      { label: "Novo chamado", primary: true, href: "/chamados/novo" },
    ],
  }}
  exception={semAcesso ? { kind: "forbidden", resource: "Fila de atendimento" } : undefined}
>
  <MetricCard className="md:col-span-4" label="Abertos" value={128} />
  <Card className="md:col-span-8">...</Card>
</PageShell>
```

O que o React já faz sozinho:
- A ordem: `SkipLink` (alvo no `<main>`), `GlobalHeader` com o `PageProgress` no espaço `progress` dele, o `<main>` com `bg-page` e as margens (16px, `md:` 24px; embaixo, mais a altura da barra de ações em lote), e o `Toaster`.
- Os painéis laterais (Pergunte à IA, agentes, notificações, acessibilidade) são do `GlobalHeader`, que abre cada um num `Sheet` pela direita.
- O grid: `grid-cols-4`, `md:grid-cols-8`, `lg:grid-cols-12`, com `gap-4` e `md:gap-6`.
- Com `exception`, o breadcrumb fica e o `ExceptionState` sai embaixo dele em `layout="inline"`, com o `h1` dele, que recebe o foco; o `PageHeader` não aparece, e a página continua com um `h1` só.
- A barra de ações em lote flutuante (`BulkActionsBar` com `position="floating"`) dentro do conteúdo: a casca mede a altura dela (`ResizeObserver`) mais o `bottom` dela e soma ao espaço do fim da página (`--page-shell-bar`), e tira quando ela some.
- Na casca do `@cit/app` (`src/routes/__root.tsx`), a casca é o layout padrão de toda rota (`USAR_CASCA_DE_PAGINA`); cada rota diz o título, a descrição e o breadcrumb pelo `staticData.casca`.

## O que muda no código

Nada pendente.
