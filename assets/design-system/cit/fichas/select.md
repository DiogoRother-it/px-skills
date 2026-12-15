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

**Posição da lista:** **embaixo do campo é o padrão**, igual ao Combobox e ao Multi-select; sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). No código, isso é `position="popper"`; o `item-aligned` atual (lista por cima do campo) deixa de ser o padrão.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` (no `SelectTrigger`) | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm` |
| Médio | 40 | padrão | Formulários. A mesma altura do Input e do Button padrão |

O Combobox só tem 40px. Num filtro `sm` com lista de 8 ou mais, ainda não há opção do mesmo tamanho. Ver "O que muda no código".

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do `Field`, como no Input.
- **Placeholder** diz o que escolher: "Selecione a prioridade". Nunca uma opção falsa como "Nenhum" no topo da lista.
- **Opções curtas**, uma linha, primeira letra maiúscula. O campo mostra a opção escolhida e corta o texto longo com reticências.
- **Ordem com sentido:** a ordem natural (Baixa, Média, Alta) ou a alfabética. Não traga a mais usada para o topo, porque isso quebra a ordem natural; se uma opção é o caso comum, ela pode vir como valor inicial.
- **Ícone de 16px** nas opções e na seta (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid, como o Input. O código nasce com a largura do conteúdo (`w-fit`).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, placeholder em `--muted-foreground` | Sempre |
| Foco | Borda `--ring` e anel de 3px a 50% | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo ou sobre o campo | Depois do clique, Enter, Espaço ou seta |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Erro | Borda e anel na cor `destructive`, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 4) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, sem anel de foco. Mostra o valor e não abre | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

## Comportamento

- **Abre** com clique, Enter, Espaço ou as setas. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** setas andam pelas opções, digitar a primeira letra pula para a opção, Enter escolhe.
- Opção desabilitada é pulada pelas setas.
- **Lista longa demais para a tela:** rola, com setas de rolagem em cima e embaixo. Se chegou a rolar, provavelmente é caso de Combobox.
- **Não há como limpar** a escolha no Select. Se o campo é opcional e a pessoa precisa voltar ao vazio, use o Combobox com `onClear`, mesmo com até 7 opções (exceção ao Guia 1).

## Responsivo

- No celular, o campo ocupa a largura toda.
- Área de toque de no mínimo 44px no celular: o `sm` (32) fica dentro de uma área maior.
- A lista não passa da altura disponível na tela e rola por dentro.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo `Field` (`FieldControl` em volta do `SelectTrigger`).
- **Select sem rótulo visível** (filtro numa barra): nome acessível obrigatório.
- Somente leitura é anunciado como tal (`aria-readonly`).
- Foco sempre visível, no campo e na opção.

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

Do código, hoje: altura de 40px (32px no `sm`), padding lateral de 16px, texto de 14px, raio de 8px (`--radius-md`), borda de 1px (`--input`), espaço de 8px entre valor e seta, seta e ícones de 16px. Lista com largura mínima de 128px, padding de 4px, afastada 4px do campo. Opção com texto de 14px e padding de 8px (32px à direita, para o check). Título de grupo de 12px.

## O que muda no código

- **Limite da busca:** a documentação antiga diz Select até cerca de 10 opções e busca a partir de 10 a 15. A regra da UX é outra: busca a partir de 8, ou sempre que vem do servidor.
- **"Combobox" mudou de sentido:** na documentação antiga, Combobox aceita valor digitado fora da lista, e o "Select com busca" é outro componente. No código, o `Combobox` é o Select com busca (o valor sempre sai da lista) e cobre também o "Async Select" (`loading`, `error`, `onSearch`). Não há componente de valor livre com sugestões, e ele só será criado quando um produto pedir (decisão da UX, 2026-11-26).
- **Multi-select sempre tem busca**, mesmo com 3 opções. A regra pede busca só a partir de 8 ou vindo do servidor.
- **Tamanho `sm`:** existe no Select e não existe no Combobox nem no Multi-select. Um filtro de 32px com lista longa fica sem opção.
- **Largura:** o gatilho nasce `w-fit`; o Combobox nasce com a largura toda. Os dois deviam ter o mesmo comportamento.
- **Posição da lista:** o Select abre sobre o campo (`item-aligned`), o Combobox abre embaixo. Pendente: a UX escolhe um.
- **Mensagem de erro do Combobox ao carregar** usa `text-destructive`; passa a `-ink` (decisão 6).
- O Select não tem `onClear`, que o Combobox, o Multi-select e os seletores de data já têm.

Das decisões da UX de 2026-11-26:
- `popper` (lista embaixo do campo, virando para cima sem espaço) como padrão do Select, no lugar do `item-aligned`.
