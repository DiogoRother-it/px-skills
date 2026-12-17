# Toggle Group

**Para que serve:** alternar como o mesmo conteúdo aparece, ou filtrar uma lista entre opções que se excluem, com botões lado a lado em que um fica pressionado.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha (usa o visual do Toggle)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Alternar a exibição: lista ou grade dos chamados, dia ou semana na agenda de atendimentos | Trocar de conteúdo na mesma página (Dados, Histórico, Anexos do chamado) → **Tabs** (Guia 2) |
| Filtrar a lista entre opções que se excluem: Todos, Abertos, Fechados | Ligar um único formato ou filtro ("Só os meus") → **Toggle** (Guia 2) |
| Agrupar os Toggles de uma barra de ferramentas, como a do editor (seleção múltipla) | Escolher o valor de um campo de formulário → **Radio** (Guia 2) ou **Select** (Guia 1) |
| São poucas opções curtas, e todas cabem à vista | Executar 2 a 5 ações relacionadas (Aprovar, Reprovar) → **Button Group** (Guia 4) |
| | Escolher a ordem da lista ("Ordenar por") → **Dropdown Menu** com item de rádio, em menu de exibição |
| | Uma configuração com efeito imediato → **Switch** (Guia 2) |

**Parecidos:** Guias 2 (ligar e escolher) e 4 (ações agrupadas). **Filtrar lista nunca é aba** (ficha das Tabs): uma aba muda o que a pessoa vê; o Toggle Group muda quais itens ela vê ou como os vê. A aparência segmentada é só do Toggle Group (decisão da UX, 2026-11-26), para quem vê saber pela forma se troca de conteúdo ou filtra.

## Qual usar (Guia 2)

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | Checkbox |
| Ligar ou desligar algo com efeito imediato, sem salvar | Switch |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas | Toggle |
| Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) | **Toggle Group** |
| Trocar de conteúdo na mesma página | Tabs |
| Escolher o valor de um campo de formulário | Radio |

Não use Tabs para filtrar uma lista (use Toggle Group).

## Variantes

O que varia é o modo de escolha e a forma. **Não existe a forma separada** (itens com espaço entre si): escolher um valor entre opções soltas é Radio (decidido em 17/12/2026).

| Formato | Identificador | Quando usar |
|---|---|---|
| Uma opção | seleção única (padrão) | **Alternar a exibição e filtrar entre opções que se excluem.** É o caso do Guia 2 |
| Várias opções | seleção múltipla | Só para juntar Toggles de uma barra de ferramentas (negrito, itálico, lista). Cada item liga e desliga sozinho |
| Segmentado | `outline` com espaçamento 0 (padrão): itens colados, borda única | **O padrão do DS** para alternar a exibição e filtrar |
| Sem borda | `default` | Dentro de uma barra que já tem borda ou fundo (a barra do editor) |

**Filtros rápidos com várias escolhas ao mesmo tempo** (por exemplo, prioridade Alta e Crítica juntas, na barra acima da tabela), decisão da UX de 17/12/2026: o recomendado é o **Multi-select**, que não ocupa espaço na barra. O Toggle Group de seleção múltipla também vale, quando o PX quer as opções à vista e elas cabem na barra.

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas e filtros acima da tabela |
| Médio | 40 | `default` (padrão) | Alternar a exibição no cabeçalho da página ou da seção |

O tamanho vem do grupo e vale para todos os itens. **Sem o grande de 48px** (`lg`), como no Toggle: ficam o `sm` e o padrão (decidido em 17/12/2026).

## Especificação

**Anatomia**

| Parte | Obrigatória |
|---|---|
| 1. Grupo (`role="group"`) | Sim |
| 2. Itens, cada um com um valor próprio | Sim, de 2 a 5 |
| 3. Nome do grupo: `aria-label` no grupo, ou rótulo visível ligado a ele | Sim (ver "Acessibilidade") |
| 4. Ícone do item, 16px | Não. Sem rótulo, o ícone é obrigatório |
| 5. Rótulo do item | Não |

**Medidas por tamanho** (do item)

| Identificador | Altura | Largura mínima | Padding lateral | Gap ícone e rótulo | Ícone | Fonte |
|---|---|---|---|---|---|---|
| `sm` | 32px (`h-8`) | nenhuma (`min-w-0`) | 16px (`px-4`) | 8px (`gap-2`) | 16px (`size-4`) | 14px peso 500 |
| `default` | 40px (`h-10`) | nenhuma | 16px | 8px | 16px | 14px peso 500 |

