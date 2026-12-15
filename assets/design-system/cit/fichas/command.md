# Command

**Para que serve:** buscar e executar comandos ou ir a uma tela pelo teclado, numa lista que filtra enquanto a pessoa digita. Fica fora de formulário.
**Status:** `stable` (0.0.0), textos de interface por prop com padrão em pt-BR (ADR-0014) · **Código:** `registry/cit/ui/command.tsx`

O Command também é a peça de dentro do **Combobox** e do **Multi-select**. Quem desenha um campo usa esses componentes prontos, nunca monta o Command.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Paleta de comandos: a pessoa digita "novo chamado" ou "fila N1" e executa sem procurar no menu | É escolher o valor de um campo → **Select**, **Combobox** ou **Multi-select** (Guia 1) |
| Atalho de navegação entre telas e registros: "Ir para o chamado 4821" | São ações sobre um item (linha da tabela, card) → **Dropdown Menu** (Guia 4) |
| A busca do cabeçalho global, que é montada sobre o Command (ficha do cabeçalho global) | É filtrar a tabela que está na tela → filtros rápidos na barra acima da tabela (decisão 14) |
| | É a navegação principal do produto → **Cabeçalho global** (menu do produto) |
| | São poucas ações que cabem e devem ficar visíveis → **Button Group** (Guia 4) |

**Nunca Command como campo de formulário** (Guia 1). O valor de um campo sai de Select, Combobox ou Multi-select.

**Parecidos:** Guia 1 (escolher valores), Guia 4 (ações agrupadas).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | Radio |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |
| Vários valores que a pessoa digita (e-mails, etiquetas) | Tag input |
| Um valor livre, sem lista | Input |
| Atalho de comandos e navegação, fora de formulário | **Command** |

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Conjunto | `Command` (embutido) ou `CommandDialog` (em diálogo) | Sim |
| Busca | `CommandInput`, com a lupa à esquerda | Sim |
| Lista | `CommandList`, rola por dentro | Sim |
| Sem resultado | `CommandEmpty` | Sim |
| Grupo | `CommandGroup`, com título pelo `heading` | Não. Quando a lista mistura tipos (telas, chamados, ações) |
| Item | `CommandItem` | Sim |
| Atalho | `CommandShortcut`, à direita do item | Não |
| Separador | `CommandSeparator` | Não. Entre grupos sem título |

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Em diálogo | `CommandDialog` | Paleta de comandos que abre por cima da tela, com o fundo escurecido |
| Embutido | `Command` | Dentro de outro componente: a busca do cabeçalho global, o Combobox, o Multi-select |

**Qual atalho de teclado abre a paleta**, e se a paleta existe separada da busca do cabeçalho (que abre com "/"): **A decidir pela UX**. O código não tem atalho.

## Tamanhos

Duas densidades, sem nome no código:

| Densidade | Busca | Item | Ícone | Onde |
|---|---|---|---|---|
| Embutido | 40px | 36px | 16px | `Command` |
| Em diálogo | 48px | 52px | 20px | `CommandDialog` |

Se as duas densidades ficam: **A decidir pela UX** (ver "O que muda no código").

## Conteúdo

- **Placeholder diz o que se procura:** "Buscar telas, chamados e comandos". Nunca só "Buscar...".
- **Item de ação começa com verbo:** "Criar chamado", "Atribuir a mim", "Exportar CSV".
- **Item de navegação é o nome do destino:** "Fila Suporte N1", "Chamado 4821: VPN não conecta".
- **Grupos com título curto** quando a lista mistura tipos: "Telas", "Chamados", "Ações". Primeira letra maiúscula, o resto minúsculo.
- **Ícone** de 16px à esquerda, em cinza. Ou todos os itens do grupo têm ícone, ou nenhum.
- **Atalho** só se funciona de verdade na tela. Escreva como a pessoa digita ("Ctrl+N"; no Mac, "⌘N").
- **Sem resultado:** "Nada encontrado.", o mesmo texto do Combobox e do Multi-select.
- **Texto longo no item:** hoje quebra linha. Se quebra ou corta com reticências e mostra o resto em tooltip: **A decidir pela UX**.
- **Ordem sem busca** (o que aparece antes de a pessoa digitar: recentes, mais usados ou nada): **A decidir pela UX**.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Nada na tela (em diálogo) | Padrão |
| Aberto | Busca com o cursor, lista embaixo | Depois do atalho ou do clique que abre |
| Item em destaque | Fundo `accent` | O primeiro item da lista, setas do teclado ou ponteiro em cima |
| Item desabilitado | Opacidade de 50% (decisão 4, em revisão pela paleta da decisão 17). Hoje o código usa a cor `--disabled-text`. Ver "O que muda no código" | O comando existe, mas não vale agora |
| Sem resultado | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Carregando | Skeleton com a forma dos itens (Guia 8). Hoje não há a parte no código | Resultados vindos do servidor |

**Desabilitado ou sumir?** Como no Dropdown Menu: se o comando nunca vale nesta tela, ele não aparece. Se vale às vezes, aparece desabilitado.

## Comportamento

