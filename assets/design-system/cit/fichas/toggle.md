# Toggle

**Para que serve:** ligar ou desligar um formato ou um filtro numa barra de ferramentas, com um botão que fica pressionado enquanto está ligado.
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/toggle.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ligar um formato no editor: negrito, itálico, lista | A opção vale ao salvar o formulário → **Checkbox** (Guia 2) |
| Ligar um filtro rápido na barra acima da tabela ("Só os meus" na lista de chamados) | É uma configuração com efeito imediato, fora de barra de ferramentas ("Receber notificações por e-mail") → **Switch** (Guia 2) |
| O botão continua visível e mostra se está ligado ou não | Alternar como o mesmo conteúdo aparece (lista ou grade, dia ou semana) → **Toggle Group** (Guia 2) |
| | Filtrar a lista entre opções que se excluem (Todos, Abertos, Fechados) → **Toggle Group** (Guia 2) |
| | Trocar de conteúdo na mesma página (Dados, Histórico, Anexos) → **Tabs** (Guia 2) |
| | Executar uma ação que não fica ligada (Exportar, Atualizar) → **Button** (Guia 5) |

**Parecidos:** Guia 2 (ligar e escolher). O Button também tem um estado pressionado (`active`), descrito na ficha dele para a barra de ferramentas. Qual dos dois a barra usa: ver "O que muda no código".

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

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Botão | `Toggle` (botão nativo, com `aria-pressed`) | Sim |
| Ícone | Filho do `Toggle`, 16px | Não. Sem rótulo, o ícone é obrigatório |
| Rótulo | Texto filho do `Toggle` | Não. Sem rótulo, nome acessível e tooltip (ver "Acessibilidade") |

Vários Toggles da mesma barra podem ficar juntos num **Toggle Group com `multiple`**, que dá a navegação por setas. É o que a barra do Rich Text Editor faz. Cada item continua sendo um Toggle: liga e desliga sozinho.

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Sem borda | `default` | Dentro de uma barra que já tem borda ou fundo (a barra do editor) |
| Com borda | `outline` | Solto na tela, acima da tabela, onde precisa parecer um controle |

## Tamanhos

| Tamanho | Altura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `sm` | Barras de ferramentas e filtros, como o Button `sm` |
| Médio | 40 | padrão | Toggle solto na tela, o caso comum |
| Grande | 48 | `lg` | A decidir pela UX. O Button `lg` é só para ação principal isolada, e o Toggle nunca é ação principal |

A escala segue a do Button (decisão 3), sem o denso de 24px.

## Conteúdo

- **O rótulo diz o que fica ligado**, e não muda com o estado: "Só os meus", nunca "Mostrar só os meus" que vira "Mostrar todos". Mesma regra do Switch.
- **Afirmativo.** Pressionado quer dizer sim.
- **Curto:** uma ou duas palavras. O botão não quebra linha (`whitespace-nowrap`).
- **Só com ícone** quando o ícone é conhecido de quem usa (negrito, itálico, lista). Filtro leva rótulo.
- Primeira letra maiúscula, o resto minúsculo. Sem ponto final.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Solto | Fundo transparente (`default`) ou com borda `--input` (`outline`) | Desligado |
| Hover | Fundo `--muted` (`default`) ou `--accent` (`outline`) | Ponteiro em cima |
| Pressionado | Fundo `--accent` e texto `--accent-foreground` | Ligado |
| Foco | Anel de 3px em `--ring` a 50% | Navegando pelo teclado |
| Desabilitado | **Opacidade de 50%**, sem clique (decisão 4, em revisão pela decisão 17) | O formato ou filtro não se aplica agora (editor desabilitado, nada selecionado) |

**Desabilitado sem explicação** só quando o motivo é óbvio. Se a pessoa vai se perguntar por que não pode clicar, o tooltip diz o motivo, como no Button bloqueado.

## Comportamento

- **Teclado:** Tab chega ao Toggle; Espaço ou Enter liga e desliga. Dentro de um Toggle Group, as setas andam entre os itens.
- **O efeito é imediato.** O formato vale no texto selecionado; o filtro vale na lista na hora (decisão 14: filtros rápidos aplicam na hora).
- **Filtro que vai ao servidor:** a lista mostra o carregamento dela (Skeleton, Guia 8). O Toggle não ganha anel de carregamento. A decidir pela UX se o Toggle fica bloqueado até a lista voltar.
- **Sem confirmação.** Se ligar precisa de "Tem certeza?", não é Toggle.

