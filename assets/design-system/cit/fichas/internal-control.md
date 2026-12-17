# Internal Control

**Para que serve:** mostrar, dentro do produto, o que já foi entregue em cada versão e o que falta (backlog de PX e de arquitetura), para quem acompanha o produto até a homologação. Some em produção.
**Status:** `beta` (0.0.0), "painel de homologação publicado como item" · **Implementação de referência:** React (@cit), no fim da ficha

## Para quem é e onde aparece

- **Para quem:** a equipe que constrói e acompanha o produto. O código chama de "painel interno de acompanhamento", com versões e backlogs. Não é para a pessoa que usa o produto no dia a dia.
- **Quando:** só em desenvolvimento e homologação. Em produção o painel some e fica só a **Nota de Atualização**, para quem usa o produto (componente à parte, ainda não existe no @cit).
- **Onde:** no item "Controle Interno" do menu "Mais opções" (o botão "⋮") do cabeçalho, como no protótipo da Vitrine. O item só aparece fora de produção. Quem esconde o item é o produto, não o componente.
- **O que mostra:** é um modelo genérico. Cada produto passa os próprios dados; sem dados, o painel mostra um exemplo fixo.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O produto está em desenvolvimento ou homologação e a equipe precisa ver o que entrou em cada versão do ITSM | O produto está em produção → **Nota de Atualização** (componente a criar) |
| Quem homologa precisa ir direto à tela de uma história ("Abrir no app") | É avisar quem usa o produto de uma novidade → **Toast** ou **Alert** (Guia 8) |
| A equipe quer o backlog de PX e as dependências de arquitetura à vista no próprio produto | É acompanhar o trabalho do time fora do produto → a ferramenta de gestão do time, não o produto |

**Parecidos:** nenhum guia. É uma **composição**: Dialog (tamanho `lg`) com Tabs, Accordion, Table e Button. As regras de cada peça valem dentro dele.

## Variantes

Uma só. O que muda de um produto para outro são os dados e os textos (todos trocáveis, padrão em pt-BR).

**Status das histórias** (fixos no código):

| Status | Identificador | Cor |
|---|---|---|
| Implementado | `implementado` | Sucesso. Na aba Atualizações não aparece: implementado é o normal |
| Parcial | `parcial` | Aviso |
| Planejado | `planejado` | Informação |
| Integração | `boundary` | Neutro |
| Faltando entendimento | `faltando-entendimento` | Erro (`destructive`) |

## Especificação

### Anatomia

| # | Parte | O que leva |
|---|---|---|
| 1 | **Painel**: Dialog de tamanho `lg` | O painel inteiro |
| 2 | **Cabeçalho** do Dialog | Ícone de histórico, título, etiqueta do ambiente ("Homologação"), botão Exportar e a descrição |
| 3 | **Abas**: Tabs com três abas | Atualizações, Backlog PX e Backlog Arquitetura, cada uma com ícone e contagem |
| 4 | **Atualizações**: Accordion, um bloco por versão | Número, data, título da versão e quantas histórias; dentro, uma linha por história |
| 5 | **Linha de história** (peça interna) | Código da história, chip do fluxo, status (só se não estiver implementada), título e "Abrir no app" |
| 6 | **Backlog PX**: Table | Código, fluxo, história e status |
| 7 | **Backlog Arquitetura**: Table | Código, fluxo, item e dependência |
| 8 | **Vazio** (peça interna) | Uma frase por aba, numa área de borda tracejada |

### Medidas

As peças do DS (Dialog, Tabs, Accordion, Table, Button) têm as medidas das suas fichas. As próprias do painel:

| Parte | Medida | Origem |
|---|---|---|
| Painel, largura máxima | 768px; abaixo de 640px, a largura da tela menos 32px | Dialog `lg` (`max-w-3xl`) |
| Cabeçalho, espaço entre ícone, título, etiqueta e Exportar | 8px | `gap-2` |
| Cabeçalho, espaço reservado para o X | 32px à direita | `pe-8` |
| Ícone do título | 16px | tamanho 16 no ícone |
| Etiqueta do ambiente | 8px por 4px de espaço interno, raio de 4px | `px-2 py-1`, `rounded-sm` |
| Exportar | Button `secondary` `sm` (32px), ícone de 16px | ficha do Button |
| Ícone das abas | 16px | tamanho 16 no ícone |
| Contagem da aba | 4px nas laterais, 4px antes, raio de 4px | `px-1`, `ms-1`, `rounded-sm` |
| Conteúdo de cada aba | 16px acima; altura máxima de 60% da tela, rola por dentro | `mt-4`, `max-h-[60vh]` |
| Faixa da versão, espaço entre as partes | 8px | `gap-2` |
| Linhas de história, espaço entre elas | 4px | `gap-1` |
| Linha de história | 8px de espaço interno, raio de 8px, 4px entre o código e o título | `px-2 py-2`, `rounded-md`, `mb-1` |
| Status e chip de fluxo | 8px por 4px de espaço interno, raio de 4px | `px-2 py-1`, `rounded-sm` |
| "Abrir no app" | 8px por 4px de espaço interno, 4px entre texto e ícone, ícone de 16px, área de toque mínima | `px-2 py-1`, `gap-1`, `touch-target` |
| Colunas da tabela | 80px (código), 112px (fluxo), 160px (status), 224px (dependência) | `w-20`, `w-28`, `w-40`, `w-56` |
| Vazio | 128px de altura mínima, borda tracejada de 1px, raio de 8px | `min-h-32`, `border-dashed`, `rounded-md` |

