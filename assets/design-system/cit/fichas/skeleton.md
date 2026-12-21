# Skeleton

**Para que serve:** ocupar o lugar de um conteúdo que ainda está carregando, com a forma dele, para a página não pular quando o dado chega.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Conteúdo carregando com forma conhecida: lista, card, tabela, detalhe (Guia 8) | A requisição foi disparada por um botão (salvar, enviar, aprovar) → **Button** no estado carregando (Guia 8) |
| Primeira carga de uma página, seção ou aba | Espera curta numa área pequena, sem forma para imitar → **Loading** (Guia 8) |
| Troca de página ou de filtro numa lista | Operação com andamento conhecido (envio de arquivo, importação) → **Progress** (Guia 8) |
| Conteúdo de um Sheet, Dialog, card ou bloco que vem do servidor (no Sheet e no Dialog, o Skeleton fica no corpo; decidido em 17/12/2026) | O conteúdo já está na tela e só vai ser atualizado → deixe o que está, sem Skeleton (padrão Loading State) |
| | Tela inteira travada esperando → Skeleton só nas partes que carregam, nunca Loading em tela inteira (Guia 8) |

**Parecidos:** Guia 8 (feedback). Padrão Loading State da documentação antiga.

## Quando aparece

A escolha é pela **forma** do conteúdo (Guia 8): se dá para desenhar o que vem, é Skeleton.

- **Até 300ms, nada aparece** (padrão Loading State). O Skeleton só entra se a espera passar disso, para não piscar na tela. A área que carrega cuida desse atraso (padrão 300ms, ajustável).
- **Depois que aparece, fica até o dado chegar**, sem sumir e voltar.
- **Se a carga falhar, o Skeleton dá lugar ao erro** (Alert, ou a linha de estado da Table), nunca fica pulsando para sempre.

## Variantes

Uma só: um bloco cinza que pulsa. As formas são **composições** de vários blocos, montadas para espelhar o conteúdo real.

| Composição | Como montar | Pronta na implementação |
|---|---|---|
| Texto | Uma barra por linha, na altura da linha de texto. A última linha mais curta, perto de 60% | Sim: número de linhas (padrão 3) |
| Título | Uma barra mais alta e mais curta que a do texto | Montar com o bloco na forma barra de texto |
| Avatar ou ícone | Bloco redondo, no tamanho do avatar | Montar com o bloco na forma redonda |
| Card | O card de verdade (borda, espaço interno) com barras no lugar do título, do valor e do texto | Sim: aceita a variante e a densidade do Card; liga a barra do valor (métrica), o bloco da capa e o número de linhas do corpo (padrão 2) |
| Lista | Um item de Skeleton por linha, com a mesma altura da linha real | Sim: número de linhas (padrão 5), avatar opcional e a altura da linha real |
| Formulário | Rótulo e campo de 40px por campo, com o espaço do grupo de campos | Sim: número de campos (padrão 4), uma ou duas colunas, e os rótulos (desligue quando eles já estão na tela). É o padrão do corpo do Sheet e do Dialog que carregam |
| Detalhe de registro | Título do registro e os pares de rótulo e valor | Sim: número de pares (padrão 6), colunas (padrão 2) e o título |
| Tabela | Cabeçalho real, 5 linhas por padrão, com a altura da linha de dados | Sim, na ficha da Table |

**Os prontos são só a forma.** Ficam escondidos do leitor de tela e não têm atraso próprio: entram dentro da área que carrega, que espera os 300ms e anuncia "Carregando" uma vez para a área inteira.

## Tamanhos

O Skeleton não tem tamanho: cada bloco tem a medida da parte que ele substitui.

## Especificação

**Anatomia**

1. Área que carrega: o contêiner marcado como ocupado, com a região de anúncio.
2. Blocos: as barras e formas que espelham o conteúdo.

**Medidas do bloco**

| Medida | Valor | Origem |
|---|---|---|
| Altura e largura | as da parte que ele substitui | |
| Raio do bloco (imagem, campo, cartão) | 8px | `rounded-md` (`--radius`) |
| Raio da barra de texto | 4px | `rounded-sm` |
| Raio do avatar ou ícone | redondo | `rounded-full` |

