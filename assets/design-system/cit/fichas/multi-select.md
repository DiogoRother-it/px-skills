# Multi-select

**Para que serve:** escolher várias opções de uma lista, que abre ao clicar e continua aberta enquanto a pessoa marca.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa escolhe **várias** opções | A pessoa escolhe uma opção só → **Select** ou **Combobox** (Guia 1) |
| As opções vêm de uma lista definida | A pessoa **digita** os valores (e-mails, etiquetas, códigos) → **Tag input** (Guia 1) |
| A lista não cabe à vista na tela | São até 5 opções e cabem na tela → grupo de **Checkbox** à vista |
| | É ligar um filtro numa barra de ferramentas → **Toggle** (Guia 2) |
| | Os escolhidos são filtros já aplicados acima de uma tabela → **Badge** removível (ver a ficha do Badge) |

**Parecidos:** Guias 1 (escolher valores) e 2 (ligar e escolher). A ficha do **Select** traz a tabela completa do Guia 1 e a regra da busca.

**Multi-select ou Tag input?** A pergunta é de onde vem o valor. Se ele **sai de uma lista**, é Multi-select: a pessoa marca, e não consegue escolher algo que não existe. Se a pessoa **digita** o valor, é Tag input: ele junta a caixa, os chips e o teclado (Enter, vírgula, colar uma lista). Nunca monte um campo de valores juntando Input e Badges, nem Select e Badges.

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Contagem | `count` (padrão) | O campo mostra só quantos foram escolhidos ("3 grupos selecionados"). Filtros e formulários densos, quando a pessoa não precisa ver os escolhidos o tempo todo |
| Etiquetas | `badges` | Além da contagem, os escolhidos aparecem como etiquetas removíveis **embaixo do campo**. Formulários em que a pessoa precisa conferir o que escolheu antes de salvar |

**Qual usar?** No formulário, `badges`: a pessoa confere o que vai salvar sem abrir a lista. Em filtro de barra, `count`: a barra não pode crescer.

**Limite de etiquetas.** Só no `badges`. As etiquetas além do limite viram uma etiqueta "+N". Use quando a escolha pode passar de duas linhas de etiquetas: o limite é o que cabe em duas linhas na largura do campo. O "+N" hoje só informa: os escondidos se veem e se tiram abrindo a lista. Ver "O que muda no código".

**Partes da lista:**

| Parte | Onde fica | Como funciona |
|---|---|---|
| Busca | campo no topo da lista | Filtra as opções. Pela regra da busca, só a partir de 8 opções ou com busca no servidor, e a implementação de referência já segue isso sozinha. Dá para ligar a busca numa lista vinda do servidor de uma vez só |
| Opção | item com Checkbox à esquerda | Clicar marca ou desmarca. A lista continua aberta |
| Selecionar todos | rodapé, à esquerda | Sem busca, marca **todas as opções da lista**. Com a busca ativa, só as encontradas. Fica desabilitado quando todas (ou todas as encontradas) já estão marcadas. Pode sair |
| Limpar | rodapé, à direita | Desmarca tudo. Fica desabilitado quando nada está marcado |
| Etiqueta | Badge `secondary` com X | Só no `badges`. O X tira a opção da escolha |

**Selecionar todos com a busca ativa** (decisão da UX, 2026-11-26): marca só o que a busca mostra, e o rótulo diz isso: "Selecionar os 12 encontrados". Sem busca, marca a lista toda. O que já estava marcado continua marcado.

**Quando mostrar Selecionar todos:** quando marcar tudo é um caso real (todos os status, todas as filas). Em listas em que marcar tudo não faz sentido, ele sai; o Limpar continua.