### Cores

| Parte | Texto | Fundo |
|---|---|---|
| Ícone do título | `--primary` | |
| Etiqueta do ambiente, contagem da aba, chip de fluxo | `--muted-foreground` | `--muted` |
| Código e data da versão, contagem de histórias | `--muted-foreground` | |
| Número da versão, título da história | `--foreground` | |
| Linha de história, hover | | `--muted` a 50% |
| "Abrir no app" | `--primary` | hover em `--primary` a 10% |
| Status `implementado` | `--success-ink` | `--success` a 10% |
| Status `parcial` | `--warning-ink` | `--warning` a 10% |
| Status `planejado` | `--info-ink` | `--info` a 10% |
| Status `boundary` | `--muted-foreground` | `--muted` |
| Status `faltando-entendimento` | `--destructive-ink` | `--destructive` a 10% |
| Vazio | `--muted-foreground` | borda em `--border` |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Título | `text-title-4` (16/24px, peso 600), menor que o do Dialog | `text-base` sobre o título do Dialog |
| Descrição | a do Dialog | |
| Etiqueta do ambiente | `font-mono text-code` (12/16px) | `font-mono text-xs` |
| Número da versão | mono de 14px em peso 700; não há estilo do tema com esse par | `font-mono text-sm font-bold` |
| Data, título da versão, contagem de histórias | `text-body-sm` (12/16px) | `text-xs` |
| Código da história | mono de 12px em peso 600; não há estilo do tema com esse par | `font-mono text-xs font-semibold` |
| Status e chip de fluxo | 12px em peso 600; não há estilo do tema com esse par | `text-xs font-semibold` |
| Título da história, células de texto, vazio | `text-body` (14/20px) | `text-sm` |
| "Abrir no app" | `text-caption` (12/16px, peso 500) | `text-xs font-medium` |

## Conteúdo

