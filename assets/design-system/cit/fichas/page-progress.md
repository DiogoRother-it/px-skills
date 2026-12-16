# Page Progress

**Para que serve:** mostrar, numa barra fina logo abaixo do cabeçalho global, que a página nova está carregando depois de um clique no menu ou num link.
**Status:** `beta` · **Código:** `registry/cit/ui/page-progress.tsx` (`PageProgress` e `usePageSkeleton`; ligação com o TanStack Router em `registry/cit/app/routes/__root.tsx`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa trocou de página (menu, link, breadcrumb) e a página nova ainda está carregando | O conteúdo de uma área está carregando, com forma conhecida → **Skeleton** (Guia 8) |
| Uma vez por app, no cabeçalho global | A requisição foi disparada por um botão (salvar, enviar) → **Button** com `loading` (Guia 8) |
| | Operação com andamento conhecido (envio de arquivo, importação) → **Progress** (Guia 8) |
| | A tela recarrega dados sem trocar de página → **Refresh Status** (Guia 8) |
| | Trocar de aba ou de filtro dentro da mesma página → Skeleton no corpo, sem barra (ficha da Table) |

**Parecidos:** Guia 8 (feedback, tabela "qual carregamento usar quando"). Padrão Loading State.

## Anatomia

1. **Barra:** 2px de altura, na cor `primary`, colada na borda de baixo do cabeçalho global, na largura toda.
2. **Região de anúncio:** invisível, para o leitor de tela.

Sem texto, sem percentual e sem botão.

## Variantes e tamanhos

Uma só. A altura é fixa em 2px.

## Conteúdo

Nenhum texto na tela. Os dois anúncios do leitor de tela são prop (`label` e `doneLabel`), em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parada | Nada na tela | Sem troca de página, ou troca mais rápida que o `delay` |
| Carregando | A barra entra e cresce devagar, desacelerando, sem nunca chegar ao fim | A troca passou do `delay` (padrão 150ms) |
| Terminando | A barra completa a largura e some | A página nova ficou pronta |
| Movimento reduzido | A barra entra parada, na largura toda, mais fraca (`primary` a 60%), e some sem animação | Movimento reduzido ligado no sistema |

## Comportamento

Regra do PX para a troca de página:
- **A barra só aparece se a troca passar de um limiar curto** (`delay`, padrão 150ms), para não piscar em troca rápida. *O valor de 150ms espera decisão da UX.*
- **A página antiga não some antes da nova estar pronta.** A barra corre por cima dela.
- **Se passar de 300ms e a página nova ainda não tiver dados, a página mostra o esqueleto dela.** O esqueleto é da página, não da barra: `SkeletonRegion` (já com 300ms), `usePageSkeleton(loading)` para quem monta à mão, ou o `pendingComponent` da rota no TanStack Router, com `defaultPendingMs: 300` (a casca do app já vem assim).
- A barra continua até a página nova estar pronta, e só então completa e some.
- **Sem percentual:** a barra não mede o andamento. Ela cresce numa curva que desacelera e para perto de 80%, e só completa quando termina. Nunca chega ao fim antes do dado.
- **Nenhuma animação em repetição:** a barra cresce uma vez e para; não desliza em volta.
- Controlada por `loading`, funciona com qualquer roteador. Na casca do app, o `loading` é `useRouterState({ select: (s) => s.isLoading })`.

Teclado: a barra não é interativa e não recebe foco. O foco fica onde estava até a página nova entrar.

## Responsivo

Igual em toda largura: a barra acompanha a largura do cabeçalho.

## Acessibilidade

- **O leitor de tela ouve só "Carregando página" e o fim ("Página carregada").** Nada no meio. A troca rápida, que não mostra a barra, não anuncia nada.
- A barra fica escondida do leitor de tela (`aria-hidden`); quem fala é a região `role="status"`.
- **Movimento reduzido:** a barra fica parada (ver Estados).
- **Status nunca só por cor:** a barra é um sinal extra; quem não a vê ouve o anúncio, e a página nova traz o próprio esqueleto depois de 300ms.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Uma barra só, no cabeçalho global | Barra em cada card ou seção |
| Página antiga na tela até a nova estar pronta | Tela em branco ou Loading em tela inteira na troca de página |
| Esqueleto da página nova depois de 300ms sem dados | Barra sozinha por vários segundos, sem esqueleto |
| Deixar a troca rápida passar sem barra | Barra que pisca a cada clique |
| Barra que cresce e para | Barra deslizando em volta sem parar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 2px de altura (`h-0.5`), cor `primary` (60% com movimento reduzido), `absolute` na borda de baixo do cabeçalho, sem empurrar a página. Aparece depois de 150ms; cresce até 80% da largura em 8s, numa curva que desacelera; termina em 200ms (completa) e some em mais 200ms. Esqueleto da página depois de 300ms (`usePageSkeleton`).

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Limiar da barra:** 150ms no código. *Espera decisão: valor do limiar curto.*
- **Forma do crescimento:** cresce até 80% e desacelera, em vez de uma barra indeterminada discreta. *Espera decisão: crescimento que para ou barra indeterminada; a UX decide se o crescimento conta como "progresso falso" (padrão Loading State).*
- **Movimento reduzido:** barra parada na largura toda, a 60%. *Espera decisão: parada ou indeterminada discreta.*
- **Anúncio do fim:** "Página carregada". *Espera decisão: texto do fim, ou anunciar o título da página nova.*
- **Foco depois da troca:** o componente não move o foco. *Espera decisão: se o foco vai para o título da página nova.*
