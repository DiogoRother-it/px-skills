# Accordion

**Para que serve:** mostrar vários blocos do mesmo tipo, cada um com um cabeçalho, que a pessoa abre e fecha para ver o conteúdo sem sair da rolagem.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha (o trecho único que abre e fecha tem ficha própria: [Collapsible](collapsible.md))

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Vários blocos do mesmo tipo, cada um com cabeçalho: perguntas frequentes, seções do detalhe, grupos de filtro (Guia 7) | É um único trecho opcional com gatilho próprio ("Mostrar mais", "Ver detalhes técnicos") → **Collapsible** (Guia 7) |
| A pessoa precisa só de alguns blocos, e ver todos abertos deixaria a tela longa demais | É um bloco só → **Collapsible**, ou deixe aberto (Guia 7) |
| | O conteúdo é campo obrigatório ou informação que a maioria precisa → deixe à vista, sem esconder (Guia 7) |
| | A pessoa vê uma seção de cada vez e as seções são grandes → **Tabs** (Guia 2) |
| | São registros com os mesmos campos, para comparar → **Table**, com linha que expande quando existir |
| | São etapas em ordem → **Stepper** |

**Accordion ou Collapsible?** Vários blocos irmãos, cada um com o seu cabeçalho, é Accordion. Um trecho só, aberto por um botão ou link de texto no meio do conteúdo, é Collapsible. A documentação do @cit avisa que essa troca já produziu defeito.

**Parecidos:** Guia 7 (abrir e fechar conteúdo), Guia 2 (Tabs).

## Um ou vários abertos

| Modo | Identificador | Como funciona |
|---|---|---|
| Um por vez | padrão (sem `multiple`) | Abrir um bloco fecha o que estava aberto |
| Vários | `multiple` | Cada bloco abre e fecha sozinho |

**Um por vez ou vários abertos: escolha de quem desenha a tela** (decisão da UX, 2026-11-26). O DS aceita os dois, e as skills PX perguntam ao designer qual usar ao montar um Accordion. Para ajudar a escolher:
- **Vários abertos** quando a pessoa trabalha em mais de um bloco ou compara blocos (seções do detalhe, grupos de filtro).
- **Um por vez** quando cada bloco se lê sozinho ou o espaço é contido (perguntas frequentes, Sheet, Popover).

**Começa fechado ou aberto:**
- Todos fechados, por padrão.
- Seções do detalhe: a primeira começa aberta.
- Quem chega por um endereço que aponta para um bloco encontra esse bloco aberto.
- Com vários abertos e 5 ou mais blocos, um Button `link` "Abrir todos" / "Fechar todos" acima do primeiro.

## Variantes

Uma só. Cada bloco é um card: borda, cantos arredondados, fundo `card` e 8px entre os blocos, com a mesma cara da linha da Table `spaced`. **Os cantos são de 8px de propósito**, como a linha da Table, e não os 12px do Card.

## Tamanhos

Um só. O Accordion não tem tamanho no código e ocupa a largura toda de onde está.

## Especificação

### Anatomia

1. **Conjunto:** a pilha de blocos.
2. **Bloco:** o card com borda.
3. **Cabeçalho:** um título (h3 por padrão) com o botão que abre e fecha.
4. **Rótulo do cabeçalho**, com o resumo opcional (Badge) antes da seta.
5. **Seta** (chevron), à direita.
6. **Conteúdo:** o painel que abre embaixo do cabeçalho.

### Medidas

| Parte | Medida | Origem |
|---|---|---|
| Conjunto, largura | toda a de onde está | `w-full` |
| Espaço entre os blocos | 8px | `gap-2` |
| Bloco, borda | 1px | `border` |
| Bloco, raio | 8px | `rounded-md` (`--radius`) |
| Cabeçalho, espaço interno | 16px nos dois eixos | `px-4 py-4` |
| Cabeçalho, altura com uma linha | 52px (16 + 20 + 16) | `py-4` e a linha de 20px do texto |
| Espaço entre o rótulo e a seta | 16px | `gap-4` |
| Seta | 16px | `size-4` |
| Conteúdo, espaço interno | 16px nas laterais, 8px em cima, 16px embaixo | `px-4 pt-2 pb-4` |
| Conteúdo com linhas da tabela, espaço interno | 16px nas laterais, nada em cima, 16px embaixo; o cabeçalho das colunas já traz 16px em cima | `px-4 pt-0 pb-4` |
| Animação do painel e da seta | 200ms, curva padrão; nenhuma com movimento reduzido | `--duration-base`, `--ease-standard` |