- **Título:** "Controle interno". Primeira letra maiúscula, o resto minúsculo (o padrão do código está em "Controle Interno", ver "O que muda no código").
- **Etiqueta do ambiente:** o nome do ambiente em que o painel está ("Homologação").
- **Descrição:** diz que o painel é interno e some em produção. Use o texto padrão.
- **Versão:** número, data e um título curto do que entrou ("Abertura de chamado pelo portal").
- **História:** código do backlog (CHM-04), fluxo ("Chamados") e título no formato de quem usa ("Reabrir chamado encerrado").
- **Dependência de arquitetura:** o que falta e de quem depende ("Depende do serviço de SLA do backend").
- **Vazio:** frase específica por aba ("Nenhuma versão registrada.", "Backlog de PX vazio.", "Sem dependências de arquitetura.").
- **Cor do fluxo:** neutra no DS. Cor por fluxo fica no produto e não entra no DS (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Não aparece | Padrão |
| Aberto | Dialog grande, aba Atualizações escolhida, a versão mais recente aberta | Depois do clique no item do menu |
| Aba vazia | Frase no centro de uma área tracejada | Sem versões, sem backlog de PX ou sem dependências |
| Com muitos itens | A aba rola por dentro, até 60% da altura da tela | Lista maior que o painel |
| Carregando | Skeleton no corpo, como no Dialog (decidido em 17/12/2026). Não existe no código | Dados vindos do servidor |
| Erro ao carregar | Alert com "Tentar novamente" no corpo, como no Dialog (decidido em 17/12/2026). Não existe no código | Dados não carregaram |

## Comportamento

- **Abre** pelo item "Controle Interno" do menu "Mais opções". O painel é controlado: quem monta guarda se ele está aberto.
- **Fecha** como o Dialog: X, Esc e clique fora. Não há formulário, então não há aviso de descarte.
- **Abas:** setas trocam de aba; o conteúdo troca na hora.
- **Versões:** a mais recente (a primeira da lista) abre sozinha. As outras abrem com clique, Enter ou Espaço.
- **Abrir no app:** leva à tela da história e só aparece quando a história tem rota e o produto passou a ação de navegar.
- **Exportar:** gera a especificação (Markdown ou PDF por fluxo, segundo o comentário do código). Quem faz a exportação é o produto, que passa a ação de exportar. Se o arquivo é gerado no servidor, o botão segue o Guia 8.
- **Teclado:** Tab circula só dentro do painel, como em todo Dialog.

## Responsivo

- **O painel funciona no celular** como Responsive Dialog, com as tabelas empilhadas (ver ficha da Table) (decidido em 17/12/2026).
- Hoje o painel é um Dialog comum: abaixo de 640px ocupa a largura toda menos 16px de cada lado, e as tabelas ficam espremidas. O título da versão some abaixo de 640px; ficam número, data e contagem.

## Acessibilidade

- **Título** do Dialog é o nome do painel para o leitor de tela.
- **Status com texto**, nunca só pela cor; texto na cor `-ink` sobre fundo claro (decisão 6, já aplicada no código).
- **Contagem nas abas** entra no nome da aba ("Backlog PX 3").
- **"Abrir no app"** precisa dizer qual história no nome acessível, porque o mesmo texto se repete em cada linha. Hoje não diz.
- Foco preso no painel e devolvido ao botão "Mais opções" ao fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Item "Controle interno" no menu "Mais opções", só fora de produção | Botão fixo de controle interno na tela de produção |
| Esconder o item pela variável de ambiente do produto | Confiar que o componente se esconde sozinho |
| Dados reais das versões do ITSM passados ao painel | Painel em homologação mostrando o exemplo fixo (NAV-01, CARD-04) |
| Status "Faltando entendimento" com texto | Status só com cor, sem texto |
| Nota de Atualização para quem usa o produto | Controle Interno aberto para o cliente final |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/internal-control.tsx`: o `InternalControlModal`, com os tipos de dados e os textos padrão no mesmo arquivo.

| Prop | O que é |
|---|---|
| `open`, `onOpenChange` | Aberto ou fechado (controlado) |
| `data` | `InternalControlData`: `updates` (versões, cada uma com `number`, `date`, `label` e `stories`), `backlogPx` e `backlogArch`. Sem `data`, o exemplo fixo |
| `onNavigate` | Recebe a `route` da história; sem ele, "Abrir no app" não aparece |
| `onExport` | Clique em Exportar |
| `labels` | Os textos, mesclados com `DEFAULT_INTERNAL_CONTROL_LABELS` (pt-BR) |

Peças por parte: painel em `Dialog` com `DialogContent size="lg"`; cabeçalho em `DialogHeader`; abas em `Tabs` com três `TabsTrigger`; versões em `Accordion`; linha de história no `StoryRow` interno; backlogs em `Table`; vazio no `EmptyState` interno; status no `StatusBadge` interno.

```tsx
<InternalControlModal
  open={aberto}
  onOpenChange={setAberto}
  data={controleDoItsm}
  onNavigate={(rota) => router.push(rota)}
  onExport={exportarEspecificacao}
  labels={{ title: "Controle interno" }}
/>
```

## O que muda no código

- **Esconder fora de produção:** o comentário do componente manda ver um `App.tsx` que não existe no repositório do @cit. No protótipo da Vitrine, o item usa `import.meta.env.DEV`, que só é verdadeiro no servidor de desenvolvimento: um build de homologação não mostra o painel. O próprio código marca como ponto de integração. Trocar por uma variável de ambiente de verdade.
- **Título fora da regra de maiúsculas:** o padrão é "Controle Interno"; a vitrine do @cit já passa "Controle interno" por `labels`. Trocar o padrão. Vale também para o item do menu no protótipo da Vitrine.
- **Status sem o Badge do DS:** o painel tem um selo próprio (`StatusBadge`) com fundo da cor a 10%; o Badge usa 15% e o tema já tem os tokens de fundo de status (`--success-bg`, `--warning-bg`, `--info-bg`), pedidos pela decisão 17. Usar o Badge.
- **"Abrir no app" fora do DS:** é um `<button>` cru. Ele leva a outra tela, então pelo Guia 5 é Link. E o ícone `arrow-up-right` é reservado para abrir em outra aba (Guia 5); aqui a navegação é no próprio produto.
- **Nome acessível de "Abrir no app"** repetido em todas as linhas, sem dizer qual história.
- **Exportar sem ação:** o botão aparece mesmo sem `onExport` e não faz nada. Esconder sem `onExport`, como já acontece com "Abrir no app".
- **Vazio próprio:** o `EmptyState` interno não é o componente de estado vazio do DS (o `empty` do shadcn, que a decisão 10 mantém). Trocar quando ele entrar.
- **Sem `DialogBody`:** a rolagem fica em cada aba (60% da tela), e não no corpo do Dialog. Funciona, mas foge do padrão do Dialog.
- **Título menor que o do Dialog** (16px em vez de 18px) e espaço reservado à mão para o X (`pe-8`).
- As medidas foram lidas do código. A tabela gerada pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda está **a gerar**.
- **Sem carregando e sem erro:** pela decisão de 17/12, carregando é Skeleton no corpo e erro ao carregar é Alert com "Tentar novamente", como no Dialog. Pôr os dois estados.
- **Celular:** o painel é um Dialog comum. Pela decisão de 17/12, ele passa a Responsive Dialog, com as tabelas empilhadas no celular.
- **Contagem dos textos:** o status diz "`labels` com 18 textos"; o tipo tem 17 textos, a função da contagem de histórias e os 5 nomes de status. Conferir a conta.
- **Catálogo:** a descrição no `registry.json` é "Componente Central IT.". Trocar pela frase "Para que serve" desta ficha (item 3.5).
