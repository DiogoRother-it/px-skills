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
| Em diálogo | não definido (na implementação, um componente próprio) | Paleta de comandos que abre por cima da tela, com o fundo escurecido. É também a busca do cabeçalho global, que abre com Ctrl/Cmd + K (decidido em 17/12/2026) |
| Embutido | não definido (na implementação, o componente base) | Dentro de outro componente: a lista do Combobox e do Multi-select |

**A paleta abre com Ctrl + K (Cmd + K no Mac)** e é a mesma busca do cabeçalho global, não uma paleta separada (decidido em 17/12/2026). O código não tem atalho (ver "O que muda no código").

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
| Botão de fechar | | visível por padrão, no canto | Dialog |

### Cores por estado

| Parte e estado | Texto | Fundo |
|---|---|---|
| Conjunto | `--popover-foreground` | `--popover` |
| Busca, placeholder | `--muted-foreground` | transparente |
| Busca, desabilitada | `--disabled-text` | transparente |
| Borda embaixo da busca e separador | | `--border` |
| Título do grupo | `--muted-foreground` | |
| Item | `--foreground`; ícone em `--muted-foreground` | transparente |
| Item em destaque | `--accent-foreground` | `--accent` |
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
- **Texto longo no item corta com reticências** numa linha só, e o texto inteiro aparece no tooltip (decidido em 17/12/2026). Hoje o código quebra linha.
- **Antes de a pessoa digitar**, a lista mostra os **recentes, até 5** (decidido em 17/12/2026).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Nada na tela (em diálogo) | Padrão |
| Aberto | Busca com o cursor, lista embaixo | Depois do atalho ou do clique que abre |
| Item em destaque | Fundo `accent` | O primeiro item da lista, setas do teclado ou ponteiro em cima |
| Item desabilitado | Texto em `--disabled-text`, sem opacidade (decisão 18) | O comando existe, mas não vale agora |
| Sem resultado | "Nada encontrado." no lugar da lista | A busca não achou nada |
| Carregando | Skeleton com a forma dos itens (Guia 8). Hoje não há a parte no código | Resultados vindos do servidor |

**Desabilitado ou sumir?** Como no Dropdown Menu: se o comando nunca vale nesta tela, ele não aparece. Se vale às vezes, aparece desabilitado.

## Comportamento

- **Digitar filtra** a lista na hora. Grupos sem item encontrado somem.
- **A busca é por trecho contínuo**, como no Combobox: o termo precisa aparecer inteiro e seguido no texto (decidido em 17/12/2026). Hoje o código busca de forma difusa (as letras do termo casam espalhadas pelo texto); no Combobox, a medição com 9 status de fluxo mostrou o problema: "teste" trouxe também "Aguardando Documentação Complementar do Solicitante".
- **Teclado:** o foco começa na busca. Setas para cima e para baixo passam pelos itens, pulando os desabilitados; Enter executa o item em destaque. Esc fecha a paleta e o foco volta para onde estava.
- **Ao executar, a paleta fecha.** O retorno vem fora dela: carregamento no lugar certo e toast no fim (Guia 8).
- **Comando que pede confirmação** (excluir, encerrar) abre o **Alert Dialog**, que substitui a paleta. Um overlay por vez (Guia 3).
- **O ponteiro também destaca** o item; o clique executa.

## Responsivo

- No celular, a paleta em diálogo ocupa a largura da tela menos 16px de cada lado (o mesmo do Dialog).
- No celular, o teclado da tela cobre parte da lista: a lista rola por dentro e a busca fica fixa no topo.
- Abaixo de 768px, cada item tem no mínimo 44px de altura, a área de toque da decisão 18. Vale também para as listas do Combobox e do Multi-select, que usam o Command.
- **O atalho no item some no celular**, onde em geral não há teclado físico (decidido em 17/12/2026). Hoje o código mostra sempre.

## Acessibilidade

- **A paleta em diálogo tem nome:** título e descrição só para o leitor de tela (padrão "Paleta de comandos"). Troque pelo nome do que ela busca no produto.
- **A busca precisa de nome acessível.** O placeholder não nomeia o campo. Hoje a implementação não tem como dar esse nome; o Combobox ganhou um nome para a busca pelo mesmo motivo.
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

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/command.tsx`, sobre o `cmdk`.

| Parte | Componente | Props |
|---|---|---|
| Conjunto embutido | `Command` | `filter` (regra de busca), `shouldFilter` |
| Conjunto em diálogo | `CommandDialog` | `title` (padrão "Paleta de comandos"), `description`, `showCloseButton` (padrão `true`), `open`, `onOpenChange` |
| Busca | `CommandInput` | `placeholder` |
| Lista | `CommandList` | |
| Sem resultado | `CommandEmpty` | |
| Grupo | `CommandGroup` | `heading` (título) |
| Item | `CommandItem` | `value`, `onSelect`, `disabled` |
| Atalho | `CommandShortcut` | |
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
- O `CommandDialog` põe título e descrição dentro do Dialog, escondidos da tela, que é de onde vem o nome acessível do diálogo.
- A densidade em diálogo vem de seletores internos do `CommandDialog` sobre a busca, os itens e os ícones.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem entrada na documentação:** o Command está na lista dos sem regra. A documentação antiga só o cita como peça de montar Select com busca, Combobox e Multi-select ("Popover + Command"). No código, esses já são componentes prontos. Esta ficha passa a ser a regra.
- **Busca sem nome acessível:** dar ao `CommandInput` a mesma prop `searchLabel` do Combobox.
- **Busca difusa:** o padrão do `cmdk`. Pela decisão de 17/12, a busca é por trecho contínuo, como no Combobox: trocar a regra de busca do Command.
- **Duas densidades sem nome:** o `CommandDialog` aumenta a busca para 48px, os itens para 52px e os ícones para 20px por seletores internos. Pela decisão de 17/12, a paleta usa só a densidade do diálogo; a lista do Combobox e do Multi-select continua com a embutida.
- **Sem atalho de abertura** nem carregamento (a parte de carregamento do `cmdk` não é exportada). Pela decisão de 17/12, a paleta abre com Ctrl + K (Cmd + K no Mac) e é a mesma busca do cabeçalho global: ligar o atalho na busca do cabeçalho.
- **Atalho no celular:** o `CommandShortcut` aparece sempre. Pela decisão de 17/12, some abaixo de 768px: esconder o atalho no celular.
- **Botão de fechar na paleta:** fica no canto, por cima da área da busca de 48px. Conferir se encosta na busca.
- As medidas foram lidas do código. A tabela gerada pelo script de medidas da `px-handoff` sobre a vitrine do @cit ainda está **a gerar**.
- **Exemplo da vitrine:** itens "Abrir datas" e "Abrir tour", busca "Buscar...". Trocar por um exemplo do ITSM, com grupos e placeholder que diz o que se procura.
- **Texto longo no item:** hoje quebra linha. Pela decisão de 17/12, corta com reticências numa linha e mostra o texto inteiro no tooltip.
- **Recentes sem busca:** o código não guarda nem mostra recentes. Pela decisão de 17/12, antes de digitar a lista mostra os recentes, até 5.
