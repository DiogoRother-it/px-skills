# Load More

**Para que serve:** fechar uma lista que carrega aos poucos, com a contagem do que está na tela e o botão "Carregar mais", o erro com "Tentar novamente" e o fim da lista.
**Status:** `beta` · **Código:** `registry/cit/ui/load-more.tsx` (`LoadMore` e `useLoadMoreFocus`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Lista longa de itens ou cards (feed, histórico, resultados) que vem do servidor em levas | Tabela de registros → **Table** com `TablePagination` (ficha da Table) |
| A pessoa lê em sequência e não precisa pular para uma página certa | A pessoa precisa ir a uma página certa, ou voltar ao mesmo ponto depois → paginação |
| | Primeira carga da lista → **Skeleton** com a forma dos itens (Guia 8) |
| | Recarregar a lista que já está na tela → **Refresh Status** (Guia 8) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"). *Quando é Carregar mais e quando é paginação, fora da Table: espera decisão da UX.*

## Anatomia

1. **Contagem:** "Mostrando 20 de 134", em `muted-foreground`. Some quando o total não é conhecido (lista por cursor).
2. **Erro** (só quando a carga falha): ícone de alerta e a mensagem, em `destructive-ink`.
3. **Botão:** Secundário, tamanho padrão (40px), "Carregar mais" ou "Tentar novamente".
4. **Fim da lista:** "Isso é tudo", no lugar do botão.

Tudo centralizado, embaixo do último item.

## Variantes e tamanhos

Uma só. O botão é o Button Secundário no tamanho padrão.

## Conteúdo

- **Contagem:** "Mostrando 20 de 134". Sem travessão e sem "itens" sozinho; troque pelo que é contado quando ajudar ("Mostrando 20 de 134 chamados") pelo `countLabel`.
- **Botão:** "Carregar mais". No erro, "Tentar novamente".
- **Erro:** diz o que houve, em uma frase: "Não foi possível carregar mais itens."
- **Fim:** "Isso é tudo".
- Todo texto é prop, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Há mais | Contagem e "Carregar mais" | `shown < total`, ou `hasMore` |
| Carregando | O botão mostra o carregando do Button (anel no fim) e não aceita outro clique; os itens na tela continuam | Depois do clique, até a leva chegar |
| Erro | Contagem, ícone e mensagem de erro, e "Tentar novamente" no mesmo botão | A carga falhou (`error`) |
| Fim | Contagem e "Isso é tudo", sem botão | Não há mais itens |

## Comportamento

- **Os itens que já estão na tela nunca somem** enquanto a próxima leva carrega (padrão Loading State). Nada de Skeleton no lugar deles.
- **O foco vai para o primeiro item novo** quando a leva chega (`useLoadMoreFocus`): chame `expectNew()` no clique e ligue `itemRef(i)` em cada item. Se o item não é focável, ele ganha `tabIndex={-1}`. A lista que cresce por outro motivo não move o foco.
- **Erro:** a contagem continua, e "Tentar novamente" é o mesmo botão, para o foco não se perder.
- **Fim da lista:** o botão sai e fica "Isso é tudo".
- Carga automática ao rolar até o fim (rolagem infinita) não faz parte deste componente. *Espera decisão da UX.*

Teclado: Tab chega ao botão; Enter e Espaço carregam. Depois da carga, o foco já está no primeiro item novo.

## Responsivo

Igual em toda largura. O bloco fica centralizado embaixo da lista.

## Acessibilidade

- Uma região de anúncio diz "Carregando mais itens" no início e a contagem nova no fim ("Mostrando 40 de 134"), com "Isso é tudo" quando acabou.
- O erro entra como alerta (`role="alert"`) e é lido na hora.
- **Status nunca só por cor:** o erro tem ícone e texto.
- O botão usa o `loading` do Button: `aria-busy` e o nome continua o rótulo.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Mostrando 20 de 134" acima do botão | "Carregar mais" sem dizer quanto falta |
| Botão Secundário com o carregando do Button | Spinner solto embaixo da lista |
| Manter os itens na tela enquanto carrega | Trocar a lista por Skeleton a cada leva |
| Foco no primeiro item novo | Deixar o foco no botão que sumiu |
| "Tentar novamente" no lugar do botão quando falha | Toast de erro e o botão voltando como se nada tivesse acontecido |
| "Isso é tudo" no fim | Botão desabilitado sem explicação no fim |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: bloco centralizado com 8px entre as partes e 16px em cima e embaixo; textos de 14px; contagem e fim em `muted-foreground`; erro em `destructive-ink` com ícone de 16px; botão Secundário de 40px.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Carregar mais ou paginação** fora da Table: sem regra. *Espera decisão da UX.*
- **Posição da contagem** (acima do botão) e **tamanho da leva** (20 no exemplo): *espera decisão da UX.*
- **Rolagem infinita** (carregar ao chegar no fim): não existe. *Espera decisão da UX.*
- **Mensagem de erro** genérica por padrão: cada produto diz o motivo quando souber.