**Posição da lista:** embaixo do campo, com a mesma largura dele. Sem espaço embaixo, abre para cima (decisão da UX, 2026-11-26). A implementação de referência já faz assim.

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas, filtros acima de tabela, cabeçalho de card, ao lado de um Button `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | `default` | Formulários e filtros. A mesma altura do Input, do Select e do Button padrão |

**O campo nunca cresce:** tem sempre 40px (32px no `sm`) e mostra a contagem. No `badges`, quem cresce é a área de etiquetas embaixo dele. O `sm` muda só a altura do gatilho, como no Select.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível (ou nome acessível, fora de formulário) |
| 2 | Gatilho, com a borda (`role="combobox"`) | Sim |
| 3 | Ícone | Não |
| 4 | Contagem ou placeholder | Sim |
| 5 | Seta | Sim |
| 6 | Lista, embaixo do campo, com a largura dele | Sim |
| 7 | Busca, com a lupa | A partir de 8 opções, ou com busca no servidor |
| 8 | Opção, com Checkbox à esquerda e descrição opcional | Sim |
| 9 | Carregando, sem resultados ou erro ao carregar com "Tentar novamente" | Só nesses estados, no lugar das opções |
| 10 | Pé da lista (aviso) | Não |
| 11 | Rodapé com Selecionar todos e Limpar | Sim (Selecionar todos pode sair) |
| 12 | Etiquetas, embaixo do campo, com o "+N" | Só no `badges` |
| 13 | Ajuda ou erro (do Field), embaixo das etiquetas | Não |

### Medidas por tamanho

| Medida | `default` | `sm` | Origem |
|---|---|---|---|
| Altura do gatilho | 40px | 32px | `h-10`, `h-8` (tamanhos do Button) |
| Padding do gatilho | 16px nas laterais, 8px em cima e embaixo | 16px nas laterais | `px-4`, `py-2` |
| Espaço entre ícone, contagem e seta | 8px | 8px | `gap-2` |
| Raio do gatilho e da lista | 8px | 8px | `rounded-md` = `--radius` |
| Borda | 1px | 1px | `border` |
| Seta e ícone | 16px | 16px | `size-4` (decisão 7) |
| Fonte | 14px, peso 400 | igual | `text-sm`, `font-normal` |
| Sombra do gatilho | `--sh-flat` | igual | `shadow-flat` |
| Largura do gatilho | a toda | igual | `w-full` |
| Lista: largura e distância do campo | a do campo, 4px abaixo | igual | `w-(--anchor-width)`, deslocamento 4 |
| Lista: sombra | `--sh-priority` | igual | `shadow-priority` |
| Busca | 40px de altura, 16px nas laterais, lupa de 16px | igual | `h-10`, `px-4` |
| Lista de opções | altura máxima de 300px, padding de 4px | igual | `max-h-[300px]`, `p-1` |
| Opção | padding de 8px, 8px entre Checkbox e texto, raio de 4px, no mínimo 44px de altura abaixo de 768px | igual | `p-2`, `gap-2`, `rounded-sm`, `max-md:min-h-11` |
| Carregando, sem resultados, erro | 24px em cima e embaixo (o erro também 16px nas laterais) | igual | `py-6`, `px-4` |
| Pé da lista | 16px nas laterais, 8px em cima e embaixo, borda em cima | igual | `px-4 py-2`, `border-t` |
| Rodapé | padding de 8px, borda em cima; botões `ghost` `sm` (32px), peso 400 | igual | `p-2`, `border-t` |
| Etiquetas | 8px abaixo do campo, 8px entre elas (16px abaixo de 768px) | igual | `gap-2`, `max-md:gap-4` |
| Etiqueta | 24px de altura; 8px à esquerda e 4px à direita, ao lado do X; cantos redondos, X de 14px (é o Badge removível) | igual | Badge: `ps-2 pe-1`, `rounded-full`, `size-3.5` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` | `--foreground`; placeholder em `--muted-foreground`; seta a 50% de opacidade | `--input` |
| Hover | `--border` (no escuro, `--muted`) | igual ao padrão | `--input` |
| Foco | igual ao padrão | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao padrão | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, também o placeholder | `--disabled-border`, sem sombra |
| Somente leitura | `--muted`, também no hover | igual ao padrão | `--input` |
| Lista aberta | `--popover` | `--popover-foreground` | `--border` |
| Opção em foco | `--accent` | `--accent-foreground` | |
| Descrição da opção, carregando, sem resultados, pé da lista | | `--muted-foreground` | |
| Erro ao carregar | | `--destructive-ink` | |
| Etiqueta | `--secondary` | `--secondary-foreground` | |

### Tipografia

