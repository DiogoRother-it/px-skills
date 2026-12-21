# Command

**Para que serve:** buscar e executar comandos ou ir a uma tela pelo teclado, numa lista que filtra enquanto a pessoa digita. Fica fora de formulário.
**Status:** `stable` (0.0.0), textos de interface por prop com padrão em pt-BR (ADR-0014) · **Implementação de referência:** React (@cit), no fim da ficha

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

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Em diálogo | `command-dialog`: o nome do componente no código serve de identificador (decidido em 21/12/2026) | Paleta de comandos que abre por cima da tela, com o fundo escurecido. É também a busca do cabeçalho global, que abre com Ctrl/Cmd + K (decidido em 17/12/2026) |
| Embutido | `command`: o componente base serve de identificador (decidido em 21/12/2026) | Dentro de outro componente: a lista do Combobox e do Multi-select |

**A paleta abre com Ctrl + K (Cmd + K no Mac)** e é a mesma busca do cabeçalho global, não uma paleta separada (decidido em 17/12/2026). O atalho vale numa paleta só por tela: a do cabeçalho global.

## Tamanhos

**Uma densidade só: a do diálogo** (decidido em 17/12/2026).

| Densidade | Busca | Item | Ícone |
|---|---|---|---|
| Em diálogo | 48px | 52px | 20px |

A densidade única vale para a paleta. A lista do Combobox e do Multi-select segue a ficha deles, com a densidade embutida de hoje (busca de 40px, item de 36px, ícone de 16px) (decidido em 17/12/2026). Na tabela de medidas abaixo, a coluna "Embutido" mostra o código de hoje.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | **Conjunto**, embutido ou em diálogo | Sim |
| 2 | **Busca**, com a lupa à esquerda | Sim |
| 3 | **Lista**, que rola por dentro | Sim |
| 4 | **Sem resultado** | Sim |
| 5 | **Grupo**, com título | Não. Quando a lista mistura tipos (telas, chamados, ações) |
| 6 | **Item**, com ícone opcional à esquerda | Sim |
| 7 | **Atalho**, à direita do item | Não |
| 8 | **Separador** | Não. Entre grupos sem título |

### Medidas

| Parte | Embutido | Em diálogo | Origem |
|---|---|---|---|
| Conjunto, raio | 8px | o do Dialog | `rounded-md` (`--radius`) |
| Conjunto, espaço interno | | 0 no Dialog | `p-0` |
| Conjunto, largura máxima | a de onde está | 512px a partir de 640px | Dialog |
| Busca, altura | 40px | 48px | `h-10`, `h-12` |
| Busca, espaço lateral | 16px | 16px | `px-4` |
| Busca, borda embaixo | 1px | 1px | `border-b` |
| Lupa | 16px, a 50% de opacidade | 20px | `size-4 opacity-50`, `size-5` |
| Espaço entre a lupa e o texto | 8px | 8px | `gap-2` |
| Lista, altura máxima | 300px, rola por dentro | 300px | `max-h-[300px]` |
| Grupo, espaço interno | 4px | 8px nas laterais | `p-1`, `px-2` |
| Título do grupo, espaço interno | 8px nos dois eixos | 8px nas laterais | `px-2 py-2` |
| Item, espaço interno | 8px nos dois eixos | 8px nas laterais, 16px em cima e embaixo | `px-2 py-2`, `py-4` |
| Item, altura | 36px; mínimo de 44px abaixo de 768px | 52px | `max-md:min-h-11` |
| Item, raio | 4px | 4px | `rounded-sm` (`--radius` - 4px) |
| Ícone do item | 16px | 20px | `size-4`, `size-5` |
| Espaço entre ícone e texto | 8px | 8px | `gap-2` |
| Separador | 1px | 1px | `h-px` |
| Sem resultado, espaço vertical | 24px em cima e embaixo | 24px | `py-6` |
| Botão de fechar | | visível por padrão, no meio da faixa de 48px da busca, a 8px da borda; a busca termina 8px antes dele | `top-2`, `end-2`, `pe-12` na busca |

