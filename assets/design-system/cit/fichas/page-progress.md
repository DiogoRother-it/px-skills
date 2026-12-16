# Page Progress

**Para que serve:** mostrar, numa barra fina logo abaixo do cabeçalho global, que a página nova está carregando depois de um clique no menu ou num link.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa trocou de página (menu, link, breadcrumb) e a página nova ainda está carregando | O conteúdo de uma área está carregando, com forma conhecida → **Skeleton** (Guia 8) |
| Uma vez por app, no cabeçalho global | A requisição foi disparada por um botão (salvar, enviar) → **Button** no estado carregando (Guia 8) |
| | Operação com andamento conhecido (envio de arquivo, importação) → **Progress** (Guia 8) |
| | A tela recarrega dados sem trocar de página → **Refresh Status** (Guia 8) |
| | Trocar de aba ou de filtro dentro da mesma página → Skeleton no corpo, sem barra (ficha da Table) |

**Parecidos:** Guia 8 (feedback, tabela "qual carregamento usar quando"). Padrão Loading State.

## Variantes e tamanhos

Uma só. A altura é fixa em 2px.

## Especificação

**Anatomia**

1. **Barra:** colada na borda de baixo do cabeçalho global, na largura toda, por cima da página (não a empurra).
2. **Região de anúncio:** invisível, para o leitor de tela.

Sem texto, sem percentual e sem botão.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Altura | 2px | `h-0.5` |
| Largura | a do cabeçalho global | `inset-x-0` |
| Posição | logo abaixo da borda de baixo do cabeçalho, sobreposta à página | `absolute top-full` |
| Raio | nenhum | |
| Origem do crescimento | a esquerda (a direita em idioma da direita para a esquerda) | |

**Cores por estado**

| Estado | Barra |
|---|---|
| Carregando e terminando | `--primary` |
| Movimento reduzido | `--primary` a 60% |

**Tipografia**

Não tem texto na tela.

**Tempos e limites**

| O quê | Valor |
|---|---|
| Limiar antes de a barra aparecer | 150ms (*espera decisão da UX*) |
| Crescimento | de 0 a 80% da largura em 8s, numa curva que desacelera (`cubic-bezier(0.1, 0.6, 0.2, 1)`), uma vez só |
| Fim | completa a largura em 200ms e some (opacidade a zero) em mais 200ms, `ease-out` |
| Esqueleto da página nova | depois de 300ms sem dados (é da página, não da barra) |
| Movimento reduzido | barra parada na largura toda; some sem animação |

## Conteúdo

Nenhum texto na tela. Os dois anúncios do leitor de tela podem ser trocados e vêm em pt-BR por padrão: "Carregando página" e "Página carregada".

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Parada | Nada na tela | Sem troca de página, ou troca mais rápida que o limiar |
| Carregando | A barra entra e cresce devagar, desacelerando, sem nunca chegar ao fim | A troca passou do limiar (padrão 150ms) |
| Terminando | A barra completa a largura e some | A página nova ficou pronta |
| Movimento reduzido | A barra entra parada, na largura toda, mais fraca (`primary` a 60%), e some sem animação | Movimento reduzido ligado no sistema |

## Comportamento

Regra do PX para a troca de página:
- **A barra só aparece se a troca passar de um limiar curto** (padrão 150ms), para não piscar em troca rápida. *O valor de 150ms espera decisão da UX.*
- **A página antiga não some antes da nova estar pronta.** A barra corre por cima dela.
- **Se passar de 300ms e a página nova ainda não tiver dados, a página mostra o esqueleto dela.** O esqueleto é da página, não da barra: a área que carrega do Skeleton (já com 300ms), ou o estado de espera da rota no roteador, com 300ms.
- A barra continua até a página nova estar pronta, e só então completa e some.
- **Sem percentual:** a barra não mede o andamento. Ela cresce numa curva que desacelera e para perto de 80%, e só completa quando termina. Nunca chega ao fim antes do dado.
- **Nenhuma animação em repetição:** a barra cresce uma vez e para; não desliza em volta.
- É controlada por um sinal de "carregando" ligado no início da troca e desligado quando a página fica pronta, e funciona com qualquer roteador.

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

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/page-progress.tsx`. Exporta `PageProgress` e `usePageSkeleton`. A ligação com o TanStack Router fica em `registry/cit/app/routes/__root.tsx`.

| Prop | Parte da regra |
|---|---|
| `loading` | o sinal de carregando. Na casca do app: `useRouterState({ select: (s) => s.isLoading })` |
| `delay` | o limiar, padrão 150 |
| `label` | o anúncio do início, padrão "Carregando página" |
| `doneLabel` | o anúncio do fim, padrão "Página carregada" |

- Ponha dentro do cabeçalho global, que precisa ter `position` (o `Navbar` é `sticky`).
- A animação usa a Web Animations API (`el.animate`), e não transição de CSS: a transição pede um quadro com a barra no zero, que atrasa em aba em segundo plano.
- O esqueleto da página: `SkeletonRegion` (já com 300ms), `usePageSkeleton(loading)` para quem monta à mão, ou o `pendingComponent` da rota no TanStack Router com `defaultPendingMs: 300` (a casca do app já vem assim).
- A região `role="status"` existe sempre (`sr-only`).

```tsx
const carregando = useRouterState({ select: (s) => s.isLoading })
<header className="sticky top-0">
  …
  <PageProgress loading={carregando} />
</header>
```

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Limiar da barra:** 150ms no código. *Espera decisão: valor do limiar curto.*
- **Forma do crescimento:** cresce até 80% e desacelera, em vez de uma barra indeterminada discreta. *Espera decisão: crescimento que para ou barra indeterminada; a UX decide se o crescimento conta como "progresso falso" (padrão Loading State).*
- **Movimento reduzido:** barra parada na largura toda, a 60%. *Espera decisão: parada ou indeterminada discreta.*
- **Anúncio do fim:** "Página carregada". *Espera decisão: texto do fim, ou anunciar o título da página nova.*
- **Foco depois da troca:** o componente não move o foco. *Espera decisão: se o foco vai para o título da página nova.*
