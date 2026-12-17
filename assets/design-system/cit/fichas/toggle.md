# Toggle

**Para que serve:** ligar ou desligar um formato ou um filtro numa barra de ferramentas, com um botão que fica pressionado enquanto está ligado.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ligar um formato no editor: negrito, itálico, lista | A opção vale ao salvar o formulário → **Checkbox** (Guia 2) |
| Ligar um filtro rápido na barra acima da tabela ("Só os meus" na lista de chamados) | É uma configuração com efeito imediato, fora de barra de ferramentas ("Receber notificações por e-mail") → **Switch** (Guia 2) |
| O botão continua visível e mostra se está ligado ou não | Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) → **Toggle Group** (Guia 2) |
| | Filtrar a lista entre opções que se excluem (Todos, Abertos, Fechados) → **Toggle Group** (Guia 2) |
| | Trocar de conteúdo na mesma página (Dados, Histórico, Anexos) → **Tabs** (Guia 2) |
| | Executar uma ação que não fica ligada (Exportar, Atualizar) → **Button** (Guia 5) |

**Parecidos:** Guia 2 (ligar e escolher). O Button também tem um estado pressionado (ativo). **Na barra de ferramentas, o pressionado é sempre o Toggle**, e o Button `active` tem o mesmo visual do Toggle pressionado (decidido em 17/12/2026).

## Qual usar (Guia 2)

| Situação | Use |
|---|---|
| Marcar uma opção que vale ao salvar o formulário | Checkbox |
| Ligar ou desligar algo com efeito imediato, sem salvar | Switch |
| Ligar ou desligar um formato ou filtro numa barra de ferramentas (negrito, "só os meus") | **Toggle** |
| Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) | Toggle Group |
| Trocar de conteúdo na mesma página (Dados, Histórico, Anexos) | Tabs |
| Escolher o valor de um campo de formulário | Radio |

**O Toggle mora na barra de ferramentas.** Fora dela, uma opção binária é Checkbox (com Salvar) ou Switch (sem Salvar).

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Sem borda | `default` | Dentro de uma barra que já tem borda ou fundo (a barra do editor) |
| Com borda | `outline` | Solto na tela, acima da tabela, onde precisa parecer um controle |

## Tamanhos

| Tamanho | Altura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas e filtros, como o Button `sm` |
| Médio | 40 | `default` (padrão) | Toggle solto na tela, o caso comum |

A escala segue a do Button (decisão 3), sem o denso de 24px e **sem o grande de 48px** (`lg`): o Button `lg` é só para ação principal isolada, e o Toggle nunca é ação principal (decidido em 17/12/2026).

## Especificação

**Anatomia**

| Parte | Obrigatória |
|---|---|
| 1. Botão: um botão nativo, com `aria-pressed` | Sim |
| 2. Ícone, 16px | Não. Sem rótulo, o ícone é obrigatório |
| 3. Rótulo | Não. Sem rótulo, nome acessível e tooltip (ver "Acessibilidade") |

Vários Toggles da mesma barra podem ficar juntos num **Toggle Group de seleção múltipla**, que dá a navegação por setas. É o que a barra do Rich Text Editor faz. Cada item continua sendo um Toggle: liga e desliga sozinho.

**Medidas por tamanho**

| Identificador | Altura | Largura mínima | Padding lateral | Gap ícone e rótulo | Raio | Ícone | Fonte |
|---|---|---|---|---|---|---|---|
| `sm` | 32px (`h-8`) | 32px (`min-w-8`) | 8px (`px-2`) | 8px (`gap-2`) | 8px (`rounded-md` = `--radius`) | 16px (`size-4`) | 14px peso 500 (`text-sm font-medium`) |
| `default` | 40px (`h-10`) | 40px (`min-w-10`) | 8px (`px-2`) | 8px | 8px | 16px | 14px peso 500 |

O `outline` tem borda de 1px. Área de toque abaixo de 768px: no mínimo 44 × 44px, por dentro (utilitário `touch-target` do tema).

**Cores por variante e estado** (fundo / texto / borda)

