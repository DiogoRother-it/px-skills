# Select

**Para que serve:** escolher uma opção de uma lista curta e fixa, que abre ao clicar e fecha depois da escolha.
**Status:** `stable` · **Código:** `registry/cit/ui/select.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **uma** opção | A lista tem 8 opções ou mais → **Combobox** (Guia 1) |
| A lista tem **até 7** opções fixas | As opções vêm do servidor, em qualquer quantidade → **Combobox** (Guia 1) |
| Não há espaço para mostrar todas as opções | São até 5 opções e cabem na tela → **Radio** (Guia 1) |
| | A pessoa escolhe várias opções → **Multi-select** (Guia 1) |
| | A pessoa digita os valores → **Tag input** ou **Input** (Guia 1) |
| | É alternar como o conteúdo aparece, fora de formulário → **Toggle Group** (Guia 2) |
| | É uma lista de ações sobre um item → **Dropdown Menu** (Guia 4) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | Radio |
| Uma opção de uma lista de até 7 | **Select** |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |
| Vários valores que a pessoa digita (e-mails, etiquetas) | Tag input |
| Um valor livre, sem lista | Input |
| Atalho de comandos e navegação, fora de formulário | Command |

**A regra da busca.** Toda lista que abre ganha campo de busca a partir de 8 opções, e sempre que as opções vêm do servidor, em qualquer quantidade. Até 7 opções fixas, abre sem busca. Vale também para o Multi-select.

Na prática, o Select **nunca tem busca**: quando a lista chega a 8, ou passa a vir do servidor, o Select dá lugar ao **Combobox**, que é o Select com busca. Se a lista é fixa mas pode crescer (cadastro do cliente), comece pelo Combobox.

**Combobox, em uma linha:** mesma aparência de campo, lista com busca, carregamento e erro ao buscar no servidor, e o valor sempre sai da lista. Detalhes na ficha do Combobox.

## Variantes

O Select não tem variante visual. As partes da lista:

| Parte | Nome no código | Quando usar |
|---|---|---|
| Opção | `SelectItem` | Cada opção. A escolhida ganha um check à direita |
| Grupo com título | `SelectGroup` com `SelectLabel` | Opções que se dividem em blocos com nome. Raro numa lista de até 7 |
| Separador | `SelectSeparator` | Separar blocos sem título |
| Opção desabilitada | `SelectItem` com `disabled` | A opção existe mas não vale agora. Se a pessoa vai estranhar, explique na ajuda do campo |

**Posição da lista:** **embaixo do campo é o padrão**, igual ao Combobox e ao Multi-select; sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). No código, é o `position="popper"`, padrão do `SelectContent`. O `item-aligned` (lista por cima do campo) continua existindo, mas não é o padrão.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` (no `SelectTrigger`) | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm` |
| Médio | 40 | padrão | Formulários. A mesma altura do Input e do Button padrão |

O `sm` muda só a altura (pelos tokens `--control-h-sm` e `--control-h-md`): padding, texto, lista e opções ficam iguais. Toda a família de campos tem o mesmo `size="sm"` (decisão 18): Input, PasswordInput, Input Group, Combobox, Multi-select, Tag input e os seletores de data. Num filtro `sm` com lista de 8 ou mais, use o Combobox `sm`.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do `Field`, como no Input.
- **Placeholder** diz o que escolher: "Selecione a prioridade". Nunca uma opção falsa como "Nenhum" no topo da lista.
- **Opções curtas**, uma linha, primeira letra maiúscula. O campo mostra a opção escolhida e corta o texto longo com reticências.
- **Ordem com sentido:** a ordem natural (Baixa, Média, Alta) ou a alfabética. Não traga a mais usada para o topo, porque isso quebra a ordem natural; se uma opção é o caso comum, ela pode vir como valor inicial.
- **Ícone de 16px** nas opções e na seta (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid, como o Input. O código nasce com a largura do conteúdo (`w-fit`).

**Textos dos estados da lista** (todos por prop no `SelectContent`, com padrão em pt-BR; as mesmas props do Combobox):

| Estado | Prop | Padrão do código | Escreva |
|---|---|---|---|
| Carregando | `loadingText` | "Carregando opções…" | O padrão serve. Se quiser, o que carrega: "Carregando prioridades…" |
| Erro ao carregar | `error` (texto) ou `errorText` | "Não foi possível carregar as opções." | O que falhou, sem código técnico |
| Tentar de novo | `retryLabel` | "Tentar novamente" | O padrão serve |

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, placeholder em `--muted-foreground` | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo (para cima sem espaço) | Depois do clique, Enter, Espaço ou seta |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Erro | Borda `destructive` sólida, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, no claro e no escuro. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`; o foco continua visível. Mostra o valor e não abre | O valor existe e é mostrado, mas a pessoa não pode mudar |
| Carregando | "Carregando opções…" no lugar das opções, sem animação | `loading` no `SelectContent`: as opções ainda não chegaram |
| Erro ao carregar | Mensagem em `destructive-ink` e o botão "Tentar novamente" no lugar das opções | `error` no `SelectContent`: as opções não vieram. O botão só aparece com `onRetry` |