- Contagem, placeholder, busca e opções: `text-body` (14px).
- Descrição da opção e pé da lista: `text-body-sm` (12px).
- Botões do rodapé: 14px, peso 400 (`text-body`).
- Etiqueta: `text-caption` (12px, peso 500).
- Rótulo, ajuda e erro: ver a ficha do Field.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, dentro do Field, como no Input. Substantivo no plural: "Grupos solucionadores", "Status".
- **Placeholder** diz o que escolher: "Selecione os grupos". O padrão da implementação de referência, "Selecionar...", é genérico: troque sempre.
- **Contagem com o nome do que se conta**, no plural certo: "1 grupo selecionado", "3 grupos selecionados". Nunca "3 selecionado(s)". O padrão da implementação de referência já faz o plural ("1 selecionado", "3 selecionados"), mas sem o nome: escreva o texto da contagem com o nome.
- **Placeholder da busca** diz o que se procura: "Buscar grupo", com o mesmo verbo no nome acessível da busca.
- **Sem resultados:** o texto padrão é "Nada encontrado.". Quando a tela sabe o que se procura, diga o que não foi achado: "Nenhum grupo encontrado.".
- **Opções curtas**, uma linha, primeira letra maiúscula. A etiqueta repete o rótulo da opção, então rótulo longo vira etiqueta longa.
- **Ordem das etiquetas:** a mesma da lista, e não a ordem em que a pessoa marcou. É o que a implementação de referência faz.
- **Ordem das opções:** alfabética, ou a ordem natural quando existe (como no Select).
- **Ícone de 16px** na seta (decisão 7).
- **Largura:** no formulário, o campo ocupa a coluna do grid. A implementação de referência já nasce com a largura toda. As etiquetas quebram linha dentro da mesma largura.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input` (a mesma do Input e do Select), placeholder em `--muted-foreground` | Sempre |
| Hover | Fundo um tom acima | Ponteiro em cima |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Lista em `--popover`, com sombra, embaixo do campo, com busca no topo e rodapé | Depois do clique, Enter ou Espaço |
| Opção em foco | Fundo `--accent` | Ponteiro ou seta sobre a opção |
| Com escolha | Contagem no campo; no `badges`, etiquetas embaixo | Uma ou mais opções marcadas |
| Sem resultados | O texto de sem resultados (padrão "Nada encontrado.") no lugar das opções. O rodapé continua | A busca não achou nada |
| Erro | Borda `destructive` sólida, mensagem embaixo | Obrigatório sem nenhuma escolha, ou escolha que não vale |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 18). Etiquetas sem X | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`; o foco continua visível. Mostra a contagem e as etiquetas, sem X, e não abre | O valor existe e é mostrado, mas a pessoa não pode mudar |

Desabilitado ou somente leitura: a mesma regra do Input.

**Mensagem de erro, onde fica:** no `badges`, embaixo das etiquetas, e não entre o campo e elas.

## Comportamento

- **Abre** com clique, Enter ou Espaço. O cursor vai para a busca. **Não fecha ao marcar:** a pessoa marca várias e fecha com Esc ou clicando fora.
- **Teclado na lista:** digitar filtra, as setas andam pelas opções, Enter marca ou desmarca. Tab leva ao rodapé (Selecionar todos, Limpar).
- **A escolha vale na hora**, a cada marca. Não há botão "Aplicar" dentro da lista. Num filtro avançado, quem aplica é o "Aplicar" do Sheet (decisão 14).
- **Etiqueta:** o X tira a opção sem abrir a lista. Depois de tirar, o foco vai para a próxima etiqueta, ou para o campo se era a última (regra da ficha do Badge).
- **A lista tem altura máxima** e rola por dentro. Busca e rodapé ficam fixos.
- **Lista vinda do servidor:** o mesmo do Combobox: carregando no lugar das opções, erro com "Tentar novamente", busca no servidor (300ms depois da última tecla) e aviso no pé da lista. Carregando, sem resultados e erro são anunciados (`role="status"`).
- **A busca recomeça vazia** a cada abertura, como no Combobox.

## Responsivo

- No celular, o campo ocupa a largura toda, e as etiquetas quebram linha.
- A lista acompanha a largura do campo e não passa da altura disponível na tela.
- Área de toque de no mínimo 44px no celular (decisão 18): abaixo de 768px, as opções vão a 44px de altura e o X da etiqueta (14px) tem área de 44px, que vem do Badge, com 16px entre etiquetas, como no Tag input. Os botões `sm` do rodapé seguem a área de toque do Button.

## Acessibilidade