**Medidas das composições prontas**

| Composição | Medidas | Origem |
|---|---|---|
| Texto | barras de 16px, 8px entre linhas; larguras 100%, 92% e 83%, a última 60% | `h-4`, `gap-2` |
| Card | título de 20px (40% da largura), descrição de 16px (60%), valor de 32px (33%), capa de 160px; 16px entre valor e texto | `h-5`, `h-4`, `h-8`, `h-40`, `gap-4` |
| Lista | linha com 8px em cima e embaixo, avatar de 40px redondo, 16px até o texto, duas barras de 16px com 8px entre elas | `py-2`, `size-10`, `gap-4`, `h-4`, `gap-2` |
| Formulário | rótulo de 16px (96 ou 128px de largura) e campo de 40px, 8px entre eles, 16px entre campos | `h-4`, `w-24`/`w-32`, `h-10`, `gap-2`, `gap-4` |
| Detalhe | título de 24px, subtítulo de 16px, 24px até os pares, 16px entre os pares, rótulo e valor de 16px | `h-6`, `h-4`, `gap-6`, `gap-4` |
| Tabela | barra de 16px na largura toda da célula, 5 linhas | `h-4` (ficha da Table) |

**Cores**

| Estado | Fundo |
|---|---|
| Pulsando | `--muted`, com a opacidade subindo e descendo |
| Parado (movimento reduzido) | `--muted`, sem animação |
| Sobre fundo cinza (card `ghost`, fundo `muted`) | `--border` no lugar de `--muted`, para não sumir |

**Tipografia**

Não tem texto.

**Tempos e limites**

| O quê | Valor |
|---|---|
| Atraso antes de aparecer | 300ms (ajustável) |
| Animação | pulso de opacidade (`animate-pulse` do Tailwind: 2s, contínuo) |
| Movimento reduzido | sem pulso |
| Linhas padrão | texto 3, card 2, lista 5, tabela 5; formulário 4 campos, detalhe 6 pares |

## Conteúdo

- **Espelhe o layout real** (documentação do @cit): mesmas posições, larguras e alturas do conteúdo que vai entrar. Nunca blocos genéricos que não correspondem ao que vem.
- **Mesma altura do conteúdo final.** Medido no ITSM: linha de dados de 72px contra esqueleto de 26px fazia a tabela encolher e saltar. Passe a altura da linha.
- **Quantidade:** o número de itens que se espera, ou o que enche a área visível. Tabela, 5 linhas por padrão.
- **Só o que carrega vira Skeleton.** Cabeçalho da página, títulos fixos, rótulos, filtros, abas e paginação que já existem continuam na tela (padrão Loading State).
- **Sem texto** no Skeleton. "Carregando" vai para o leitor de tela, não para a tela.
- **Larguras do texto variam** entre as linhas, para parecer texto e não uma grade.

## Estados

| Estado | Como fica |
|---|---|
| Pulsando | Bloco na cor `muted`, com a opacidade subindo e descendo |
| Parado | Com movimento reduzido ligado (no sistema ou no painel de acessibilidade), o bloco fica parado, sem pulsar: sem animação, só o estado (decidido em 17/12/2026) |

O Skeleton não tem hover, foco nem desabilitado: ele não é interativo.

## Comportamento

- **Conteúdo já carregado não volta a ser Skeleton** quando a pessoa interage (padrão Loading State). Ao atualizar uma lista que já está na tela, o conteúdo antigo fica até o novo chegar.
- **Troca de página ou filtro** na Table: Skeleton no corpo, cabeçalho e paginação ficam (ficha da Table).
- **Cada bloco carrega por si:** num painel, cada card mostra o próprio Skeleton e entra quando o dado dele chega (padrão Dashboard).
- **Quando o dado chega**, ele entra no lugar do Skeleton de uma vez, sem animação de troca.

## Responsivo