Desabilitado ou somente leitura: a mesma regra do Input.

**Carregando e erro ao carregar ficam dentro da lista**, e não no campo, como no Combobox. Erro ao carregar a lista não é erro do campo e não pinta a borda de vermelho.

## Comportamento

- **Abre** com clique, Enter, Espaço ou as setas. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** setas andam pelas opções, digitar a primeira letra pula para a opção, Enter escolhe.
- Opção desabilitada é pulada pelas setas.
- **Lista longa demais para a tela:** rola, com setas de rolagem em cima e embaixo. Se chegou a rolar, provavelmente é caso de Combobox.
- **Erro ao carregar:** a lista abre com o foco no "Tentar novamente", para quem usa teclado alcançar o botão (a lista do Select não é parada de Tab). O botão refaz a carga sem fechar a lista; quando as opções chegam, as setas andam por elas.
- **Não há como limpar** a escolha no Select. Se o campo é opcional e a pessoa precisa voltar ao vazio, use o Combobox com `onClear`, mesmo com até 7 opções (exceção ao Guia 1).

## Responsivo

- No celular, o campo ocupa a largura toda.
- Área de toque de no mínimo 44px no celular (decisão 18): abaixo de 768px, o gatilho tem uma área invisível de 44px de altura (o utilitário `touch-target` do tema), e o `sm` (32) fica dentro dela sem mudar o desenho. As opções vão a 44px de altura.
- A lista não passa da altura disponível na tela e rola por dentro.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo `Field` (`FieldControl` em volta do `SelectTrigger`).
- **Select sem rótulo visível** (filtro numa barra): nome acessível obrigatório.
- Somente leitura é anunciado como tal (`aria-readonly`).
- Carregando e erro ao carregar são anunciados (`role="status"`).
- Foco sempre visível, no campo, na opção e no "Tentar novamente".

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Select para Prioridade (Baixa, Média, Alta, Crítica) | Combobox com busca para 4 opções fixas |
| Radio para Sim e Não, à vista | Select com duas opções |
| Combobox para Grupo solucionador (vem do servidor) | Select com 40 grupos e rolagem |
| Multi-select para vários grupos | Vários Selects iguais, um embaixo do outro |
| Placeholder "Selecione a prioridade" | Opção "Nenhum" no topo da lista fazendo papel de limpar |
| Select `sm` num filtro ao lado de um Button `sm` | Select de 40 numa barra de botões de 32 |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: altura de 40px (32px no `sm`), padding lateral de 16px, texto de 14px, raio de 8px (`--radius-md`), borda de 1px (`--input`), espaço de 8px entre valor e seta, seta e ícones de 16px. Lista com largura mínima de 128px, padding de 4px, afastada 4px do campo. Opção com texto de 14px e padding de 8px (32px à direita, para o check), no mínimo 44px de altura abaixo de 768px. Título de grupo de 12px. Carregando e erro com 24px de padding vertical e 16px na lateral, texto de 14px; o "Tentar novamente" é um Button `ghost` `sm`, 8px abaixo da mensagem.

## O que muda no código

- **Largura:** o gatilho nasce `w-fit`; o Combobox nasce com a largura toda. Os dois deviam ter o mesmo comportamento. *Espera decisão: qual largura padrão os dois adotam.*
- O Select não tem `onClear`, que o Combobox, o Multi-select e os seletores de data já têm.
- **Select que carrega do servidor:** o `SelectContent` aceita `loading` e `error`, mas a regra da busca manda lista vinda do servidor para o Combobox. O caso que sobra é a lista curta e fixa que o produto busca ao abrir a tela. *Espera decisão: quando o Select pode carregar as opções do servidor.*
- **Carregando sem anel:** o Select mostra só o texto, porque o DS não tem animação em repetição além do Skeleton; o Combobox mostra o anel girando e "Carregando...". *Espera decisão: alinhar os dois (com ou sem anel, e o mesmo texto padrão).*
