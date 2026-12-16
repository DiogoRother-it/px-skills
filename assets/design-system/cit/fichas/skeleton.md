# Skeleton

**Para que serve:** ocupar o lugar de um conteúdo que ainda está carregando, com a forma dele, para a página não pular quando o dado chega.
**Status:** `stable` · **Código:** `registry/cit/ui/skeleton.tsx` (prontos: `SkeletonText`, `CardSkeleton`, `ListSkeleton`, `FormSkeleton` e `DetailSkeleton`; o de tabela em `registry/cit/ui/table.tsx`, `TableSkeleton`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Conteúdo carregando com forma conhecida: lista, card, tabela, detalhe (Guia 8) | A requisição foi disparada por um botão (salvar, enviar, aprovar) → **Button** com `loading` (Guia 8) |
| Primeira carga de uma página, seção ou aba | Espera curta numa área pequena, sem forma para imitar → **Loading** (Guia 8) |
| Troca de página ou de filtro numa lista | Operação com andamento conhecido (envio de arquivo, importação) → **Progress** (Guia 8) |
| Conteúdo de um Sheet, card ou bloco que vem do servidor | O conteúdo já está na tela e só vai ser atualizado → deixe o que está, sem Skeleton (padrão Loading State) |
| | Tela inteira travada esperando → Skeleton só nas partes que carregam, nunca Loading em tela inteira (Guia 8) |

**Parecidos:** Guia 8 (feedback). Padrão Loading State da documentação antiga.

## Quando aparece

A escolha é pela **forma** do conteúdo (Guia 8): se dá para desenhar o que vem, é Skeleton.

- **Até 300ms, nada aparece** (padrão Loading State). O Skeleton só entra se a espera passar disso, para não piscar na tela. O `SkeletonRegion` já faz isso (`delay`, padrão 300); quem monta à mão usa o `useSkeletonDelay`.
- **Depois que aparece, fica até o dado chegar**, sem sumir e voltar.
- **Se a carga falhar, o Skeleton dá lugar ao erro** (Alert, ou a linha de estado da Table), nunca fica pulsando para sempre.

## Variantes

Uma só: um bloco cinza que pulsa. As formas são **composições** de vários blocos, montadas para espelhar o conteúdo real.

| Composição | Como montar | Pronto no código |
|---|---|---|
| Texto | Uma barra por linha, na altura da linha de texto. A última linha mais curta, perto de 60% | `SkeletonText` (`lines`, padrão 3) |
| Título | Uma barra mais alta e mais curta que a do texto | Montar com `Skeleton` |
| Avatar ou ícone | Bloco redondo ou quadrado, no tamanho do avatar | Montar com `Skeleton` |
| Card | O card de verdade (borda, espaço interno) com barras no lugar do título, do valor e do texto | `CardSkeleton`: aceita a `variant` e a `density` do Card; `metric` põe a barra do valor, `media` o bloco da capa, `lines` as linhas do corpo (padrão 2) |
| Lista | Um item de Skeleton por linha, com a mesma altura da linha real | `ListSkeleton`: `rows` (padrão 5), `avatar` e `rowClassName` para a altura da linha real |
| Formulário | Rótulo e campo de 40px por campo, com o espaço do `FieldGroup` | `FormSkeleton`: `fields` (padrão 4), `columns` (1 ou 2) e `labels` (desligue quando os rótulos já estão na tela). É o padrão do corpo do Sheet e do Dialog que carregam |
| Detalhe de registro | Título do registro e os pares de rótulo e valor | `DetailSkeleton`: `fields` (padrão 6), `columns` (padrão 2) e `header` |
| Tabela | `TableSkeleton`: cabeçalho real, 5 linhas por padrão, com a altura da linha de dados (`rowClassName`) | `TableSkeleton` (ficha da Table) |

**Os prontos são só a forma.** Ficam escondidos do leitor de tela e não têm atraso próprio: entram como `fallback` de um `SkeletonRegion`, que espera os 300ms e anuncia "Carregando" uma vez para a área inteira.

```tsx
<SkeletonRegion loading={carregando} fallback={<ListSkeleton rows={5} avatar />}>
  <ListaDeContatos itens={itens} />
</SkeletonRegion>
```

## Tamanhos

O Skeleton não tem tamanho: cada bloco tem a medida da parte que ele substitui.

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
| Parado | Com movimento reduzido ligado no sistema, o bloco fica parado, sem pulsar |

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
- **A área que carrega fica marcada como ocupada**, e uma região de anúncio diz "Carregando" no início e nada quando termina, a não ser que o resultado mude o que a pessoa deve fazer (alinhada ao anúncio do botão no Guia 8). O `SkeletonRegion` faz as duas coisas (`loading`, `fallback`, `loadingLabel`).
- **Um anúncio por área.** Os esqueletos prontos não anunciam nada. Quando várias regiões carregam juntas dentro de uma que já anuncia, desligue o anúncio das de dentro com `announce={false}`.
- **Movimento reduzido:** o pulso para (já vale no código).
- O foco não vai para dentro do Skeleton. Se a pessoa estava com o foco num item que recarregou, o foco volta para um lugar que continua na tela.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Skeleton com a forma da tabela e a altura da linha real | Bloco cinza único no lugar da tabela inteira |
| Cabeçalho e filtros à vista, Skeleton só no corpo | A página inteira virando Skeleton para trocar de página |
| Button `loading` no Salvar | Skeleton no formulário depois do Salvar |
| Loading pequeno num campo que busca opções | Skeleton numa área sem forma conhecida |
| Erro com "Tentar novamente" quando falha | Skeleton pulsando para sempre |
| Manter a lista antiga enquanto a nova carrega | Lista já na tela substituída por Skeleton ao ordenar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: fundo `muted`, cantos `rounded-md` (8px), pulso do Tailwind (`animate-pulse`), parado com movimento reduzido, `aria-hidden`. `SkeletonRegion` com 300ms de atraso. Na Table, cada célula recebe uma barra de 16px de altura na largura toda, 5 linhas por padrão, e o corpo fica escondido do leitor de tela. Prontos: barras de texto de 16px com 8px entre linhas; no card, título de 20px e descrição de 16px, valor de 32px; na lista, linhas com 8px em cima e embaixo, avatar de 40px e 16px até o texto; no formulário, rótulo de 16px e campo de 40px, 8px entre eles e 16px entre campos; no detalhe, título de 24px, 24px até os pares e 16px entre eles.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Raio:** o bloco usa 8px sempre. Barras de texto ficariam melhores com 4px e avatar redondo; hoje quem monta ajusta pela classe. *Espera decisão: é sugestão da ficha, a UX não decidiu o raio por forma.*
- **Contraste:** o `muted` sobre fundos já cinza (card `ghost`, fundo `muted`) quase some; conferir. *Espera decisão: a verificar.*
