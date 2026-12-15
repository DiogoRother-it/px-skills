# Unsaved Guard

**Para que serve:** avisar a pessoa antes de fechar um Sheet ou um Dialog em que ela mexeu e não salvou, para ela não perder o que digitou sem querer.
**Status:** `beta` · **Código:** `registry/cit/ui/unsaved-guard.tsx` (`useUnsavedGuard` e `UnsavedChangesDialog`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Um Sheet ou Dialog tem formulário e a pessoa pode fechar com alterações (X, Esc, clique fora, Cancelar) | O Sheet ou Dialog é só de leitura → nada, fecha direto |
| O que foi digitado daria trabalho refazer | A superfície salva sozinha a cada mudança → nada, não há o que perder |
| | É um filtro avançado no Sheet, que só vale com "Aplicar" → nada; fechar sem aplicar é o jeito de desistir |
| | É confirmar uma ação destrutiva escolhida pela pessoa (Excluir) → **Alert Dialog** com o texto da ação |
| | É um Popover com um campo → nada; se o conteúdo dá trabalho refazer, ele não deveria ser Popover (ver ficha do Popover) |

**Parecidos:** Guia 3 (sobreposições). O Unsaved Guard não é um componente visual próprio: ele **é um Alert Dialog** com texto pronto, ligado ao fechamento do Sheet ou do Dialog. As regras de aparência, botões e foco são as do Alert Dialog.

## Quando avisar

- **Avise só quando há alteração de verdade:** algum valor está diferente do que estava quando a superfície abriu. Abrir, passar pelos campos ou digitar e apagar até voltar ao original não conta.
- **Avise em qualquer pedido de fechar:** X do canto, Esc, clique fora e Cancelar no rodapé. Todos passam pelo mesmo aviso.
- **Não avise ao salvar.** Salvar com sucesso fecha direto, sem aviso. No erro de salvar, a superfície continua aberta, com o que foi digitado (Guia 8).
- **Não avise na abertura.** Abrir nunca pede confirmação.
- **Sair da página** com um Sheet ou Dialog alterado (trocar de rota, voltar no navegador) também deveria avisar. O código hoje não cobre isso (ver "O que muda no código").

## Variantes

Uma só. O aviso é o `UnsavedChangesDialog`: um Alert Dialog pequeno (`size="sm"`), com ícone de alerta, título, texto e dois botões.

## Conteúdo

O texto padrão já vem no código, em pt-BR. **Use o padrão**; mude só quando o objeto ajuda a pessoa a decidir.

| Parte | Texto padrão | Nome no código |
|---|---|---|
| Título | "Descartar alterações?" | `title` |
| Texto | "Você tem alterações não salvas. Se sair agora, elas serão perdidas." | `description` |
| Botão de voltar | "Continuar editando" | `cancelLabel` |
| Botão de descartar | "Descartar" | `discardLabel` |

- **Pode dizer o objeto**, se a superfície edita um item com nome: "Descartar as alterações do chamado 4521?".
- **"Continuar editando", não "Cancelar".** É a exceção à regra do Alert Dialog ("Cancelar se chama Cancelar"): aqui "Cancelar" seria ambíguo, porque a pessoa acabou de clicar num Cancelar para fechar.
- **"Descartar", nunca "Sim", "OK" ou "Sair".** O botão diz o que acontece com os dados.
- Sem "Salvar" no aviso. A pessoa volta com "Continuar editando" e salva pelo rodapé, onde a validação acontece.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Botões: "Continuar editando" (Secundário) antes, "Descartar" (Perigo) por último, à direita.**
- **No Sheet:** o aviso abre **por cima** do Sheet, que continua aberto embaixo. É a única exceção à regra de um overlay por vez.
- **No Dialog:** o aviso **substitui** o Dialog (troca), como toda confirmação destrutiva dentro de Dialog. "Continuar editando" traz o Dialog de volta como estava, com o que foi digitado.
- **No Responsive Dialog:** segue o Dialog no computador. No celular, o painel de baixo é um Sheet; o aviso abre por cima dele.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Sem alteração | Nenhum aviso; fechar fecha | A pessoa não mexeu, ou voltou ao original |
| Com alteração | O pedido de fechar é recusado e o aviso aparece | A pessoa mexeu e pediu para fechar |
| Aviso aberto | Alert Dialog com ícone, título, texto e botões | Até a pessoa escolher |
| Descartado | O aviso e a superfície fecham; nada é salvo | Clique em "Descartar" |
| De volta | O aviso fecha; a superfície continua com o que foi digitado | "Continuar editando" ou Esc |

## Comportamento

- **Foco inicial em "Continuar editando"**, o caminho seguro (regra do Alert Dialog).
- **Esc** fecha só o aviso e volta à edição. Esc de novo pede para fechar a superfície outra vez, e o aviso volta.
- **Clique fora do aviso** não faz nada: o aviso é um Alert Dialog e não fecha clicando fora.
- **"Descartar"** fecha o aviso e a superfície juntos. O foco volta para o elemento que abriu a superfície.
- **Repetir o pedido de fechar** com o aviso já aberto não abre outro aviso.
- **O gatilho da superfície precisa ser um botão comum**, que abre pelo controle do aviso. O `SheetTrigger` e o `DialogTrigger` abrem por fora dele (ver "O que muda no código").
- **O Cancelar do rodapé** pede para fechar pelo mesmo caminho do X; se ele fechar a superfície direto, o aviso não aparece.

## Responsivo

- Igual ao Alert Dialog `sm`: no celular ocupa a largura toda menos 16px de cada lado, e os dois botões ficam lado a lado, "Continuar editando" à esquerda e "Descartar" à direita.
- Área de toque de no mínimo 44px nos botões.

## Acessibilidade

- Título e texto são o nome e a descrição do aviso para o leitor de tela (regra do Alert Dialog).
- O ícone é decorativo: o aviso fica dito no título e no botão "Descartar", nunca só na cor do ícone.
- Foco preso no aviso enquanto aberto. Ao voltar à edição, o foco volta ao ponto da superfície de onde a pessoa pediu para fechar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Aviso ao fechar o Sheet de edição com um campo alterado | Fechar no clique fora e perder o que foi digitado |
| Fechar direto quando a pessoa não mexeu em nada | Aviso em todo fechamento, mesmo sem alteração |
| "Continuar editando" antes, "Descartar" (Perigo) à direita | "Sim" e "Não", ou "Descartar" à esquerda |
| Salvar que fecha sem aviso | Salvar que dispara "Descartar alterações?" |
| No Dialog, o aviso no lugar do Dialog | Aviso empilhado sobre o Dialog |
| Filtro avançado que fecha sem aviso | Aviso de descarte num filtro que ainda não foi aplicado |

## Medidas

O aviso usa as medidas do Alert Dialog `sm` (ver a ficha do Alert Dialog). **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: Alert Dialog `size="sm"`, ícone `TriangleAlert` num círculo de fundo `warning` a 10% e ícone na cor `warning`.

## O que muda no código

Diferenças entre esta ficha e o código atual:
- **Dialog:** o `useUnsavedGuard` mantém o Dialog aberto e abre o aviso por cima. A regra do Guia 3 é troca no Dialog. Precisa de um modo em que o Dialog sai e volta com os dados (o estado do formulário mora fora do `DialogContent`).
- **Cor do ícone:** o aviso usa o ícone na cor `warning`. A decisão do Alert Dialog é ícone só em ação irreversível, na cor de perigo. Descartar é irreversível, então o ícone fica, mas na cor `destructive`.
- **Quando é alteração:** o hook recebe só um `dirty` pronto. Quem monta decide o que é alteração, e é fácil marcar como alterado só por tocar no campo. Avaliar um utilitário que compara com o valor inicial.
- **Gatilho:** `SheetTrigger` e `DialogTrigger` abrem sem passar pelo controle do aviso; o comentário do código manda usar um Button com `guard.setOpen(true)`. Fazer o gatilho respeitar o aviso, ou deixar isso explícito na documentação.
- **Cancelar do rodapé:** precisa ser um `SheetClose`/`DialogClose` ou chamar `guard.onOpenChange(false)`. Um botão que chama `setOpen(false)` pula o aviso.
- **Sair da página:** o hook não cobre troca de rota nem fechar a aba do navegador. Avaliar o aviso nesses casos.
- **Várias abas:** o status `beta` diz "behavior em multi-tab não testado". Testar antes de tornar `stable`.
- **`contentProps`:** está obsoleto e vazio; tirar dos protótipos que ainda espalham `{...guard.contentProps}`.

Diferenças entre a documentação antiga e o código:
- A documentação antiga não tem regra para o `unsaved-guard` (está na lista de componentes sem entrada). Só o Drawer diz "fechamento não deve perder dados sem aviso". Esta ficha passa a ser a regra, para Sheet e Dialog.
