# Page Header

**Para que serve:** identificar a página e concentrar as ações principais dela: título, descrição, breadcrumb opcional, status e as ações, com a principal por último à direita.
**Status:** `beta` · **Código:** `registry/cit/ui/page-header.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Topo de toda página de listagem, detalhe ou formulário ("Chamados" com "Novo chamado") | Navegação do produto e ações comuns (IA, busca, conta) → **cabeçalho global** |
| A página tem ações que valem para ela toda (Exportar, Novo) | Ações de um item da lista → na linha (ficha da Table, Guia 4) |
| | Ações de um bloco da página → no cabeçalho do Card ou da seção |
| | Título de um painel ou diálogo → título do **Sheet** ou do **Dialog** |

**Parecidos:** Guia 4 (ações agrupadas), Guia 5 (ir ou fazer). Padrões da documentação: Página de Listagem e Página de Detalhe.

## Anatomia

| Parte | Prop | Obrigatória |
|---|---|---|
| Breadcrumb | `breadcrumb` (um `Breadcrumb`) | Não; nunca numa home (Derick, 02/12) |
| Título | `title`, sempre o `<h1>` da página | Sim |
| Status | `status` (um `Badge`), ao lado do título | Não |
| Descrição | `description` | Não |
| Ações | `actions` | Não |
| Conteúdo extra | `children`, embaixo de tudo | Não |

## Variantes

Nenhuma. O nível do título pode ser 2 (`headingLevel`) quando a página já tem um `<h1>` em outro lugar.

## Conteúdo

- **Título:** o nome da página ou do registro ("Chamados", "Chamado 1042"). Primeira letra maiúscula.
- **Descrição:** uma frase, opcional.
- **Ações:** verbo e objeto ("Novo chamado", "Exportar"). Uma só principal (`primary`), no Primário. As outras, Secundário; Excluir em Perigo secundário (decisão 1). Ação que leva a outra página tem `href` e vira link (Guia 5).
- **Ordem:** as secundárias primeiro, na ordem recebida; a principal sempre por último, à direita, seja qual for a posição dela na lista.

## Estados

As ações seguem os estados do Button (desabilitado em cores, foco de 2px, decisão 18). O cabeçalho em si não tem estado.

## Comportamento

- Sem comportamento próprio: título e ações não fixam no topo ao rolar.
- No celular, o botão "…" ("Mais ações") abre um Dropdown Menu com as secundárias; Excluir aparece como item `destructive`.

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

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: título de 24px em peso 600; descrição de 14px em `muted-foreground`; 16px entre o breadcrumb e o título e entre o título e as ações; 8px entre as ações; botões de 40px.

## A decidir pela UX

- No celular, a principal fica à vista e só as secundárias vão para o "…" (como está), ou todas vão para o menu?
- Tamanho do título (hoje 24px) e se a descrição tem limite de linhas.
- Se o cabeçalho fixa no topo ao rolar em páginas longas.
- Botão "Voltar" para a listagem no detalhe (o padrão Página de Detalhe cita "ação de voltar"): no cabeçalho ou só no breadcrumb?

## O que muda no código

- Componente novo (decisão 20). Os padrões da documentação já citavam "Page Header", sem componente.
