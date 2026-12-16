# Toggle Group

**Para que serve:** alternar como o mesmo conteúdo aparece, ou filtrar uma lista entre opções que se excluem, com botões lado a lado em que um fica pressionado.
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/toggle-group.tsx` (usa o `toggleVariants` do `toggle.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Alternar a exibição: lista ou grade dos chamados, dia ou semana na agenda de atendimentos | Trocar de conteúdo na mesma página (Dados, Histórico, Anexos do chamado) → **Tabs** (Guia 2) |
| Filtrar a lista entre opções que se excluem: Todos, Abertos, Fechados | Ligar um único formato ou filtro ("Só os meus") → **Toggle** (Guia 2) |
| Agrupar os Toggles de uma barra de ferramentas, como a do editor (`multiple`) | Escolher o valor de um campo de formulário → **Radio** (Guia 2) ou **Select** (Guia 1) |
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

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Grupo | `ToggleGroup` (`role="group"`) | Sim |
| Itens | `ToggleGroupItem`, cada um com `value` | Sim, dois ou mais |
| Nome do grupo | `aria-label` no `ToggleGroup`, ou rótulo visível ligado a ele | Sim (ver "Acessibilidade") |
| Ícone do item | Filho do item, 16px | Não. Sem rótulo, o ícone é obrigatório |

## Variantes

O que varia é o modo de escolha e a forma.

| Formato | Nome no código | Quando usar |
|---|---|---|
| Uma opção | padrão (`multiple` desligado) | **Alternar a exibição e filtrar entre opções que se excluem.** É o caso do Guia 2 |
| Várias opções | `multiple` | Só para juntar Toggles de uma barra de ferramentas (negrito, itálico, lista). Cada item liga e desliga sozinho |
| Segmentado | `variant="outline"` com `spacing` 0 (padrão): itens colados, borda única | **O padrão do DS** para alternar a exibição e filtrar |
| Sem borda | `variant="default"` | Dentro de uma barra que já tem borda ou fundo (a barra do editor) |
| Separado | `spacing` maior que 0: itens com espaço entre si | A decidir pela UX. Hoje aparece em exemplos da vitrine (horários de agendamento), que pelo Guia 1 seriam Radio |

**Filtros rápidos com várias escolhas ao mesmo tempo** (por exemplo, prioridade Alta e Crítica juntas, na barra acima da tabela): A decidir pela UX entre Toggle Group `multiple` e Multi-select. Os padrões de tela falam em "chips ou toggles" sem regra.

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `size="sm"` | Barras de ferramentas e filtros acima da tabela |
| Médio | 40 | padrão | Alternar a exibição no cabeçalho da página ou da seção |
| Grande | 48 | `size="lg"` | A decidir pela UX |

O tamanho vem do grupo e vale para todos os itens.

## Conteúdo

- **Opções paralelas:** todas do mesmo tipo e no mesmo formato ("Lista", "Grade"; "Dia", "Semana", "Mês").
- **Curtas:** uma ou duas palavras. O item não quebra linha.
- **Quantidade:** A decidir pela UX. A documentação antiga do Button Group, onde o segmentado morava, fala em 3 a 5; o Radio e as abas usam 7 como teto.
- **Filtro começa por "Todos"** quando há a opção de não filtrar.
- **Só com ícone** quando o ícone é conhecido (lista, grade). Cada item leva nome acessível e tooltip (ver "Acessibilidade").
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Item solto | Fundo transparente; no `outline`, borda `--input` | Opção não escolhida |
| Hover | Fundo `--muted` (`default`) ou `--accent` (`outline`) | Ponteiro em cima |
| Pressionado | Fundo `--accent` e texto `--accent-foreground` | Opção escolhida |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18), por cima dos vizinhos | Navegando pelo teclado |
| Desabilitado | Texto em `--disabled-text` no item ou no grupo inteiro (`disabled`); pressionado e desabilitado, fundo `--disabled-bg`. Sem opacidade (decisão 18) | A opção não se aplica agora |

## Comportamento