### Cores por estado

| Parte e estado | Texto | Fundo |
|---|---|---|
| Conjunto | `--popover-foreground` | `--popover` |
| Busca, placeholder | `--muted-foreground` | transparente |
| Busca, desabilitada | `--disabled-text` | transparente |
| Busca, com foco | contorno de 2px em `--ring`, por dentro da faixa da busca (corrigido em 21/12/2026) | transparente |
| Borda embaixo da busca e separador | | `--border` |
| Título do grupo | `--muted-foreground` | |
| Item | `--foreground`; ícone em `--muted-foreground` | transparente |
| Item em destaque | `--accent-foreground` | `--accent`; pelo teclado, também o contorno de 2px em `--ring`, por dentro do item (corrigido em 20/12/2026) |
| Item desabilitado | `--disabled-text`, sem opacidade | transparente |
| Atalho | `--muted-foreground` | |

### Tipografia

| Parte | Estilo | No código |
|---|---|---|
| Busca e item | `text-body` (14/20px, peso 400) | `text-sm` |
| Título do grupo | `text-caption` (12/16px, peso 500) | `text-xs font-medium` |
| Atalho | `text-body-sm` (12/16px, peso 400), com letras espaçadas | `text-xs tracking-widest` |
| Sem resultado | `text-body`, centralizado | `text-sm text-center` |

## Conteúdo