Sem largura mínima, o item só com ícone fica mais largo que alto.

| Espaçamento | Cantos | Borda (`outline`) | Espaço entre itens |
|---|---|---|---|
| 0 (padrão, segmentado) | só o primeiro e o último, 8px (`rounded-md` = `--radius`); os do meio, retos | 1px em `--input`, sem dobrar entre os itens (o item seguinte não tem borda inicial) | 0 |

O grupo ocupa só a largura dos itens, até a largura disponível, e os itens quebram para a linha de baixo quando não cabem. Área de toque abaixo de 768px: no mínimo 44 × 44px por item, por dentro.

**Cores por variante e estado** (fundo / texto / borda): as mesmas do Toggle.

| Identificador | Solto | Hover | Pressionado | Desabilitado | Pressionado e desabilitado |
|---|---|---|---|---|---|
| `default` | transparente / herdado / sem borda | `--muted` / `--muted-foreground` | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` | `--disabled-bg` / `--disabled-text` |
| `outline` | transparente / herdado / `--input`; no segmentado, sem sombra | `--accent` / `--accent-foreground` | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` / `--disabled-border` | `--disabled-bg` / `--disabled-text` / `--disabled-border` |

Foco: contorno sólido de 2px em `--ring`, afastado 2px, por cima dos vizinhos. Sem opacidade no desabilitado (decisão 18). No tema centralit, `--accent` é #f4f9ec no claro e #212f1e no escuro.

**Tipografia:** `text-label` (14/20px, peso 500). O item não quebra linha.

## Conteúdo

- **Opções paralelas:** todas do mesmo tipo e no mesmo formato ("Lista", "Grade"; "Dia", "Semana", "Mês").
- **Curtas:** uma ou duas palavras. O item não quebra linha.
- **Quantidade: de 2 a 5 itens** (decidido em 17/12/2026).
- **Filtro começa por "Todos"** quando há a opção de não filtrar.
- **Só com ícone** quando o ícone é conhecido (lista, grade). Cada item leva nome acessível e tooltip (ver "Acessibilidade").
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Item solto | Fundo transparente; no `outline`, borda `--input` | Opção não escolhida |
| Hover | Fundo `--muted` (`default`) ou `--accent` (`outline`) | Ponteiro em cima |
| Pressionado | Fundo `--accent`, texto `--accent-foreground` e borda de 1px na cor `--primary` (3:1 ou mais), como no Toggle | Opção escolhida |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18), por cima dos vizinhos | Navegando pelo teclado |
| Desabilitado | Texto em `--disabled-text` no item ou no grupo inteiro; pressionado e desabilitado, fundo `--disabled-bg`. Sem opacidade (decisão 18) | A opção não se aplica agora |

## Comportamento

- **Teclado:** Tab entra no grupo uma vez só; as setas andam entre os itens, voltando ao primeiro depois do último; Espaço ou Enter pressiona. Tab de novo sai do grupo.
- **Uma opção:** pressionar um item solta o outro. **Sempre há um item pressionado**: a lista sempre aparece de algum jeito, e o filtro sempre tem um valor ("Todos"). Clicar no item já pressionado não solta (ver "O que muda no código").
- **Efeito imediato.** A exibição troca na hora; o filtro aplica na hora (decisão 14).
- **A escolha da exibição fica guardada** entre visitas, por tela, no navegador (decidido em 17/12/2026).
- **Filtro que vai ao servidor:** a lista mostra o carregamento dela (Skeleton, Guia 8), o grupo não.

## Responsivo

- No celular, área de toque de no mínimo 44 × 44px em cada item (decisão 18), a mesma do Toggle, sem mudar o desenho.
- **Grupo que não cabe na largura** (decisão da UX, 17/12/2026): abaixo de 768px, o grupo que não cabe vira **Select**, com as mesmas opções e o mesmo valor. Se couber, continua Toggle Group. Os itens nunca quebram para a linha de baixo.

## Acessibilidade