### Cores por estado

| Estado | Texto do cabeçalho | Fundo do cabeçalho | Seta | Outros |
|---|---|---|---|---|
| Fechado ou aberto | `--foreground` | transparente (fundo do bloco em `--card`) | `--muted-foreground` | borda do bloco em `--border` |
| Hover | `--foreground` | `--muted` a 50% | `--muted-foreground` | |
| Foco | | | | contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |
| Desabilitado | `--disabled-text`, sem opacidade | transparente | `--muted-foreground` | |

### Tipografia

- Cabeçalho em `text-label` (14/20px, peso 500); no código, `text-sm font-medium`, com os mesmos valores.
- Conteúdo em `text-body` (14/20px, peso 400); no código, `text-sm`.

## Conteúdo

- **Cabeçalho: substantivo curto** ("Dados do contrato", "Anexos") ou, em perguntas frequentes, a pergunta inteira ("Como redefinir minha senha?"). Primeira letra maiúscula, o resto minúsculo.
- **O cabeçalho diz o que tem dentro**, para a pessoa decidir se abre. Nunca "Mais informações" ou "Detalhes".
- **Texto longo no cabeçalho quebra linha**; a seta continua alinhada à direita.
- **Seta (chevron) de 16px à direita**, sempre. Ela gira quando o bloco abre. Não troque por mais e menos.
- **Resumo no cabeçalho:** um Badge de contagem ou de status antes da seta ("Filtros de status 2"), para a pessoa saber o que há sem abrir.
- **Nada clicável no cabeçalho além dele mesmo.** Botão, link ou checkbox vão dentro do conteúdo. Um controle dentro do cabeçalho vira dois alvos no mesmo lugar e confunde o teclado e o leitor de tela.
- **Conteúdo:** texto, lista de detalhe, campos opcionais, filtros, linhas da tabela (abaixo). Sem Accordion dentro de Accordion.

## Accordion com linhas da tabela

Registros agrupados (chamados por fila, contratos por cliente): cada bloco é um grupo, e abrir o bloco mostra as linhas daquele grupo, como a tabela da página (decidido em 20/12/2026).

- **As linhas são as da Table, na variante espaçada** (o padrão): cada linha é um card com borda de 1px e cantos de 8px, 8px entre as linhas e 8px em cima e embaixo nas células. Colunas centralizadas, hover da linha em `--muted` a 50% e as ações da linha no fim, como na [ficha da Table](table.md).
- **Cabeçalho das colunas** igual ao da Table: negrito, sem borda e sem fundo, colado na primeira linha. Aparece em cada bloco aberto.
- **Espaço do corpo:** 16px nas laterais e embaixo, nada em cima. A primeira coluna fica alinhada ao título do bloco.
- **Cabeçalho do bloco:** o nome do grupo e, logo depois, a quantidade de registros em `--muted-foreground` ("Service Desk N1 · 4 chamados"), para a pessoa saber o tamanho do grupo sem abrir.
- **Celular:** a tabela de dentro segue a regra de celular da Table.

## Collapsible

O Collapsible abre e fecha um trecho. O gatilho pronto é o `CollapsibleButton` (Button `link` com seta, rótulo que muda com o estado); o `CollapsibleTrigger` cru continua para quem monta o próprio. As regras completas estão na [ficha do Collapsible](collapsible.md).

- **Gatilho:** Button variante `link` ou `ghost`, com a seta de 16px à direita.
- **O rótulo diz o que acontece e muda com o estado:** "Mostrar mais" e "Mostrar menos", "Ver detalhes técnicos" e "Esconder detalhes técnicos".
- **Posição:** o gatilho fica logo antes do trecho que ele abre, ou logo depois, quando é "Mostrar mais" de um texto cortado.
- Mesmas regras de teclado e acessibilidade do Accordion.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Cabeçalho com a seta para baixo | Padrão |
| Hover | Fundo do cabeçalho em `muted` a 50% | Ponteiro em cima do cabeçalho |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |
| Aberto | Seta virada para cima e o conteúdo embaixo do cabeçalho | Depois do clique ou do Enter |
| Desabilitado | Texto do cabeçalho em `--disabled-text`, sem opacidade (decisão 18), não abre | O bloco existe, mas não está disponível agora |

