# Select

**Para que serve:** escolher uma opção de uma lista curta e fixa, que abre ao clicar e fecha depois da escolha.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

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

| Parte | Quando usar |
|---|---|
| Opção | Cada opção. A escolhida ganha um check à direita |
| Grupo com título | Opções que se dividem em blocos com nome. Raro numa lista de até 7 |
| Separador | Separar blocos sem título |
| Opção desabilitada | A opção existe mas não vale agora. Se a pessoa vai estranhar, explique na ajuda do campo |

**Posição da lista:** **embaixo do campo é o padrão**, igual ao Combobox e ao Multi-select; sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). A lista por cima do campo, com a opção escolhida sobre ele, continua existindo, mas não é o padrão.

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm` |
| Médio | 40 | `default` | Formulários. A mesma altura do Input e do Button padrão |

O `sm` muda só a altura (pelos tokens `--control-h-sm` e `--control-h-md`): padding, texto, lista e opções ficam iguais. Toda a família de campos tem o mesmo `sm` (decisão 18): Input, campo de senha, Input Group, Combobox, Multi-select, Tag input e os seletores de data. Num filtro `sm` com lista de 8 ou mais, use o Combobox `sm`.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível (ou nome acessível, fora de formulário) |
| 2 | Gatilho, com a borda | Sim |
| 3 | Valor escolhido ou placeholder | Sim |
| 4 | Seta | Sim |
| 5 | Lista, que abre embaixo do campo | Sim |
| 6 | Opção, com o check à direita na escolhida | Sim |
| 7 | Título de grupo | Não |
| 8 | Separador | Não |
| 9 | Setas de rolagem da lista | Só quando a lista rola |
| 10 | Carregando ou erro ao carregar, com "Tentar novamente" | Só nesses estados, no lugar das opções |
| 11 | Ajuda ou erro (do Field) | Não |
| 12 | Botão de limpar (X), antes da seta | Só no Select de filtro opcional, com valor escolhido |

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura do gatilho | 40px | 32px | `--control-h-md`, `--control-h-sm` |
| Padding do gatilho | 16px nas laterais, 8px em cima e embaixo | igual | `px-4`, `py-2` |
| Espaço entre valor e seta | 8px | 8px | `gap-2` |
| Raio do gatilho e da lista | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Seta e ícones | 16px | 16px | `size-4` (decisão 7) |
| Fonte | 14px | 14px | `text-sm` |
| Sombra do gatilho | `--sh-flat` | `--sh-flat` | `shadow-flat` |
| Largura do gatilho | toda a largura disponível, como os outros campos | igual | `w-full` |
| Lista: largura mínima | 128px, e no mínimo a do gatilho | igual | `min-w-[8rem]` |
| Lista: padding e distância do campo | 4px e 4px | igual | `p-1`, deslocamento 4 |
| Lista: altura máxima | a disponível na tela | igual | |
| Lista: sombra | `--sh-priority` | igual | `shadow-priority` |
| Opção | padding de 8px (32px à direita, para o check); raio de 4px; no mínimo 44px de altura abaixo de 768px | igual | `py-2 ps-2 pe-8`, `rounded-sm`, `max-md:min-h-11` |
| Título de grupo | 12px, padding de 8px | igual | `text-xs`, `p-2` |
| Separador | 1px, 4px de margem | igual | `h-px`, `my-1` |
| Botão de limpar | X de 16px, 8px antes da seta; área de toque de 44px | igual | `size-4` |
| Carregando e erro | padding de 24px em cima e embaixo e 16px nas laterais; o "Tentar novamente" 8px abaixo da mensagem | igual | `py-6 px-4`, `gap-2` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | herda (`--foreground`); placeholder e ícones em `--muted-foreground`; seta a 50% de opacidade | `--input` |
| Hover | no claro, igual ao padrão (o código não muda o fundo); no escuro, `--input` a 50% (decidido em 21/12/2026) | igual ao padrão | igual ao padrão |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, também placeholder e ícones | `--disabled-border`, sem sombra |
| Somente leitura | nenhum | `--foreground`; vazio ("Não informado") em `--muted-foreground` | nenhuma, sem sombra (decidido em 20/12/2026) |
| Lista aberta | `--popover` | `--popover-foreground` | `--border` |
| Botão de limpar | | `--foreground` a 50% de opacidade; 100% no hover | |
| Opção em foco | `--accent` | `--accent-foreground` | pelo teclado, contorno de 2px em `--ring` por dentro da opção (corrigido em 20/12/2026) |
| Opção desabilitada | | `--disabled-text` | |
| Título de grupo | | `--muted-foreground` | |
| Separador | `--border` | | |
| Carregando | | `--muted-foreground` | |
| Erro ao carregar | | `--destructive-ink` | |

### Tipografia

- Valor, placeholder e opções: `text-body` (14px).
- Título de grupo: `text-body-sm` (12px).
- Carregando e erro ao carregar: `text-body` (14px). O "Tentar novamente" segue o Button `ghost` `sm`.
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do Field, como no Input.
- **Placeholder** diz o que escolher: "Selecione a prioridade". Nunca uma opção falsa como "Nenhum" no topo da lista.
- **Opções curtas**, uma linha, primeira letra maiúscula. O campo mostra a opção escolhida e corta o texto longo com reticências.
- **Ordem com sentido:** a ordem natural (Baixa, Média, Alta) ou a alfabética. Não traga a mais usada para o topo, porque isso quebra a ordem natural; se uma opção é o caso comum, ela pode vir como valor inicial.
- **Ícone de 16px** nas opções e na seta (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid, como o Input e o Combobox. A implementação de referência nasce com a largura toda; numa barra de ferramentas, a tela dá a largura (a paginação usa a do conteúdo).

**Textos dos estados da lista** (todos configuráveis, com padrão em pt-BR; os mesmos do Combobox):

| Estado | Texto padrão | Escreva |
|---|---|---|
| Carregando | "Carregando opções…" | O padrão serve. Se quiser, o que carrega: "Carregando prioridades…" |
| Erro ao carregar | "Não foi possível carregar as opções." | O que falhou, sem código técnico |
| Tentar de novo | "Tentar novamente" | O padrão serve |

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, placeholder em `--muted-foreground` | Sempre |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo (para cima sem espaço) | Depois do clique, Enter, Espaço ou seta |
| Opção em foco | Fundo `--accent`; pelo teclado, também o contorno de 2px em `--ring`, por dentro da opção, porque o fundo sozinho não chega a 3:1 (corrigido em 20/12/2026) | Ponteiro ou seta sobre a opção |
| Erro | Borda `destructive` sólida, mensagem embaixo | Campo obrigatório vazio ou escolha inválida |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, no claro e no escuro. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Sem caixa: o rótulo da opção escolhida em texto comum, 14px em `--foreground`, 4px abaixo do rótulo, sem seta e sem X. Vazio: "Não informado" em `--muted-foreground`. Cursor comum; o texto continua selecionável e copiável, e o campo segue na ordem do Tab, com o foco em volta do texto. Não abre (decidido em 20/12/2026; medidas na ficha do Input) | O valor existe e é mostrado, mas a pessoa não pode mudar |
| Carregando | O Loading (anel e "Carregando opções…") dentro da lista, no lugar das opções (decidido em 17/12/2026) | As opções ainda não chegaram |
| Erro ao carregar | Mensagem em `destructive-ink` e o botão "Tentar novamente" no lugar das opções | As opções não vieram. O botão só aparece quando a tela sabe refazer a carga |

Desabilitado ou somente leitura: a mesma regra do Input.

**Carregando e erro ao carregar ficam dentro da lista**, e não no campo, como no Combobox. Erro ao carregar a lista não é erro do campo e não pinta a borda de vermelho.

## Comportamento

- **Abre** com clique, Enter, Espaço ou as setas. **Fecha** ao escolher, com Esc ou clicando fora.
- **Teclado na lista:** setas andam pelas opções, digitar a primeira letra pula para a opção, Enter escolhe.
- Opção desabilitada é pulada pelas setas.
- **Lista longa demais para a tela:** rola, com setas de rolagem em cima e embaixo. Se chegou a rolar, provavelmente é caso de Combobox.
- **Erro ao carregar:** a lista abre com o foco no "Tentar novamente", para quem usa teclado alcançar o botão (a lista do Select não é parada de Tab). O botão refaz a carga sem fechar a lista; quando as opções chegam, as setas andam por elas.
- **Botão de limpar só no Select de filtro opcional** (decidido em 18/12/2026): o filtro numa barra acima da tabela, em que o vazio quer dizer "sem filtro", pode ter o botão de limpar dentro do campo, que volta ao vazio. **Nunca em formulário.** Campo de formulário opcional que precisa voltar ao vazio usa o Combobox com o botão de limpar, mesmo com até 7 opções (exceção ao Guia 1).

## Responsivo

- No celular, o campo ocupa a largura toda.
- Área de toque de no mínimo 44px no celular (decisão 18): abaixo de 768px, o gatilho tem uma área invisível de 44px de altura, e o `sm` (32) fica dentro dela sem mudar o desenho. As opções vão a 44px de altura.
- A lista não passa da altura disponível na tela e rola por dentro.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field, no gatilho.
- **Select sem rótulo visível** (filtro numa barra): nome acessível obrigatório.
- Somente leitura é anunciado como tal (`aria-readonly`). O valor é um texto com papel de caixa de texto, que entra no Tab e leva o nome do rótulo (decidido em 20/12/2026).
- **A lista tem nome:** o do rótulo do campo (`aria-labelledby`), ou o nome acessível do gatilho quando não há rótulo visível (corrigido em 20/12/2026).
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
| Botão de limpar no Select de filtro "Situação" acima da tabela | Botão de limpar no Select de Prioridade do formulário |
| Select `sm` num filtro ao lado de um Button `sm` | Select de 40 numa barra de botões de 32 |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/select.tsx`, sobre o Select do Base UI.