- **Placeholder diz o que se procura:** "Buscar telas, chamados e comandos". Nunca só "Buscar...".
- **Item de ação começa com verbo:** "Criar chamado", "Atribuir a mim", "Exportar CSV".
- **Item de navegação é o nome do destino:** "Fila Suporte N1", "Chamado 4821: VPN não conecta".
- **Grupos com título curto** quando a lista mistura tipos: "Telas", "Chamados", "Ações". Primeira letra maiúscula, o resto minúsculo.
- **Ícone** de 16px à esquerda, em cinza. Ou todos os itens do grupo têm ícone, ou nenhum.
- **Atalho** só se funciona de verdade na tela. Escreva como a pessoa digita ("Ctrl+N"; no Mac, "⌘N").
- **Sem resultado:** "Nada encontrado.", o mesmo texto do Combobox e do Multi-select.
- **Texto longo no item corta com reticências** numa linha só, e o texto inteiro aparece no tooltip ao passar o ponteiro (decidido em 17/12/2026). O leitor de tela lê o texto inteiro.
- **Antes de a pessoa digitar**, a lista mostra os **recentes, até 5** (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Nada na tela (em diálogo) | Padrão |
| Aberto | Busca com o cursor, lista embaixo | Depois do atalho ou do clique que abre |
| Item em destaque | Fundo `accent`; pelo teclado, também o contorno de 2px em `--ring`, por dentro do item, porque o fundo sozinho não chega a 3:1 (corrigido em 20/12/2026) | O primeiro item da lista, setas do teclado ou ponteiro em cima |
| Item desabilitado | Texto em `--disabled-text`, sem opacidade (decisão 18) | O comando existe, mas não vale agora, e o motivo é óbvio |
| Item bloqueado | Texto e ícone em `--disabled-text`, também em destaque (com o fundo `accent` e o contorno do destaque); um Tooltip mostra o motivo; não executa (decidido em 21/12/2026) | O comando existe, não vale agora, e o motivo não é óbvio |
| Sem resultado | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Carregando | Skeleton com a forma dos itens, três linhas (Guia 8); o leitor de tela ouve "Carregando resultados" | Resultados vindos do servidor |

**Desabilitado ou sumir?** Como no Dropdown Menu: se o comando nunca vale nesta tela, ele não aparece. Se vale às vezes, aparece desabilitado; quando o motivo não é óbvio, aparece **bloqueado**, com o motivo num Tooltip, como o Button bloqueado (decidido em 21/12/2026). O motivo é curto, no máximo 2 linhas: "Disponível só para administradores".

## Comportamento

- **Digitar filtra** a lista na hora. Grupos sem item encontrado somem.
- **A busca é por trecho contínuo**, como no Combobox: o termo precisa aparecer inteiro e seguido no texto, sem diferença de maiúsculas nem de acento (decidido em 17/12/2026). A busca difusa do `cmdk` saiu: no Combobox, a medição com 9 status de fluxo mostrou o problema ("teste" trazia também "Aguardando Documentação Complementar do Solicitante").
- **Teclado:** o foco começa na busca. Setas para cima e para baixo passam pelos itens, pulando os desabilitados; Enter executa o item em destaque. **O item bloqueado não é pulado** (decidido em 21/12/2026): destacado pelas setas, mostra o Tooltip com o motivo na hora; com o ponteiro em cima, depois do atraso do Tooltip (500ms). Enter e clique nele não fazem nada e a paleta continua aberta. Esc fecha a paleta e o foco volta para onde estava.
- **Ao executar, a paleta fecha.** O retorno vem fora dela: carregamento no lugar certo e toast no fim (Guia 8).
- **Comando que pede confirmação** (excluir, encerrar) abre o **Alert Dialog**, que substitui a paleta. Um overlay por vez (Guia 3).
- **O ponteiro também destaca** o item; o clique executa.

## Responsivo

- No celular, a paleta em diálogo ocupa a largura da tela menos 16px de cada lado (o mesmo do Dialog).
- No celular, o teclado da tela cobre parte da lista: a lista rola por dentro e a busca fica fixa no topo.
- Abaixo de 768px, cada item tem no mínimo 44px de altura, a área de toque da decisão 18. Vale também para as listas do Combobox e do Multi-select, que usam o Command.
- **O atalho no item some no celular** (abaixo de 768px), onde em geral não há teclado físico (decidido em 17/12/2026).

## Acessibilidade

- **A paleta em diálogo tem nome:** título e descrição só para o leitor de tela (padrão "Paleta de comandos"). Troque pelo nome do que ela busca no produto.
- **A busca precisa de nome acessível.** O placeholder não nomeia o campo. O campo de busca tem nome próprio (padrão "Buscar na lista"), como o do Combobox: use o mesmo verbo do placeholder ("Buscar chamado").
- O leitor de tela anuncia o item em destaque enquanto a pessoa anda com as setas.
- Item desabilitado não depende só da cor. **Item bloqueado:** anunciado como indisponível (`aria-disabled="true"`), com o motivo como descrição (`aria-describedby`), lida quando as setas chegam nele, sem depender do Tooltip aberto (decidido em 21/12/2026).
- "Nada encontrado." é anunciado, para quem não vê a lista ficar vazia: uma vez por busca vazia, e não a cada letra a mais (corrigido em 21/12/2026: antes não era lido). O texto fica logo depois da lista, fora dela, para a lista ter só opções e grupos (corrigido em 21/12/2026).
- **A lista tem nome** em pt-BR (padrão "Opções"; troque pelo que ela mostra, como "Comandos"). Antes o leitor de tela ouvia "Suggestions" (corrigido em 21/12/2026).
- Foco sempre visível na busca: o contorno de 2px em `--ring` por dentro da faixa (corrigido em 21/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Criar chamado" e "Fila Suporte N1" na paleta | Paleta com "Selecione a prioridade" como campo |
| Combobox para escolher o grupo solucionador | Command montado à mão dentro de um formulário |
| Grupos "Telas", "Chamados" e "Ações" | 40 itens soltos, sem grupo |
| "Encerrar chamado" abrindo o Alert Dialog | Comando de perigo que executa direto |
| Atalho no item só quando funciona | "Ctrl+E" escrito num comando sem atalho |
| Placeholder "Buscar telas, chamados e comandos" | Placeholder "Buscar..." como único nome da busca |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/command.tsx`, sobre o `cmdk`.

| Parte | Componente | Props |
|---|---|---|
| Conjunto embutido | `Command` | `filter` (regra de busca; padrão: trecho contínuo, `filtroPorTrecho`, que olha o `value` e as `keywords` do item), `shouldFilter`, `label` (vence o `searchLabel`) |
| Conjunto em diálogo | `CommandDialog` | `title` (padrão "Paleta de comandos"), `description`, `showCloseButton` (padrão `true`), `open`, `onOpenChange`, `openShortcut` (abre com Ctrl + K ou Cmd + K; ligue só na busca do cabeçalho global), `handle` |
| Busca | `CommandInput` | `placeholder`, `searchLabel` (nome acessível; padrão "Buscar na lista") |
| Lista | `CommandList` | `label` (nome da lista; padrão "Opções", no lugar do "Suggestions" do `cmdk`) |
| Sem resultado | `CommandEmpty` | o texto (filho). É um `div` próprio com `role="status"`, montado com a lista e preenchido só quando ela esvazia, porque o `Command.Empty` do `cmdk` força `role="presentation"` (corrigido em 21/12/2026). Dentro da `CommandList`, vai por portal para um irmão logo depois do `listbox` (corrigido em 21/12/2026) |
| Grupo | `CommandGroup` | `heading` (título) |
| Item | `CommandItem` | `value`, `keywords`, `onSelect`, `disabled`, `blockedReason` (texto do motivo do item bloqueado, decidido em 21/12/2026), `checked` (a opção escolhida, que vai para o `aria-selected`; o destaque fica no `aria-activedescendant`, corrigido em 21/12/2026). O texto solto (string ou número) entra numa linha só, cortado com reticências, com o texto inteiro num `Tooltip` quando corta |
| Carregando | `CommandLoading` | `label` (anúncio, padrão "Carregando resultados"), `rows` (padrão 3), `progress`. Monte só enquanto carrega |
| Recentes | `CommandRecentGroup` e `useCommandRecents` | o grupo (`heading`, padrão "Recentes") só aparece com a busca vazia. O `useCommandRecents(storageKey)` devolve `recents` (até 5, do mais novo ao mais velho, guardados no navegador) e `addRecent(value)`, para chamar no `onSelect`. Dê aos itens recentes um `value` próprio ("recente:4821") |
| Atalho | `CommandShortcut` | some abaixo de 768px |
| Separador | `CommandSeparator` | |

```tsx
<CommandDialog open={aberto} onOpenChange={setAberto}>
  <CommandInput placeholder="Buscar telas, chamados e comandos" />
  <CommandList>
    <CommandEmpty>Nada encontrado.</CommandEmpty>
    <CommandGroup heading="Ações">
      <CommandItem onSelect={criarChamado}>
        <PlusIcon /> Criar chamado
        <CommandShortcut>Ctrl+N</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</CommandDialog>
```

O que o React já faz sozinho:
- O `cmdk` filtra enquanto a pessoa digita, esconde grupos vazios, anda com as setas pulando os desabilitados e marca o item em destaque (`data-selected`).
- O item com `blockedReason` não roda o `onSelect`, é montado com `asChild` para levar `aria-disabled="true"`, `data-blocked` e o `aria-describedby` do motivo, e abre um `Tooltip` controlado quando fica destacado pelo teclado (na hora) ou com o ponteiro em cima (500ms). Como o `cmdk` pula todo item com `aria-disabled="true"`, o `Command` tira o atributo dos itens bloqueados durante a tecla e o devolve logo depois, para as setas, o Home e o End pararem neles. O texto cortado do item bloqueado não abre o seu `Tooltip`, para não abrir dois.
- O `CommandDialog` põe título e descrição dentro do Dialog, escondidos da tela, que é de onde vem o nome acessível do diálogo.
- A densidade em diálogo vem de seletores internos do `CommandDialog` sobre a busca, os itens e os ícones.

## O que muda no código

Nada pendente.
