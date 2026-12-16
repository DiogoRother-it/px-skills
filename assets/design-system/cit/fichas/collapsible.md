# Collapsible

**Para que serve:** abrir e fechar um único trecho opcional, por um gatilho próprio no meio do conteúdo ("Mostrar mais", "Ver detalhes técnicos").
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/collapsible.tsx` (os blocos com cabeçalho estão em `registry/cit/ui/accordion.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um trecho só, que a maioria não precisa ler: o log técnico de um erro de integração no detalhe do chamado | São vários blocos do mesmo tipo, cada um com cabeçalho → **Accordion** (Guia 7) |
| Um texto longo cortado, com "Mostrar mais" no fim: a descrição do chamado aberta pelo e-mail | O conteúdo é campo obrigatório ou informação que a maioria precisa → deixe à vista, sem esconder (Guia 7) |
| Campos opcionais raros num formulário curto: "Mais opções" no cadastro de categoria | A pessoa troca entre seções grandes da mesma tela → **Tabs** (Guia 2) |
| | O conteúdo é uma tarefa à parte (editar, filtrar, ver detalhe) → **Sheet** (Guia 3) |
| | Explicar um elemento, sem interação → **Tooltip** (Guia 3) |
| | Ir para outra página com o restante → **Link** (Guia 5) |

**Collapsible ou Accordion?** Um trecho só, aberto por um botão ou link de texto no meio do conteúdo, é Collapsible. Vários blocos irmãos, cada um com o seu cabeçalho, é Accordion. A documentação do @cit avisa que essa troca já produziu defeito.

**Parecidos:** Guia 7 (abrir e fechar conteúdo).

## Qual usar (Guia 7)

| Situação | Use |
|---|---|
| Vários blocos do mesmo tipo, cada um com cabeçalho (perguntas frequentes, seções do detalhe, grupos de filtro) | Accordion |
| Um único trecho opcional com gatilho próprio ("Mostrar mais", "Ver detalhes técnicos") | **Collapsible** |

Não use Accordion nem Collapsible para esconder campo obrigatório ou informação que a maioria precisa.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Conjunto | `Collapsible` | Sim |
| Gatilho | `CollapsibleTrigger`, montado sobre um Button pelo `render` | Sim |
| Trecho | `CollapsibleContent` | Sim |

O `collapsible.tsx` é o primitivo cru: abre e fecha, sem visual nenhum. O visual vem do gatilho que quem monta escolhe, com as regras abaixo (as mesmas da ficha do Accordion).

**Gatilho:** Button variante `link` ou `ghost`, com a seta (chevron) de 16px à direita do rótulo. A seta gira quando o trecho abre.

**Posição do gatilho:**
- Logo antes do trecho que ele abre ("Ver detalhes técnicos" e, embaixo, o log).
- Logo depois, quando é "Mostrar mais" de um texto cortado. O gatilho continua no fim do texto depois de aberto, agora com "Mostrar menos".

## Variantes

Nenhuma. O gatilho segue a ficha do Button (`link` ou `ghost`).

## Conteúdo

- **O rótulo diz o que acontece e muda com o estado:** "Mostrar mais" e "Mostrar menos", "Ver detalhes técnicos" e "Esconder detalhes técnicos".
- **O rótulo diz o que está escondido** quando não é continuação de texto: "Ver detalhes técnicos", nunca só "Detalhes" ou "Mais informações".
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.
- **Conteúdo:** texto, lista de detalhe, campos opcionais. Sem Collapsible dentro de Collapsible, sem Accordion dentro.
- **Começa fechado.** O Guia 7 trata o trecho como opcional.
- **Quanto do texto aparece antes do "Mostrar mais"** (número de linhas do corte): **A decidir pela UX**.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Fechado | Gatilho com a seta para baixo; o trecho não aparece | Padrão |
| Hover | O hover do Button escolhido | Ponteiro em cima do gatilho |
| Foco | O contorno de foco do Button (2px na cor `--ring`, afastado 2px, decisão 18) | Navegando pelo teclado |
| Aberto | Seta virada para cima, rótulo trocado e o trecho à vista | Depois do clique, Enter ou Espaço |
| Desabilitado | O desabilitado do Button escolhido no gatilho (cores de desabilitado, sem opacidade, decisão 18), não abre | O trecho existe, mas não está disponível agora |