**Erro dentro de um bloco fechado:** ao enviar, os blocos com campo em erro abrem sozinhos, e o resumo de erros leva a cada um. Erro escondido num bloco fechado é erro que a pessoa não vê.

**Conteúdo carregando:** Skeleton dentro do bloco, com a forma do conteúdo (Guia 8). O cabeçalho já aparece.

## Comportamento

- **Teclado:** Tab passa pelos cabeçalhos, um a um. **Enter ou Espaço** abrem e fecham. As setas não andam entre os cabeçalhos: o componente segue a orientação atual do APG, que tirou essa navegação.
- **Clique em qualquer lugar do cabeçalho** abre e fecha, não só na seta.
- **O conteúdo do bloco fechado sai da página** (padrão do código). Em perguntas frequentes, ligar a busca do navegador dentro dos blocos fechados (o atributo HTML `hidden="until-found"`), para o Ctrl+F achar a resposta e abrir o bloco.
- **Animação:** o bloco abre e fecha deslizando (a altura do painel, em 200ms, `--duration-base`); com movimento reduzido, abre de uma vez, e a seta também gira sem animação.

## Responsivo

- Ocupa a largura toda, em qualquer tela.
- O cabeçalho tem 52px de altura com uma linha de texto, acima dos 44px de área de toque.
- No celular, o Accordion é uma boa troca para Tabs com muitas seções que não cabem.

## Acessibilidade

- Cada cabeçalho é um botão com `aria-expanded` (aberto ou fechado) e `aria-controls`, que aponta para o seu conteúdo.
- **O cabeçalho é um título** (h3 por padrão). O nível tem que seguir a hierarquia da página: abaixo de um h2 da seção, h3; dentro de um Sheet com título h2, h3. O nível vai de 2 a 6.
- A seta é decorativa e fica escondida do leitor de tela; o estado vem do próprio cabeçalho.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Accordion para as perguntas frequentes | Accordion com um bloco só |
| "Mostrar mais" com Collapsible no fim de um texto cortado | Accordion para um único "Mostrar mais" |
| Cabeçalho "Dados do contrato" | Cabeçalho "Mais informações" |
| Campos opcionais num bloco fechado | Campo obrigatório escondido num bloco fechado |
| Ações do bloco dentro do conteúdo | Botão "Excluir" no cabeçalho, ao lado da seta |
| Abrir o bloco com erro ao enviar | Erro dentro de um bloco que continua fechado |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/accordion.tsx`, sobre o Accordion do Base UI. O trecho único que abre e fecha está em `registry/cit/ui/collapsible.tsx`.

| Parte | Componente | Props |
|---|---|---|
| Conjunto | `Accordion` | `multiple` (vários abertos), `value`, `defaultValue`, `onValueChange`, `hiddenUntilFound` (busca do navegador nos blocos fechados) |
| Bloco | `AccordionItem` | `value`, `disabled` |
| Cabeçalho | `AccordionTrigger` | `level` (2 a 6, padrão 3) |
| Conteúdo | `AccordionContent` | |

```tsx
<Accordion multiple defaultValue={["contrato"]}>
  <AccordionItem value="contrato">
    <AccordionTrigger>Dados do contrato</AccordionTrigger>
    <AccordionContent>…</AccordionContent>
  </AccordionItem>
</Accordion>
```

O que o React já faz sozinho:
- `aria-expanded`, `aria-controls` e o título em volta do botão vêm do Base UI; a seta já sai com `aria-hidden`.
- **Com linhas da tabela:** dentro do `AccordionContent` com `className="px-4 pt-0 pb-4"`, uma `Table` na variante `spaced` (o padrão), com o `TableHeader` das colunas.
- O `className` do `AccordionContent` vai para o `div` interno, que é onde mora o espaço interno do conteúdo; o painel só anima a altura (`--accordion-panel-height`).
- Com movimento reduzido, o painel e a seta mudam sem animação.

## O que muda no código

Nada pendente.