- **Digitar filtra** a lista na hora. Grupos sem item encontrado somem.
- **A busca é difusa** por padrão no código: as letras do termo casam espalhadas pelo texto. No Combobox, a medição com 9 status de fluxo mostrou o problema: "teste" trouxe também "Aguardando Documentação Complementar do Solicitante". O Combobox e o Multi-select aceitam outra regra de busca (`filter`). **Se o Command busca por trecho contínuo ou difuso: A decidir pela UX.**
- **Teclado:** o foco começa na busca. Setas para cima e para baixo passam pelos itens, pulando os desabilitados; Enter executa o item em destaque. Esc fecha a paleta e o foco volta para onde estava.
- **Ao executar, a paleta fecha.** O retorno vem fora dela: carregamento no lugar certo e toast no fim (Guia 8).
- **Comando que pede confirmação** (excluir, encerrar) abre o **Alert Dialog**, que substitui a paleta. Um overlay por vez (Guia 3).
- **O ponteiro também destaca** o item; o clique executa.

## Responsivo

- No celular, a paleta em diálogo ocupa a largura da tela menos 16px de cada lado (o mesmo do Dialog).
- No celular, o teclado da tela cobre parte da lista: a lista rola por dentro e a busca fica fixa no topo.
- Atalho no item no celular, onde em geral não há teclado físico: se aparece ou some, **A decidir pela UX**. Hoje o código mostra sempre.

## Acessibilidade

- **A paleta em diálogo tem nome:** título e descrição só para o leitor de tela (padrão "Paleta de comandos"). Troque pelo nome do que ela busca no produto.
- **A busca precisa de nome acessível.** O placeholder não nomeia o campo. Hoje o `CommandInput` não tem prop para isso; o Combobox ganhou `searchLabel` pelo mesmo motivo.
- O leitor de tela anuncia o item em destaque enquanto a pessoa anda com as setas.
- Item desabilitado não depende só da cor; quando o motivo não é óbvio, o código hoje não tem como dizer.
- "Nada encontrado." precisa ser anunciado, para quem não vê a lista ficar vazia.
- Foco sempre visível na busca.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Criar chamado" e "Fila Suporte N1" na paleta | Paleta com "Selecione a prioridade" como campo |
| Combobox para escolher o grupo solucionador | Command montado à mão dentro de um formulário |
| Grupos "Telas", "Chamados" e "Ações" | 40 itens soltos, sem grupo |
| "Encerrar chamado" abrindo o Alert Dialog | Comando de perigo que executa direto |
| Atalho no item só quando funciona | "Ctrl+E" escrito num comando sem atalho |
| Placeholder "Buscar telas, chamados e comandos" | Placeholder "Buscar..." como único nome da busca |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: embutido com fundo `popover` e cantos `rounded-md`. Busca de 40px com 16px nas laterais, borda embaixo, lupa de 16px a 50% de opacidade, 8px entre a lupa e o texto, texto de 14px. Lista com altura máxima de 300px, rola por dentro. Grupo com 4px de espaço interno; título do grupo em 12px peso 500, `muted-foreground`, com 8px nos dois eixos. Item com 8px nos dois eixos, texto de 14px, ícone de 16px em `muted-foreground`, 8px entre ícone e texto, cantos `rounded-sm`; em destaque, fundo `accent`. Atalho em 12px, cinza, letras espaçadas, à direita. Separador de 1px em `border`. "Nada encontrado." em 14px, centralizado, com 24px acima e abaixo. Em diálogo: sem espaço interno no Dialog, largura máxima de 512px a partir de 640px, busca de 48px, item com 16px na vertical, ícones de 20px, botão de fechar visível por padrão.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem entrada na documentação:** o Command está na lista dos sem regra. A documentação antiga só o cita como peça de montar Select com busca, Combobox e Multi-select ("Popover + Command"). No código, esses já são componentes prontos. Esta ficha passa a ser a regra.
- **Desabilitado:** o item e a busca usam a cor `--disabled-text`, enquanto o Dropdown Menu e o Context Menu usam opacidade de 50%. Alinhar os menus quando a decisão 4 for revista.
- **Busca sem nome acessível:** dar ao `CommandInput` a mesma prop `searchLabel` do Combobox.
- **Busca difusa:** o padrão do `cmdk`. Depende da decisão da UX acima; a regra deve ser a mesma no Command, no Combobox e no Multi-select.
- **Duas densidades sem nome:** o `CommandDialog` aumenta a busca para 48px, os itens para 52px e os ícones para 20px por seletores internos. Depende da decisão da UX acima.
- **Sem atalho de abertura** nem carregamento (a parte de carregamento do `cmdk` não é exportada).
- **Atalho no celular:** o `CommandShortcut` aparece sempre. Depende da decisão da UX acima.
- **Botão de fechar na paleta:** fica no canto, por cima da área da busca de 48px. Conferir se encosta na busca.
- **Exemplo da vitrine:** itens "Abrir datas" e "Abrir tour", busca "Buscar...". Trocar por um exemplo do ITSM, com grupos e placeholder que diz o que se procura.