| Contrato | No React |
|---|---|
| Campo e somente leitura | `Select` (raiz), com `readOnly`: fica fechado, e o `SelectTrigger` vira um `div` com `role="textbox"`, `aria-readonly`, `tabIndex` 0 e o mesmo `id`, nomeado pelo rótulo do `Field` (`aria-labelledby`), com o `SelectValue` de dentro. Vazio mostra `emptyLabel` (padrão "Não informado"), na raiz |
| Gatilho e tamanho | `SelectTrigger` com `size="sm"` ou `size="default"` (padrão); o valor em `SelectValue` |
| Lista | `SelectContent`. `position="popper"` (padrão, embaixo do campo) ou `"item-aligned"` (por cima); `side="bottom"`, `sideOffset={4}` |
| Opção, desabilitada | `SelectItem`, com `disabled` |
| Grupo com título | `SelectGroup` com `SelectLabel` |
| Separador | `SelectSeparator` |
| Carregando | `loading` e `loadingText` no `SelectContent` |
| Erro ao carregar | `error` (`true` ou texto), `errorText`, `onRetry` e `retryLabel` no `SelectContent` |
| Rótulo | `FieldControl` em volta do `SelectTrigger` |
| Botão de limpar (só filtro opcional) | `onClear` e `clearLabel` (padrão "Limpar seleção") no `Select`, com `value` controlado |

