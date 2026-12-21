# Load More

**Para que serve:** fechar uma lista que carrega aos poucos, com a contagem do que está na tela e o botão "Carregar mais", o erro com "Tentar novamente" e o fim da lista.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Lista de leitura longa (feed, histórico) que vem do servidor em levas | Tabela de registros → **Table** com a paginação dela (ficha da Table) |
| A pessoa lê em sequência e não precisa pular para uma página certa | Lista de trabalho, onde a pessoa age sobre os itens, ou precisa ir a uma página certa ou voltar ao mesmo ponto depois → paginação |
| | Primeira carga da lista → **Skeleton** com a forma dos itens (Guia 8) |
| | Recarregar a lista que já está na tela → **Refresh Status** (Guia 8) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"). Fora da Table, Carregar mais é para listas de leitura (feed, histórico) e paginação é para listas de trabalho (decidido em 17/12/2026).

## Variantes e tamanhos

Uma só. O botão é o Button Secundário no tamanho padrão.

## Especificação

**Anatomia**

1. **Erro** (só quando a carga falha): ícone de alerta e a mensagem.
2. **Botão:** Secundário, tamanho padrão, "Carregar mais" ou "Tentar novamente".
3. **Fim da lista:** "Isso é tudo", no lugar do botão.
4. **Contagem:** "Mostrando 20 de 134", embaixo do botão (decidido em 17/12/2026). Some quando o total não é conhecido (lista por cursor).
5. **Região de anúncio:** invisível, para o leitor de tela.

Tudo centralizado, embaixo do último item.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Padding vertical do bloco | 16px | `py-4` |
| Espaço entre as partes | 8px | `gap-2` |
| Espaço entre ícone e mensagem de erro | 8px | `gap-2` |
| Ícone de erro | 16px | `size-4` |
| Botão | 40px de altura, 16px de padding lateral | Button `secondary`, tamanho `default` (`h-10 px-4`) |
| Alinhamento | centralizado | `items-center text-center` |

**Cores por estado**

| Parte | Token |
|---|---|
| Contagem e fim da lista | `--muted-foreground` |
| Ícone e mensagem de erro | `--destructive-ink` |
| Botão | as do Button `secondary` |

**Tipografia**

Contagem, erro e fim: `text-body` (14px). Botão: a do Button (`text-label`).

**Tempos e limites**

- Sem atraso próprio: o carregando do botão aparece no clique.
- Tamanho da leva: 20 itens (decidido em 17/12/2026).

## Conteúdo

- **Contagem:** "Mostrando 20 de 134". Sem travessão e sem "itens" sozinho; troque pelo que é contado quando ajudar ("Mostrando 20 de 134 chamados").
- **Botão:** "Carregar mais". No erro, "Tentar novamente".
- **Erro:** diz o que houve, em uma frase: "Não foi possível carregar mais itens."
- **Fim:** "Isso é tudo".
- Todo texto pode ser trocado, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Há mais | Contagem e "Carregar mais" | Os itens na tela são menos que o total, ou a fonte diz que há mais |
| Carregando | O botão mostra o carregando do Button (anel no fim) e não aceita outro clique; os itens na tela continuam | Depois do clique, até a leva chegar |
| Erro | Contagem, ícone e mensagem de erro, e "Tentar novamente" no mesmo botão | A carga falhou |
| Fim | Contagem e "Isso é tudo", sem botão | Não há mais itens |

## Comportamento

- **Os itens que já estão na tela nunca somem** enquanto a próxima leva carrega (padrão Loading State). Nada de Skeleton no lugar deles.
- **O foco vai para o primeiro item novo** quando a leva chega. Se o item não é focável, ele passa a aceitar foco por script (`tabindex="-1"`). A lista que cresce por outro motivo não move o foco.
- **Erro:** a contagem continua, e "Tentar novamente" é o mesmo botão, para o foco não se perder.
- **Fim da lista:** o botão sai e fica "Isso é tudo".
- **Sem rolagem infinita:** a lista não carrega sozinha ao chegar no fim; a próxima leva vem só pelo botão (decidido em 17/12/2026).

Teclado: Tab chega ao botão; Enter e Espaço carregam. Depois da carga, o foco já está no primeiro item novo.

## Responsivo

Igual em toda largura. O bloco fica centralizado embaixo da lista.

## Acessibilidade

- Uma região de anúncio (`role="status"`) diz "Carregando mais itens" no início e a contagem nova no fim ("Mostrando 40 de 134"), com "Isso é tudo" quando acabou. Se a carga falha, a região se esvazia e quem fala é o alerta (corrigido em 20/12/2026).
- O erro entra como alerta (`role="alert"`) e é lido na hora.
- **Status nunca só por cor:** o erro tem ícone e texto.
- O botão usa o carregando do Button: `aria-busy` e o nome continua o rótulo. Enquanto carrega, ele continua focável, marcado como indisponível (`aria-disabled`) e sem aceitar outro clique, para o foco não se perder (corrigido em 20/12/2026).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Mostrando 20 de 134" embaixo do botão | "Carregar mais" sem dizer quanto falta |
| Botão Secundário com o carregando do Button | Spinner solto embaixo da lista |
| Manter os itens na tela enquanto carrega | Trocar a lista por Skeleton a cada leva |
| Foco no primeiro item novo | Deixar o foco no botão que sumiu |
| "Tentar novamente" no lugar do botão quando falha | Toast de erro e o botão voltando como se nada tivesse acontecido |
| "Isso é tudo" no fim | Botão desabilitado sem explicação no fim |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/load-more.tsx`. Exporta `LoadMore`, `useLoadMoreFocus` e `LOAD_MORE_PAGE_SIZE` (20, a leva padrão). Na Table, a paginação é a `TablePagination`.

| Prop | Parte da regra |
|---|---|
| `shown`, `total` | itens na tela e total. Sem `total`, a contagem some |
| `hasMore` | há mais itens (padrão: `shown < total`) |
| `loading` | o botão no carregando |
| `error` | mostra o erro e o "Tentar novamente" |
| `onLoadMore`, `onRetry` | carregar a próxima leva e tentar de novo (padrão: o `onLoadMore`) |
| `loadMoreLabel`, `retryLabel`, `countLabel`, `errorLabel`, `endLabel`, `loadingLabel` | os textos (ADR-0014), padrões em pt-BR |

- O foco no primeiro item novo é o `useLoadMoreFocus(count)`: chame `expectNew()` no clique e ligue `itemRef(i)` em cada item. Se o item não é focável, ele ganha `tabIndex={-1}`.
- A contagem fica embaixo do botão e do "Isso é tudo".
- O `errorLabel` tem um padrão genérico; o produto que sabe o motivo passa o motivo.
- "Carregar mais" e "Tentar novamente" são o mesmo `<Button variant="secondary" loading={loading}>`.

```tsx
const foco = useLoadMoreFocus(itens.length)
itens.map((item, i) => <li key={item.id} ref={foco.itemRef(i)}>…</li>)
<LoadMore
  shown={itens.length}
  total={134}
  loading={carregando}
  error={falhou}
  onLoadMore={() => { foco.expectNew(); carregar(LOAD_MORE_PAGE_SIZE) }}
/>
```

## O que muda no código

Nada pendente.