- **Teclado:** Tab entra no grupo uma vez só; as setas andam entre os itens, voltando ao primeiro depois do último (`loopFocus`); Espaço ou Enter pressiona. Tab de novo sai do grupo.
- **Uma opção:** pressionar um item solta o outro. **Sempre há um item pressionado**: a lista sempre aparece de algum jeito, e o filtro sempre tem um valor ("Todos"). Clicar no item já pressionado não solta (ver "O que muda no código").
- **Efeito imediato.** A exibição troca na hora; o filtro aplica na hora (decisão 14).
- **A escolha da exibição fica guardada** entre visitas: A decidir pela UX.
- **Filtro que vai ao servidor:** a lista mostra o carregamento dela (Skeleton, Guia 8), o grupo não.

## Responsivo

- No celular, área de toque de no mínimo 44 × 44px em cada item (decisão 18), pelo `touch-target` que vem do Toggle, sem mudar o desenho.
- Grupo que não cabe na largura: hoje os itens quebram para a linha de baixo (`flex-wrap`), o que desmancha o segmentado. A decidir pela UX: rolar de lado, encurtar para só ícone ou virar Select no celular.

## Acessibilidade

- **Nome do grupo obrigatório:** `aria-label` ("Exibição", "Situação") ou rótulo visível ligado ao grupo.
- **Cada item anuncia o estado** com `aria-pressed`: "Grade, botão de alternância, pressionado".
- **Item só com ícone:** nome acessível e tooltip com o mesmo nome, como o Button só com ícone (decisão 2). O Rich Text Editor faz assim; o código do grupo não obriga.
- **Estado não só pela cor.** Hoje o pressionado é só o fundo `--accent` (ver "O que muda no código").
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

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: itens nas alturas do Toggle (32, 40 e 48px), com padding lateral de 16px e sem largura mínima (o item só com ícone fica mais largo que alto); texto de 14px peso 500; ícone de 16px; 8px entre ícone e rótulo. Com `spacing` 0, itens colados: só o primeiro e o último têm cantos de 8px (`rounded-md`), e no `outline` a borda de 1px em `--input` não dobra entre os itens. Com `spacing` maior que 0, o espaço é de 4px por unidade e cada item tem os quatro cantos. Pressionado em `--accent` (#f4f9ec claro, #212f1e escuro). Desabilitado com o texto em `--disabled-text`, sem opacidade. Foco com o contorno de 2px na cor `--ring`, afastado 2px (`focus-ring`).

## O que muda no código

- **Sempre um pressionado:** no modo de uma opção, clicar no item pressionado solta e o valor fica vazio. Hoje quem monta precisa ignorar o vazio (a vitrine do @cit faz isso nos seletores de prancha, marca e idioma). Levar para o componente, ou documentar como obrigatório.
- **Sombra do grupo morta:** a classe `data-[spacing=default]:data-[variant=outline]:shadow-flat` nunca casa, porque `spacing` é número e o atributo sai "0". Os itens tiram a própria sombra quando colados. Resultado: o segmentado não tem sombra, e o Toggle solto `outline` tem.
- **Item só com ícone fora do quadrado:** o item troca o `px-2` e a largura mínima do Toggle por `px-4` e `min-w-0`. O Rich Text Editor desfaz isso à mão (`px-2`).
- **Pressionado com pouco contraste e hover igual ao pressionado no `outline`:** os mesmos pontos da ficha do Toggle, porque as classes vêm do `toggleVariants`.
- **Pressionado que some com o Tooltip:** o código repete o realce em `aria-pressed` e `aria-checked` porque o Tooltip, montado sobre o item, pode sobrescrever o `data-pressed`. Funciona, mas é contorno; vale um teste na vitrine.
- **Quebra de linha:** `flex-wrap` no grupo desmancha o segmentado em telas estreitas. Depende da decisão da UX acima.
- **Documentação antiga:** trata o segmentado como variação do Button Group ("Segmentado, seleção única", "ou segmentado via ToggleGroup"). Pelo Guia 4, Button Group é para ações; escolher a exibição ou o filtro é Toggle Group, pelo Guia 2. Tirar o segmentado do Button Group.
- **Exemplos da vitrine do @cit:** horários de agendamento com `multiple` e `spacing` (escolha de valor, que é Radio pelo Guia 1) e filtros de catálogo com `multiple`. Revisar depois da decisão sobre filtros com várias escolhas.