- O Skeleton segue o layout do conteúdo em cada largura: se a tabela empilha no celular, o esqueleto também empilha.
- Nada muda no bloco em si.

## Acessibilidade

- **O Skeleton fica escondido do leitor de tela** (`aria-hidden` no próprio bloco). Os blocos não dizem nada a quem não vê.
- **A área que carrega fica marcada como ocupada** (`aria-busy`), e uma região de anúncio (`role="status"`) diz "Carregando" no início e nada quando termina, a não ser que o resultado mude o que a pessoa deve fazer (alinhada ao anúncio do botão no Guia 8). O texto "Carregando" pode ser trocado.
- **Um anúncio por área.** Os esqueletos prontos não anunciam nada. Quando várias regiões carregam juntas dentro de uma que já anuncia, as de dentro ficam sem anúncio.
- **Movimento reduzido:** o pulso para (já vale no código).
- O foco não vai para dentro do Skeleton. Se a pessoa estava com o foco num item que recarregou, o foco volta para um lugar que continua na tela.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Skeleton com a forma da tabela e a altura da linha real | Bloco cinza único no lugar da tabela inteira |
| Cabeçalho e filtros à vista, Skeleton só no corpo | A página inteira virando Skeleton para trocar de página |
| Button carregando no Salvar | Skeleton no formulário depois do Salvar |
| Loading pequeno num campo que busca opções | Skeleton numa área sem forma conhecida |
| Erro com "Tentar novamente" quando falha | Skeleton pulsando para sempre |
| Manter a lista antiga enquanto a nova carrega | Lista já na tela substituída por Skeleton ao ordenar |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/skeleton.tsx`. Exporta `Skeleton` (o bloco), `SkeletonRegion` (a área que carrega), `useSkeletonDelay` (o atraso, para quem monta à mão) e os prontos `SkeletonText`, `CardSkeleton`, `ListSkeleton`, `FormSkeleton` e `DetailSkeleton`. O de tabela é o `TableSkeleton`, em `registry/cit/ui/table.tsx`.

| Componente | Props |
|---|---|
| `SkeletonRegion` | `loading`, `fallback` (o esqueleto), `delay` (padrão 300), `loadingLabel` (padrão "Carregando"), `announce` (padrão `true`; `announce={false}` nas regiões de dentro) |
| `Skeleton` | `shape` (`block`, `text` ou `circle`; padrão `block`) |
| `SkeletonText` | `lines` (padrão 3) |
| `CardSkeleton` | `variant` e `density` do Card, `metric`, `media`, `lines` (padrão 2) |
| `ListSkeleton` | `rows` (padrão 5), `avatar`, `rowClassName` (altura da linha real) |
| `FormSkeleton` | `fields` (padrão 4), `columns` (1 ou 2), `labels` (padrão `true`) |
| `DetailSkeleton` | `fields` (padrão 6), `columns` (padrão 2), `header` (padrão `true`) |
| `TableSkeleton` | linhas (padrão 5) e `rowClassName` (ficha da Table) |

- O bloco é `animate-pulse bg-muted motion-reduce:animate-none`, com `aria-hidden`. A prop `shape` dá o raio: `block` (padrão, `rounded-md`, 8px), `text` (`rounded-sm`, 4px) ou `circle` (`rounded-full`). Os prontos já usam `text` nas barras e `circle` no avatar.
- Dentro de `.bg-muted` ou de um Card `ghost`, o bloco passa a `bg-border` sozinho.
- O `SkeletonRegion` põe `aria-busy` enquanto carrega e mantém sempre a região `role="status"` (`sr-only`), para o leitor de tela já a conhecer quando o texto entra. O `fallback` só aparece depois do `delay`; antes, a área fica vazia.
- Para atualizar algo que já está na tela, não ligue `loading`.
- O botão carregando é o Button com `loading`.

```tsx
<SkeletonRegion loading={carregando} fallback={<ListSkeleton rows={5} avatar />}>
  <ListaDeContatos itens={itens} />
</SkeletonRegion>
```

## O que muda no código

Nada pendente.