| Identificador | Solto | Hover | Pressionado | Desabilitado | Pressionado e desabilitado |
|---|---|---|---|---|---|
| `default` | transparente / herdado / sem borda | `--muted` / `--muted-foreground` | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` | `--disabled-bg` / `--disabled-text` |
| `outline` | transparente / herdado / `--input`; sombra `--shadow-flat` | `--accent` / `--accent-foreground` | `--accent` / `--accent-foreground` / borda de 1px `--primary` | transparente / `--disabled-text` / `--disabled-border`, sem sombra | `--disabled-bg` / `--disabled-text` / `--disabled-border` |

**Pressionado com contraste de 3:1 ou mais:** borda de 1px na cor `--primary` e texto `--accent-foreground`, nas duas variantes (decidido em 17/12/2026). Foco, nas duas variantes: contorno sólido de 2px em `--ring`, afastado 2px. Erro (`aria-invalid`): borda `--destructive`. Sem opacidade no desabilitado (decisão 18).

Valores no tema centralit: `--input` #71717a; `--accent` #f4f9ec no claro e #212f1e no escuro.

**Tipografia:** `text-label` (14/20px, peso 500). Uma linha só, sem quebra.

## Conteúdo

- **O rótulo diz o que fica ligado**, e não muda com o estado: "Só os meus", nunca "Mostrar só os meus" que vira "Mostrar todos". Mesma regra do Switch.
- **Afirmativo.** Pressionado quer dizer sim.
- **Curto:** uma ou duas palavras. O botão não quebra linha.
- **Só com ícone** quando o ícone é conhecido de quem usa (negrito, itálico, lista). Filtro leva rótulo.
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Solto | Fundo transparente (`default`) ou com borda `--input` (`outline`) | Desligado |
| Hover | Fundo `--muted` (`default`) ou `--accent` (`outline`) | Ponteiro em cima |
| Pressionado | Fundo `--accent`, texto `--accent-foreground` e borda de 1px na cor `--primary` (3:1 ou mais) | Ligado |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Desabilitado | Texto em `--disabled-text`; pressionado e desabilitado, fundo `--disabled-bg`; no `outline`, borda `--disabled-border`. Sem opacidade (decisão 18), sem clique | O formato ou filtro não se aplica agora (editor desabilitado, nada selecionado) |

**Desabilitado sem explicação** só quando o motivo é óbvio. Se a pessoa vai se perguntar por que não pode clicar, o tooltip diz o motivo, como no Button bloqueado.

## Comportamento

- **Teclado:** Tab chega ao Toggle; Espaço ou Enter liga e desliga. Dentro de um Toggle Group, as setas andam entre os itens.
- **O efeito é imediato.** O formato vale no texto selecionado; o filtro vale na lista na hora (decisão 14: filtros rápidos aplicam na hora).
- **Filtro que vai ao servidor:** a lista mostra o carregamento dela (Skeleton, Guia 8). O Toggle não ganha anel de carregamento e **não fica bloqueado** até a lista voltar (decidido em 17/12/2026).
- **Sem confirmação.** Se ligar precisa de "Tem certeza?", não é Toggle.

## Responsivo

- No celular, a área de toque é de no mínimo 44 × 44px (decisão 18): abaixo de 768px, a área se estende por dentro, sem mudar o desenho. A barra do Rich Text Editor, além disso, aumenta os botões para 44px abaixo de 640px.
- **Barra com mais Toggles do que cabe na largura:** os menos usados vão para um menu "Mais" no fim da barra (decidido em 17/12/2026).

## Acessibilidade

- **O estado é anunciado:** o Toggle usa `aria-pressed`. O leitor de tela diz "Negrito, botão de alternância, pressionado".
- **Só com ícone: nome acessível obrigatório** (`aria-label`) e **tooltip com o mesmo nome**, como o Button só com ícone (decisão 2). Hoje o código não obriga (ver "O que muda no código").
- **Estado não só pela cor.** O pressionado tem a borda de 1px em `--primary`, com contraste de 3:1 ou mais. Hoje o código marca só pelo fundo `--accent`, quase igual ao branco (ver "O que muda no código").
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Toggle "Só os meus" na barra acima da lista de chamados | Switch "Só os meus" numa barra de ferramentas |
| Negrito e itálico como Toggle, com tooltip | Ícone de negrito sem tooltip e sem nome acessível |
| Rótulo fixo "Só os meus", pressionado ou não | Rótulo que troca para "Mostrar todos" |
| Checkbox para a opção do formulário de categoria com Salvar | Toggle dentro de formulário com Salvar |
| Toggle Group para lista ou grade | Dois Toggles soltos, "Lista" e "Grade", que podem ficar os dois ligados |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/toggle.tsx`. O componente `Toggle` é um botão nativo com `aria-pressed`; ícone e rótulo entram como filhos. Variante e tamanho pelas props `variant` e `size`, com os identificadores acima (classes no `toggleVariants`). Estado controlado pelas props do Base UI, `pressed` e `onPressedChange`. A área de toque vem do utilitário `touch-target` e o não quebrar linha, do `whitespace-nowrap`. Para a barra, vários `Toggle` dentro de um `ToggleGroup` com `multiple`.

## O que muda no código

- **Pressionado com pouco contraste:** o fundo `--accent` claro (#f4f9ec) fica em cerca de 1,1:1 com o branco. Ligado e desligado quase não se distinguem, ainda mais no `default`, que não tem borda. Pela decisão de 17/12, o pressionado ganha borda de 1px na cor `--primary` e texto `--accent-foreground` (3:1 ou mais): pôr no `toggleVariants`, nas duas variantes.
- **Hover igual ao pressionado no `outline`:** o hover do `outline` usa o mesmo `--accent` do pressionado. Passar o ponteiro num Toggle desligado faz ele parecer ligado.
- **Hover que clareia o texto no `default`:** o hover troca o texto para `--muted-foreground`, mais claro que o normal.
- **Dois pressionados no DS:** o Button `active` tem fundo `--accent` **com anel interno**; o Toggle, só o fundo. Pela decisão de 17/12, a barra de ferramentas usa o Toggle, e o Button `active` ganha o mesmo visual do Toggle pressionado (borda de 1px em `--primary`, no lugar do anel interno). Trocar nos dois e na ficha do Button.
- **Tooltip no só com ícone:** o Toggle não tem a prop `tooltip` do Button; o tooltip depende de quem monta (o Rich Text Editor monta; a vitrine do @cit, no exemplo de negrito e itálico, não). Dar ao Toggle o mesmo `tooltip` do Button. *Decidido em 17/12/2026: o Toggle só com ícone ganha a mesma opção de tooltip do Button.*
- **Documentação de componentes:** o Toggle não tem entrada; o `.tsx` é a spec. A análise do @cit registrou que a documentação diz "sem tamanhos" e o código tem três.
- **Tamanho `lg` sai:** pela decisão de 17/12, ficam só o `sm` e o padrão. Tirar o `lg` do `toggleVariants`.
- **Barra que não cabe:** nada no código leva os Toggles menos usados para um menu. Pela decisão de 17/12, eles vão para um menu "Mais"; quem monta a barra faz, até o componente oferecer.
- **Estilo `aria-invalid`:** o Toggle tem borda de erro, mas não é campo de formulário e não tem erro de validação. Avaliar tirar.
