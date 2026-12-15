# Badge

**Para que serve:** marcar um item com uma informação curta que não se clica: o status, uma contagem ou uma etiqueta.
**Status:** `stable` · **Código:** `registry/cit/ui/badge.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O item tem um status que a pessoa precisa ler de relance (coluna de status, cabeçalho do detalhe) | O status pede ação ou explicação longa → **Alert** (Guia 8) |
| É preciso mostrar uma contagem ao lado de um rótulo (aba, filtro, menu) | É o resultado de uma ação que a pessoa acabou de fazer → **Toast** (Guia 8) |
| Um valor escolhido pode ser tirado ali mesmo (filtro aplicado, item escolhido) | A pessoa digita os valores (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | A pessoa escolhe vários valores de uma lista → **Multi-select** (Guia 1) |
| | O clique executa uma ação → **Button**; leva a outra página → **Link** (Guia 5) |
| | É ligar ou desligar um filtro numa barra → **Toggle** (Guia 2) |

**Parecidos:** Guias 1 (escolher valores), 2 (ligar e escolher) e 8 (feedback).

## Três usos, três formas

O Badge tem três usos. Cada um tem a sua forma, e eles não se misturam.

| Uso | Como fica | Variante | Exemplo |
|---|---|---|---|
| **Status** | Texto na cor `-ink` sobre fundo claro da mesma cor (tinta a 15%), com ou sem ponto (`dot`) | `success`, `warning`, `info`, `destructive`; `secondary` para o neutro | "Em andamento", "Atrasado", "Concluído" |
| **Contagem** | Número sozinho, sem ponto e sem X | `default` ou `secondary` | Aba "Pendentes 12", "+3" num Multi-select |
| **Etiqueta removível** | Rótulo com X à direita (`onRemove`) | `secondary` | Filtro aplicado "Grupo: Suporte N1" |

**Etiqueta removível ou Tag input?** Se a pessoa **digita** os valores, é Tag input: ele já junta a caixa, os chips e o teclado (Enter, vírgula, colar uma lista, Backspace). Se os valores **vêm de uma lista**, é Multi-select com `variant="badges"`. Badges removíveis soltos só para mostrar o que já foi escolhido em outro lugar, como os filtros aplicados acima de uma tabela. Nunca monte um campo de valores juntando Input e Badges.

## Variantes

| Variante | Nome no código | Quando usar |
|---|---|---|
| Sucesso | `success` | Status concluído, aprovado, ativo, dentro do prazo |
| Atenção | `warning` | Status que pede atenção sem estar errado: perto do prazo, pendente de alguém |
| Informação | `info` | Status neutro com destaque: novo, em andamento, em análise |
| Erro | `destructive` | Status de falha ou fora do limite: atrasado, recusado, com erro |
| Primário | `default` | Contagem que precisa de destaque. Fundo cheio na cor primária |
| Secundário | `secondary` | Status neutro (rascunho, inativo), contagem discreta e etiqueta removível |
| Contorno | `outline` | **Etiqueta de categoria** (Hardware, Rede, Financeiro): classifica, não indica estado (decisão da UX, 2026-11-26) |
| Fantasma | `ghost` | **Sai do DS** (decisão da UX, 2026-11-26) |
| Link | `link` | **Sai do DS**: navegar é papel do Link (Guia 5) (decisão da UX, 2026-11-26) |

As quatro de status usam texto na cor `-ink` (decisão 6). A cor pura não serve para o texto: sobre a tinta de 15% ela não passa no contraste. O `destructive` também é tinta, e não fundo cheio.

**O que não é variante:** `dot` (ponto antes do rótulo) e `onRemove` (X à direita) valem em qualquer variante.

## Tamanhos

Um só. O Badge não tem tamanho no código.

## Conteúdo

- **Status: uma ou duas palavras**, primeira letra maiúscula, o resto minúsculo. "Em andamento", e não "EM ANDAMENTO".
- **O texto diz o status, a cor só reforça.** Nunca um Badge só com cor, sem texto.
- **Mesmo status, mesma cor, no produto inteiro.** Defina a tabela de status por produto e não troque de cor por tela.
- **Contagem:** só o número. Acima de 99, mostre "99+".
- **Texto não quebra:** o Badge fica numa linha só. Se o texto não cabe, o rótulo está longo demais.
- **Ícone** de 12px, antes do rótulo. Use ponto (`dot`) ou ícone, não os dois.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Cor da variante | Sempre |
| Hover | Fundo um tom acima | Só quando o Badge é um link (`render`). O Badge comum não reage ao ponteiro |
| Foco | Borda na cor `--ring` e anel de 3px a 50% | Badge que é link, ou o X do removível (anel de 2px) |
| Erro | Borda e anel na cor `destructive` | O Badge faz parte de um campo com erro (`aria-invalid`) |

O Badge não tem desabilitado nem carregando.

## Comportamento

- **Removível:** o X é um botão próprio. Clicar nele chama `onRemove` e não aciona o que estiver em volta (a linha da tabela, o card).
- **Teclado:** o Badge comum não recebe foco. O X do removível recebe foco pelo Tab e remove com Enter ou Espaço.
- **Depois de remover, o foco vai para um lugar que continua na tela** (o próximo Badge ou o campo), e não se perde (o Tag input já faz isso).

## Responsivo

- **Área clicável do X: 24 × 24px**, maior que o desenho (X de 10px), em qualquer tela. A área sobra para fora do Badge sem mudar o tamanho dele; Badges removíveis vizinhos ficam espaçados para as áreas não se sobreporem.
- Numa coluna estreita, vários Badges quebram linha entre si, mas cada um continua inteiro.

## Acessibilidade

- **O X precisa de nome acessível que diga o quê:** `removeLabel` com "Remover Suporte N1", e não só "Remover", que é o padrão.
- **Contagem precisa de contexto:** "12" sozinho não diz nada ao leitor de tela. O rótulo ao lado, ou um texto só para leitor de tela, diz "12 pendentes".
- O ponto (`dot`) é decorativo e fica escondido do leitor de tela. O texto é quem informa.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Atrasado" em `destructive`, texto `-ink` sobre fundo claro | Texto branco sobre vermelho cheio |
| Status com texto e cor | Ponto colorido sem texto |
| Tag input para a pessoa digitar e-mails | Input mais uma fila de Badges removíveis montada à mão |
| Multi-select com `variant="badges"` para escolher grupos | Badges removíveis embaixo de um Select comum |
| Link para ir ao chamado | Badge clicável que troca de página |
| `removeLabel` "Remover Suporte N1" | X com o nome "Remover" em cinco Badges iguais |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: texto de 12px peso 500, padding de 8px nas laterais e 4px em cima e embaixo (4px à direita no removível), espaço de 4px entre as partes, raio total (`rounded-full`), borda de 1px transparente. Ícone de 12px, ponto de 6px, X de 10px dentro de um botão de 14px. Tinta de status a 15% da cor (25% no hover do link).

## O que muda no código

- A documentação antiga não tem entrada de Badge. Esta ficha passa a ser a regra.
- O comentário no código aponta para "ds-components_v4.md → Badge", que não existe.
- `outline`, `ghost` e `link` não têm uso definido. `link` conflita com o Guia 5. Pendente: a UX decide se ficam.
- Não há variante neutra de status. Hoje o neutro sai do `secondary`. Pendente: confirmar ou criar uma.
- Ícone de 12px no Badge fica fora da decisão 7 (16px em controles). O Badge não é controle, mas a regra precisa dizer isso.
- O `removeLabel` padrão é "Remover", sem o nome do item. Sugestão: montar o nome com o rótulo, como o Tag input já faz.

Das decisões da UX de 2026-11-26:
- Tirar as variantes `ghost` e `link`; `secondary` é o status neutro e `outline` a etiqueta de categoria.
