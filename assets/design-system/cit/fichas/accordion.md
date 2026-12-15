# Accordion

**Para que serve:** mostrar vários blocos do mesmo tipo, cada um com um cabeçalho, que a pessoa abre e fecha para ver o conteúdo sem sair da rolagem.
**Status:** `stable` · **Código:** `registry/cit/ui/accordion.tsx` (o trecho único que abre e fecha está em `registry/cit/ui/collapsible.tsx`)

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

| Modo | Nome no código | Como funciona |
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

Uma só. Cada bloco é um card: borda, cantos arredondados, fundo `card` e 8px entre os blocos, com a mesma cara da linha da Table `spaced`.

## Tamanhos

Um só. O Accordion não tem tamanho no código e ocupa a largura toda de onde está.

## Conteúdo

**Partes:** `Accordion` (o conjunto), `AccordionItem` (cada bloco), `AccordionTrigger` (o cabeçalho, que abre e fecha) e `AccordionContent` (o conteúdo).

- **Cabeçalho: substantivo curto** ("Dados do contrato", "Anexos") ou, em perguntas frequentes, a pergunta inteira ("Como redefinir minha senha?"). Primeira letra maiúscula, o resto minúsculo.
- **O cabeçalho diz o que tem dentro**, para a pessoa decidir se abre. Nunca "Mais informações" ou "Detalhes".
- **Texto longo no cabeçalho quebra linha**; a seta continua alinhada à direita.
- **Seta (chevron) de 16px à direita**, sempre. Ela gira quando o bloco abre. Não troque por mais e menos.
- **Resumo no cabeçalho:** um Badge de contagem ou de status antes da seta ("Filtros de status 2"), para a pessoa saber o que há sem abrir.
- **Nada clicável no cabeçalho além dele mesmo.** Botão, link ou checkbox vão dentro do conteúdo. Um controle dentro do cabeçalho vira dois alvos no mesmo lugar e confunde o teclado e o leitor de tela.
- **Conteúdo:** texto, lista de detalhe, campos opcionais, filtros. Sem Accordion dentro de Accordion.

## Collapsible

O `collapsible.tsx` é o primitivo cru: abre e fecha um trecho, sem visual nenhum. Quem monta define o gatilho.

- **Gatilho:** Button variante `link` ou `ghost`, com a seta de 16px à direita.
- **O rótulo diz o que acontece e muda com o estado:** "Mostrar mais" e "Mostrar menos", "Ver detalhes técnicos" e "Esconder detalhes técnicos".
- **Posição:** o gatilho fica logo antes do trecho que ele abre, ou logo depois, quando é "Mostrar mais" de um texto cortado.
- Mesmas regras de teclado e acessibilidade do Accordion.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Cabeçalho com a seta para baixo | Padrão |
| Hover | Fundo do cabeçalho em `muted` a 50% | Ponteiro em cima do cabeçalho |
| Foco | Anel de 3px a 50%, por dentro do card | Navegando pelo teclado |
| Aberto | Seta virada para cima e o conteúdo embaixo do cabeçalho | Depois do clique ou do Enter |
| Desabilitado | Opacidade de 50%, não abre (decisão 4) | O bloco existe, mas não está disponível agora |

**Erro dentro de um bloco fechado:** ao enviar, os blocos com campo em erro abrem sozinhos, e o resumo de erros leva a cada um. Erro escondido num bloco fechado é erro que a pessoa não vê.

**Conteúdo carregando:** Skeleton dentro do bloco, com a forma do conteúdo (Guia 8). O cabeçalho já aparece.

## Comportamento

- **Teclado:** Tab passa pelos cabeçalhos, um a um. **Enter ou Espaço** abrem e fecham. As setas não andam entre os cabeçalhos: o componente segue a orientação atual do APG, que tirou essa navegação.
- **Clique em qualquer lugar do cabeçalho** abre e fecha, não só na seta.
- **O conteúdo do bloco fechado sai da página** (padrão do código). Em perguntas frequentes, ligar a busca do navegador dentro dos blocos fechados (`hiddenUntilFound`), para o Ctrl+F achar a resposta e abrir o bloco.
- **Animação:** o bloco abre e fecha deslizando; com movimento reduzido, abre de uma vez.

## Responsivo

- Ocupa a largura toda, em qualquer tela.
- O cabeçalho tem 52px de altura com uma linha de texto, acima dos 44px de área de toque.
- No celular, o Accordion é uma boa troca para Tabs com muitas seções que não cabem.

## Acessibilidade

- O componente liga cada cabeçalho ao seu conteúdo e informa se está aberto ou fechado.
- **O cabeçalho é um título** (h3 por padrão). O nível tem que seguir a hierarquia da página: abaixo de um h2 da seção, h3; dentro de um Sheet com título h2, h3.
- A seta é decorativa e fica escondida do leitor de tela; o estado vem do próprio cabeçalho.
- Foco sempre visível. Nunca tire o anel de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Accordion para as perguntas frequentes | Accordion com um bloco só |
| "Mostrar mais" com Collapsible no fim de um texto cortado | Accordion para um único "Mostrar mais" |
| Cabeçalho "Dados do contrato" | Cabeçalho "Mais informações" |
| Campos opcionais num bloco fechado | Campo obrigatório escondido num bloco fechado |
| Ações do bloco dentro do conteúdo | Botão "Excluir" no cabeçalho, ao lado da seta |
| Abrir o bloco com erro ao enviar | Erro dentro de um bloco que continua fechado |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 8px entre os blocos; bloco com borda, fundo `card` e cantos `rounded-md` (8px). Cabeçalho com 16px de padding nos dois eixos, texto de 14px peso 500, 16px entre o texto e a seta; seta de 16px na cor `muted-foreground`, gira 180 graus em 200ms. Conteúdo em texto de 14px, com 16px nas laterais, 8px acima e 16px abaixo. O Collapsible não tem medida própria.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem entrada na documentação:** Accordion e Collapsible estão na lista dos que "o `.tsx` é a spec". A documentação só avisa da armadilha entre os dois.
- **Animação, a conferir:** o conteúdo usa `animate-accordion-down` e `animate-accordion-up` do `tw-animate-css`, cujas keyframes leem a altura das variáveis do Radix, não a `--accordion-panel-height` do Base UI. E a altura animada e os atributos `data-starting-style` e `data-ending-style` estão no `div` interno, enquanto o Base UI marca o painel. Conferir se o bloco desliza ou abre de uma vez. Falta também o `motion-reduce` na animação e na seta.
- **`className` do `AccordionContent`** vai para o `div` interno, não para o painel. Documentar ou trocar.
- **Um ou vários abertos:** o padrão do código é um por vez. Mudar conforme a decisão da UX.
- **Nível do título:** o cabeçalho é sempre h3. Abrir a troca de nível por prop.
- **Collapsible** sem visual: se a UX aprovar o gatilho padrão (Button `link` ou `ghost` com seta), oferecer um `CollapsibleTrigger` já montado.
- **Raio:** o bloco usa `rounded-md` (8px), como a linha da Table; o card usa 12px. Fica assim de propósito, pelo comentário do código; registrar na documentação.
