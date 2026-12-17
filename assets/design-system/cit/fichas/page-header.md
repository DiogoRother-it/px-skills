# Page Header

**Para que serve:** identificar a página e concentrar as ações principais dela: título, descrição, breadcrumb opcional, status e as ações, com a principal por último à direita.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Topo de toda página de listagem, detalhe ou formulário ("Chamados" com "Novo chamado") | Navegação do produto e ações comuns (IA, busca, conta) → **cabeçalho global** |
| A página tem ações que valem para ela toda (Exportar, Novo) | Ações de um item da lista → na linha (ficha da Table, Guia 4) |
| | Ações de um bloco da página → no cabeçalho do Card ou da seção |
| | Título de um painel ou diálogo → título do **Sheet** ou do **Dialog** |

**Parecidos:** Guia 4 (ações agrupadas), Guia 5 (ir ou fazer). Padrões da documentação: Página de Listagem e Página de Detalhe.

## Variantes

Nenhuma. O nível do título pode ser 2 quando a página já tem um `<h1>` em outro lugar.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | **Breadcrumb** (um Breadcrumb do catálogo), no topo | Não; nunca numa home (Derick, 02/12) |
| 2 | **Título**, sempre o `<h1>` da página | Sim |
| 3 | **Status** (um Badge), ao lado do título | Não |
| 4 | **Descrição**, embaixo do título | Não |
| 5 | **Ações**, à direita; a principal por último | Não |
| 6 | **Mais ações** ("…"), só abaixo de 768px, antes da principal | Só com ações secundárias |
| 7 | **Conteúdo extra**, embaixo de tudo | Não |

O Page Header fica no conteúdo, abaixo do cabeçalho global, e não dentro dele.

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre breadcrumb, faixa do título e conteúdo extra | 16px | `gap-4` |
| Espaço entre o bloco do título e as ações | 16px | `gap-4` |
| Bloco do título, largura base antes de quebrar | 256px | `basis-64` |
| Espaço entre o título e a descrição | 8px | `gap-2` |
| Espaço entre o título e o status | 8px | `gap-2` |
| Descrição, largura máxima | 65 caracteres | `max-w-prose` |
| Espaço entre as ações | 8px | `gap-2` |
| Botões das ações | 40px, o tamanho padrão do Button | ficha do Button |
| Botão "…" | o tamanho só com ícone do Button | ficha do Button |

### Cores

| Parte | Token |
|---|---|
| Título | `--foreground` |
| Descrição | `--muted-foreground` |
| Ação principal | Button Primário |
| Ações secundárias | Button Secundário; Excluir em Perigo secundário; também aceita Fantasma |
| Botão "…" | Button Secundário |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Título | `text-title-1` (24/32px, peso 600), com letras um pouco mais juntas | `text-2xl font-semibold tracking-tight` |
| Descrição | `text-body` (14/20px, peso 400) | `text-sm` |

## Conteúdo

- **Título:** o nome da página ou do registro ("Chamados", "Chamado 1042"). Primeira letra maiúscula.
- **Descrição:** uma frase, opcional, com **até 2 linhas** (decidido em 17/12/2026).
- **Título em 24px** (`text-title-1`), como está (decidido em 17/12/2026).
- **Ações:** verbo e objeto ("Novo chamado", "Exportar"). Uma só principal, no Primário. As outras, Secundário; Excluir em Perigo secundário (decisão 1). Ação que leva a outra página tem endereço e vira link (Guia 5).
- **Ordem:** as secundárias primeiro, na ordem recebida; a principal sempre por último, à direita, seja qual for a posição dela na lista.

## Estados

As ações seguem os estados do Button (desabilitado em cores, foco de 2px, decisão 18). O cabeçalho em si não tem estado.

## Comportamento

- Sem comportamento próprio: **o cabeçalho não fixa no topo ao rolar**, nem em página longa (decidido em 17/12/2026).
- **Sem botão "Voltar" no detalhe.** A volta para a listagem é só pelo breadcrumb (decidido em 17/12/2026).
- No celular, **a principal fica à vista e só as secundárias vão para o "…"** ("Mais ações"), como está (decidido em 17/12/2026). O "…" abre um Dropdown Menu com as secundárias; Excluir aparece como item `destructive`.

## Responsivo

| Largura | Como fica |
|---|---|
| A partir de 768px | Título e descrição à esquerda, ações à direita na mesma faixa; quebram para baixo, alinhadas à direita, quando não cabem |
| Abaixo de 768px | Título na largura toda; embaixo, à direita, o "…" com as secundárias e a principal à vista |

## Acessibilidade

- O título é o `<h1>` da página: um só por página.
- O "…" é botão só com ícone, com tooltip e nome acessível ("Mais ações", decisão 2).
- O breadcrumb tem nome ("Trilha de navegação") e a página atual com `aria-current`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Novo chamado" no Primário, por último | Duas ações no Primário |
| Exportar e Arquivar no Secundário | Ações da página no cabeçalho global |
| Breadcrumb na página interna | Breadcrumb na home |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/page-header.tsx`.

| Prop | O que é |
|---|---|
| `title` | O título |
| `description` | A descrição |
| `breadcrumb` | Um `Breadcrumb` do catálogo |
| `status` | Um `Badge` |
| `actions` | Lista de `PageHeaderAction`: `id`, `label`, `icon`, `onClick`, `href` (vira link), `primary` (a principal), `variant` (`secondary`, padrão, `destructive-secondary` ou `ghost`), `disabled` |
| `headingLevel` | 1 (padrão) ou 2 |
| `moreActionsLabel` | Nome do botão "…" (padrão "Mais ações"), que vira tooltip e nome acessível |
| `children` | O conteúdo extra |

```tsx
<PageHeader
  title="Chamados"
  description="Abertos nos últimos 7 dias."
  actions={[
    { label: "Exportar", onClick: exportar },
    { label: "Novo chamado", primary: true, href: "/chamados/novo" },
  ]}
/>
```

O que o React já faz sozinho:
- Põe a principal por último, seja qual for a posição dela em `actions`.
- Abaixo de 768px, esconde as secundárias e mostra o "…", que abre um `DropdownMenu` com elas; `destructive-secondary` vira item `destructive`.
- Ação com `href` vira link; desabilitada, perde o endereço e ganha `aria-disabled`.

## O que muda no código

- Componente novo (decisão 20). Os padrões da documentação já citavam "Page Header", sem componente.
- As medidas foram lidas do código. A tabela gerada pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda está **a gerar**.
- **Descrição sem limite de linhas:** o código não corta a descrição. Pela decisão de 17/12, ela tem até 2 linhas: limitar a 2 linhas.
- **Padrão Página de Detalhe:** cita uma "ação de voltar". Pela decisão de 17/12, a volta é só pelo breadcrumb: tirar o botão "Voltar" do padrão e dos exemplos.