O que o React já faz sozinho:
- Com erro ao carregar e `onRetry`, o "Tentar novamente" (`Button variant="ghost" size="sm"`) recebe `autoFocus`, porque a lista do Select não é parada de Tab.
- A precedência é carregando, depois erro, depois a lista.
- O gatilho usa o utilitário `touch-target` do tema; a opção vai a `min-h-11` abaixo de 768px.
- A lista não usa `h-(--anchor-height)`, que no Base UI prendia a lista na altura do gatilho.

**Botão de limpar (`onClear`).** ⚠️ Só no Select de filtro opcional, em que o vazio quer dizer "sem filtro" (decidido em 18/12/2026). **Nunca em formulário:** campo de formulário opcional que precisa voltar ao vazio usa o Combobox com `onClear`.
- `onClear` vai no `Select` (raiz), que precisa de `value` controlado: a função zera o valor (`setSituacao(null)`). `clearLabel` é o nome acessível do X (padrão "Limpar seleção").
- O X aparece só com valor escolhido, e nunca com `readOnly` ou `disabled`.
- O X é um `button` irmão do gatilho, e não filho (botão dentro de botão é HTML inválido): o `SelectTrigger` ganha um invólucro `relative w-full` (`data-slot="select-trigger-wrapper"`), e o X (`data-slot="select-clear"`) é desenhado por cima de um lugar reservado no gatilho, 8px antes da seta, com área de toque de 44px pelo `::after`. É parada de Tab depois do gatilho, e ao limpar o foco volta ao gatilho. Mesmo desenho do X do Combobox.
- Sem `onClear`, o DOM e o desenho do gatilho são os de sempre.
- Com `onClear`, a largura vem do invólucro, que ocupa a largura toda: numa barra de filtros, quem dá a largura é o contêiner do Select, e não o `className` do `SelectTrigger`.

```tsx
<Field required error={erro}>
  <FieldLabel>Prioridade</FieldLabel>
  <Select value={prioridade} onValueChange={setPrioridade}>
    <FieldControl>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Selecione a prioridade" />
      </SelectTrigger>
    </FieldControl>
    <SelectContent>
      <SelectItem value="baixa">Baixa</SelectItem>
      <SelectItem value="media">Média</SelectItem>
    </SelectContent>
  </Select>
</Field>
```

```tsx
// Filtro opcional acima da tabela: o vazio é "sem filtro".
<Select value={situacao} onValueChange={setSituacao} onClear={() => setSituacao(null)}>
  <SelectTrigger size="sm" aria-label="Situação">
    <SelectValue placeholder="Todas as situações" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="aberto">Aberto</SelectItem>
    <SelectItem value="resolvido">Resolvido</SelectItem>
  </SelectContent>
</Select>
```

## O que muda no código

Nada pendente.