- **Rótulo ligado ao campo**, pelo Field, no gatilho.
- **Multi-select sem rótulo visível** (filtro numa barra): nome acessível (`aria-label`) obrigatório. O campo é um `combobox`, e a contagem dentro dele não vira nome: sem nome acessível, o leitor de tela anuncia só "caixa de combinação" e não diz que há filtro aplicado.
- **O X de cada etiqueta diz o quê:** "Remover Suporte N1" (a implementação de referência já monta assim).
- **O "+N" diz o que é** para o leitor de tela: "mais 4 selecionados".
- A busca tem nome acessível, com o mesmo verbo do placeholder: "Buscar grupo".
- Somente leitura é anunciado como tal (`aria-readonly`).
- Foco sempre visível, no campo, na busca, na opção, no rodapé e no X de cada etiqueta.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Multi-select para Grupos solucionadores | Vários Selects iguais, um embaixo do outro |
| Tag input para os e-mails dos destinatários | Multi-select com lista de e-mails que a pessoa queria digitar |
| `badges` no formulário de cadastro, para conferir antes de salvar | `count` num formulário em que a pessoa precisa ver o que marcou |
| `count` com "3 status selecionados" no filtro da barra | Etiquetas embaixo de um filtro de barra, empurrando a tabela |
| Limite de etiquetas com "+N" quando a escolha pode passar de duas linhas | Vinte etiquetas empilhadas embaixo do campo |
| Grupo de Checkbox à vista para 4 opções | Multi-select com 3 opções que cabiam na tela |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/multi-select.tsx`. O gatilho é um `Button variant="secondary"` dentro de um `Popover`; a lista é o `Command` (`cmdk`); as etiquetas são `Badge variant="secondary"`.

| Contrato | No React |
|---|---|
| Opções e valor | `options: { value, label, description? }[]`, `value: string[]`, `onChange` |
| Variante | `variant="count"` (padrão) ou `variant="badges"` |
| Tamanho | `size="sm"` ou `size="default"` (padrão) |
| Limite de etiquetas | `maxVisible`, com `moreLabel(n)` para o leitor de tela |
| Contagem | `countLabel(n)` |
| Placeholder e busca | `placeholder` (padrão "Selecionar..."), `searchPlaceholder` (padrão "Buscar..."), `searchLabel` (padrão "Buscar na lista"), `searchable`, `filter` |
| Rodapé | `selectAllLabel` (padrão "Selecionar todos"), `selectFoundLabel(n)`, `showSelectAll`, `clearLabel` (padrão "Limpar") |
| X da etiqueta | `removeLabel(rotulo)` |
| Lista vinda do servidor | `loading`, `loadingText`, `error`, `errorText`, `onRetry`, `retryLabel`, `onSearch`, `searchDebounce`, `listFooter`, `emptyText` |
| Somente leitura, desabilitado | `readOnly`, `disabled` |
| Rótulo | `FieldControl` em volta do `MultiSelect`; sem rótulo visível, `aria-label` |

O que o React já faz sozinho:
- O Checkbox da opção é só desenho (`aria-hidden`, `tabIndex={-1}`); quem marca é o item do `Command`.
- Depois de tirar uma etiqueta, o foco vai para a próxima, ou para o gatilho se era a última.
- Os botões do rodapé ficam desabilitados nos limites, e também com carregando ou erro.

```tsx
<Field>
  <FieldLabel>Grupos solucionadores</FieldLabel>
  <FieldControl>
    <MultiSelect
      variant="badges"
      options={grupos}
      value={escolhidos}
      onChange={setEscolhidos}
      placeholder="Selecione os grupos"
      countLabel={(n) => (n === 1 ? "1 grupo selecionado" : `${n} grupos selecionados`)}
      searchPlaceholder="Buscar grupo"
      searchLabel="Buscar grupo"
    />
  </FieldControl>
</Field>
```

## O que muda no código

Diferenças entre esta ficha e o código:
- **Hover e borda** iguais aos do Combobox e diferentes do Select (o foco já é o mesmo nos três, decisão 18). Os três deviam ter a mesma aparência de campo. *Decidido em 17/12/2026: mesma aparência do Select: sem fundo de hover no claro e, no escuro, `--input` a 50%.*
- **"+N" sem ação:** já tem o texto para leitor de tela (`moreLabel`), mas não faz nada ao clicar. Sugestão: ao clicar, abrir a lista ou mostrar todas as etiquetas. *Decidido em 17/12/2026: o clique no "+N" abre a lista.*
- **Anúncio da remoção:** o foco já vai para a próxima etiqueta, ou para o campo, como o Tag input faz. Falta anunciar a remoção. *Decidido em 17/12/2026: anunciar "[rótulo] removido".*
- **Etiquetas fora e dentro da caixa:** no Multi-select as etiquetas ficam embaixo do campo; no Tag input, dentro da caixa. A diferença é do código e ajuda a distinguir os dois; fica assim, a menos que a UX mude.

Diferenças entre a documentação antiga e o código:
- **Sem regra na documentação:** o `multi-select` está na lista de componentes sem regra. Esta ficha passa a ser a regra.
- **Status:** o `component-status.md` diz que sem resultados e lista longa não estão na vitrine do @cit. Falta mostrar os dois, mais o `badges` com `maxVisible`.