## Responsivo

- No celular, a área de toque é de no mínimo 44px. A barra do Rich Text Editor já faz isso abaixo de 640px.
- Barra com mais Toggles do que cabe na largura: A decidir pela UX (quebrar a linha, rolar de lado ou levar os menos usados para um menu).

## Acessibilidade

- **O estado é anunciado:** o Toggle usa `aria-pressed`. O leitor de tela diz "Negrito, botão de alternância, pressionado".
- **Só com ícone: nome acessível obrigatório** (`aria-label`) e **tooltip com o mesmo nome**, como o Button só com ícone (decisão 2). Hoje o código não obriga (ver "O que muda no código").
- **Estado não só pela cor.** Hoje o pressionado se distingue só pelo fundo `--accent`, quase igual ao branco (ver "O que muda no código").
- Foco sempre visível.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Toggle "Só os meus" na barra acima da lista de chamados | Switch "Só os meus" numa barra de ferramentas |
| Negrito e itálico como Toggle, com tooltip | Ícone de negrito sem tooltip e sem nome acessível |
| Rótulo fixo "Só os meus", pressionado ou não | Rótulo que troca para "Mostrar todos" |
| Checkbox para a opção do formulário de categoria com Salvar | Toggle dentro de formulário com Salvar |
| Toggle Group para lista ou grade | Dois Toggles soltos, "Lista" e "Grade", que podem ficar os dois ligados |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: alturas de 32, 40 e 48px (`sm`, padrão, `lg`), com largura mínima igual à altura; padding lateral de 8px (`sm` e padrão) e 16px (`lg`); 8px entre ícone e rótulo; ícone de 16px; texto de 14px peso 500; raio `rounded-md` (8px no tema centralit). `outline` com borda de 1px em `--input` (#71717a no tema centralit) e sombra `shadow-flat`. Pressionado em `--accent` (#f4f9ec claro, #212f1e escuro) com texto `--accent-foreground`. Hover em `--muted` com texto `--muted-foreground` (`default`). Desabilitado com opacidade de 50%. Anel de foco de 3px (`--focus-ring-width`).

## O que muda no código

- **Pressionado com pouco contraste:** o fundo `--accent` claro (#f4f9ec) fica em cerca de 1,1:1 com o branco. Ligado e desligado quase não se distinguem, ainda mais no `default`, que não tem borda. A decidir pela UX: como marcar o pressionado com contraste de 3:1 (borda, anel, fundo mais escuro).
- **Hover igual ao pressionado no `outline`:** o hover do `outline` usa o mesmo `--accent` do pressionado. Passar o ponteiro num Toggle desligado faz ele parecer ligado.
- **Hover que clareia o texto no `default`:** o hover troca o texto para `--muted-foreground`, mais claro que o normal.
- **Dois pressionados no DS:** o Button `active` tem fundo `--accent` **com anel interno**; o Toggle, só o fundo. A ficha do Button põe o `active` na barra de ferramentas; o Guia 2 põe o Toggle. A decidir pela UX: qual dos dois a barra usa, e alinhar o visual.
- **Foco diferente do Button:** o Button tem contorno de 2px mais o anel; o Toggle só o anel. A classe `focus-visible:border-ring` não muda nada no `default`, que não tem borda.
- **Tooltip no só com ícone:** o Toggle não tem a prop `tooltip` do Button; o tooltip depende de quem monta (o Rich Text Editor monta; a vitrine do @cit, no exemplo de negrito e itálico, não). Dar ao Toggle o mesmo `tooltip` do Button, se a UX confirmar a regra da decisão 2 para o Toggle.
- **Desabilitado:** opacidade de 50%, como a decisão 4 pede. A decisão 17 pede estados sem opacidade e a 4 está em revisão; mudar junto com o Button.
- **Área de toque de 44px no celular:** só a barra do Rich Text Editor garante, e com corte em 640px (`max-sm:`). O DS diz que celular é abaixo de 768.
- **Documentação de componentes:** o Toggle não tem entrada; o `.tsx` é a spec. A análise do @cit registrou que a documentação diz "sem tamanhos" e o código tem três.
- **Estilo `aria-invalid`:** o Toggle tem borda e anel de erro, mas não é campo de formulário e não tem erro de validação. Avaliar tirar.