**Erro dentro de um trecho fechado:** ao enviar, o trecho com campo em erro abre sozinho, como no Accordion. Erro escondido é erro que a pessoa não vê.

**Conteúdo carregando:** Skeleton dentro do trecho, com a forma do conteúdo (Guia 8). O gatilho já aparece.

## Comportamento

- **Teclado:** Tab chega ao gatilho; **Enter ou Espaço** abrem e fecham. O foco fica no gatilho.
- **O conteúdo do trecho fechado sai da página** (padrão do código). Num texto que a pessoa pode procurar com Ctrl+F, ligar `hiddenUntilFound` no `CollapsibleContent`: a busca do navegador acha o texto e abre o trecho.
- **Animação:** hoje o trecho abre de uma vez, sem deslizar. Se desliza como o Accordion: **A decidir pela UX**. Se deslizar, com movimento reduzido abre de uma vez.
- **Aberto ou fechado não fica guardado** entre visitas no código. Se deve ficar: **A decidir pela UX**.

## Responsivo

- O trecho ocupa a largura de onde está, em qualquer tela.
- No celular, o gatilho tem área de toque de 44px, mesmo com o Button `link`.
- No celular, o Collapsible é uma boa troca para conteúdo secundário que deixaria a tela longa demais.

## Acessibilidade

- O componente liga o gatilho ao trecho e informa se está aberto ou fechado (`aria-expanded` e `aria-controls`, do Base UI).
- **O gatilho é um botão**, nunca um link: ele não muda o endereço (Guia 5).
- A seta é decorativa e fica escondida do leitor de tela; o estado vem do próprio gatilho e do rótulo.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Ver detalhes técnicos" para o log de integração no detalhe do chamado | Log técnico sempre aberto no meio do detalhe |
| "Mostrar mais" no fim da descrição longa do chamado | Accordion com um bloco só para cortar a descrição |
| "Mostrar mais" que vira "Mostrar menos" | Rótulo "Detalhes" que não muda ao abrir |
| Gatilho Button `link` ou `ghost` com a seta à direita | Gatilho com cara de botão principal, ou sem seta |
| Campos opcionais raros em "Mais opções" | Campo obrigatório escondido num trecho fechado |
| Accordion para as seções do detalhe | Vários Collapsible empilhados fazendo papel de Accordion |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: o Collapsible não tem medida própria, nem classe. O gatilho tem as medidas do Button escolhido; a seta segue o ícone de controle de 16px (decisão 7). O exemplo da vitrine põe 12px entre o gatilho e o texto aberto (`pt-3`), no texto de 14px em `muted-foreground`.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Sem entrada na documentação:** o Collapsible está na lista dos que "o `.tsx` é a spec". A documentação só avisa da armadilha com o Accordion. Esta ficha passa a ser a regra.
- **Sem gatilho pronto:** cada tela monta o seu. Oferecer um `CollapsibleTrigger` já montado como Button `link` ou `ghost`, com a seta de 16px que gira, a troca de rótulo por estado e a seta escondida do leitor de tela.
- **Exemplo da vitrine:** usa o gatilho em Button `outline`, sem seta e com rótulo fixo ("Regras do kit"). Pela decisão 1, `outline` é sinônimo do `secondary` até sair. Trocar por `link` ou `ghost`, com seta e rótulo que muda.
- **Animação:** o painel não tem classe de animação. O Base UI já expõe `--collapsible-panel-height` e os atributos `data-starting-style` e `data-ending-style`. Depende da decisão da UX acima.
- **Abrir o trecho com erro ao enviar:** nada no código faz. Depende de quem monta o formulário.