- **Nome do grupo obrigatório:** `aria-label` ("Exibição", "Situação") ou rótulo visível ligado ao grupo.
- **Cada item anuncia o estado** com `aria-pressed`: "Grade, botão de alternância, pressionado".
- **Item só com ícone:** nome acessível e tooltip com o mesmo nome, como o Button só com ícone (decisão 2). O Rich Text Editor faz assim; o código do grupo não obriga.
- **Estado não só pela cor.** O pressionado tem a borda de 1px em `--primary`, como no Toggle. Hoje o código marca só pelo fundo `--accent` (ver "O que muda no código").
- Foco sempre visível, por cima da borda dos vizinhos.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Toggle Group "Todos, Abertos, Fechados" acima da lista de chamados | Abas "Todos, Abertos, Fechados" para filtrar a lista |
| Lista ou grade com um sempre pressionado | Grupo em que a pessoa solta tudo e a lista fica sem modo |
| Tabs para Dados, Histórico e Anexos do chamado | Toggle Group para trocar de seção do chamado |
| Radio para a prioridade no formulário do chamado | Toggle Group como campo de formulário |
| Ícones de lista e grade com tooltip | Ícones sem nome acessível |
| Button Group para Aprovar e Reprovar | Toggle Group com ações que não ficam pressionadas |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/toggle-group.tsx`, que usa o `toggleVariants` do `registry/cit/ui/toggle.tsx`.

| Conceito da ficha | Na implementação |
|---|---|
| Grupo | `ToggleGroup` (`role="group"`), com `variant`, `size` e `spacing` (número; padrão 0) |
| Item e seu valor | `ToggleGroupItem` com `value` |
| Seleção múltipla | `multiple` no `ToggleGroup`; sem ele, seleção única |
| Volta ao primeiro depois do último | `loopFocus` (Base UI) |
| Grupo inteiro desabilitado | `disabled` no `ToggleGroup` |
| Espaço entre itens | `gap` de `--spacing` vezes o `spacing` |
| Quebra de linha | `flex-wrap` no grupo |
| Área de toque | `touch-target`, vindo do Toggle |

O item troca o `px-2` e a largura mínima do Toggle por `px-4` e `min-w-0`.

## O que muda no código

- **Sempre um pressionado:** no modo de uma opção, clicar no item pressionado solta e o valor fica vazio. Hoje quem monta precisa ignorar o vazio (a vitrine do @cit faz isso nos seletores de prancha, marca e idioma). Levar para o componente, ou documentar como obrigatório.
- **Sombra do grupo morta:** a classe `data-[spacing=default]:data-[variant=outline]:shadow-flat` nunca casa, porque `spacing` é número e o atributo sai "0". Os itens tiram a própria sombra quando colados. Resultado: o segmentado não tem sombra, e o Toggle solto `outline` tem.
- **Item só com ícone fora do quadrado:** o item troca o `px-2` e a largura mínima do Toggle por `px-4` e `min-w-0`. O Rich Text Editor desfaz isso à mão (`px-2`).
- **Pressionado com pouco contraste e hover igual ao pressionado no `outline`:** os mesmos pontos da ficha do Toggle, porque as classes vêm do `toggleVariants`. A borda de 1px em `--primary` no pressionado (decisão de 17/12) vem junto quando o Toggle mudar.
- **Pressionado que some com o Tooltip:** o código repete o realce em `aria-pressed` e `aria-checked` porque o Tooltip, montado sobre o item, pode sobrescrever o `data-pressed`. Funciona, mas é contorno; vale um teste na vitrine.
- **Quebra de linha:** `flex-wrap` no grupo desmancha o segmentado em telas estreitas. Pela decisão de 17/12, abaixo de 768px o grupo que não cabe vira Select; o componente ainda não faz essa troca sozinho, e quem monta a tela precisa fazer.
- **Documentação antiga:** trata o segmentado como variação do Button Group ("Segmentado, seleção única", "ou segmentado via ToggleGroup"). Pelo Guia 4, Button Group é para ações; escolher a exibição ou o filtro é Toggle Group, pelo Guia 2. Tirar o segmentado do Button Group.
- **Exemplos da vitrine do @cit:** horários de agendamento com `multiple` e `spacing` (escolha de valor, que é Radio pelo Guia 1) e filtros de catálogo com `multiple`. Pela decisão de 17/12, o filtro de catálogo com várias escolhas pode ficar como está, e o recomendado é o Multi-select.
- **Tamanho `lg` sai:** pela decisão de 17/12, ficam só o `sm` e o padrão. Sai junto com o `lg` do `toggleVariants` (ficha do Toggle).
- **Forma separada sai:** pela decisão de 17/12, o grupo é sempre colado. Tirar o espaçamento maior que 0 (`spacing`) e trocar os horários de agendamento da vitrine do @cit por Radio.
- **Quantidade:** o código aceita qualquer número de itens. Pela decisão de 17/12, de 2 a 5; conferir nos exemplos.
- **Guardar a exibição:** o código não guarda a escolha. Pela decisão de 17/12, a escolha da exibição fica guardada por tela, no navegador.
