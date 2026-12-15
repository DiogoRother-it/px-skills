# Skeleton

**Para que serve:** ocupar o lugar de um conteúdo que ainda está carregando, com a forma dele, para a página não pular quando o dado chega.
**Status:** `stable` · **Código:** `registry/cit/ui/skeleton.tsx` (esqueleto de tabela pronto em `registry/cit/ui/table.tsx`, `TableSkeleton`)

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

- **Até 300ms, nada aparece** (padrão Loading State). O Skeleton só entra se a espera passar disso, para não piscar na tela.
- **Depois que aparece, fica até o dado chegar**, sem sumir e voltar.
- **Se a carga falhar, o Skeleton dá lugar ao erro** (Alert, ou a linha de estado da Table), nunca fica pulsando para sempre.

## Variantes

Uma só: um bloco cinza que pulsa. As formas são **composições** de vários blocos, montadas para espelhar o conteúdo real.

| Composição | Como montar |
|---|---|
| Texto | Uma barra por linha, na altura da linha de texto. A última linha mais curta, perto de 60% |
| Título | Uma barra mais alta e mais curta que a do texto |
| Avatar ou ícone | Bloco redondo ou quadrado, no tamanho do avatar |
| Card | O card de verdade (borda, espaço interno) com barras no lugar do título, do valor e do texto |
| Lista | Um item de Skeleton por linha, com a mesma altura da linha real |
| Tabela | `TableSkeleton`: cabeçalho real, 5 linhas por padrão, com a altura da linha de dados (`rowClassName`) |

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

- **O Skeleton fica escondido do leitor de tela.** Os blocos não dizem nada a quem não vê.
- **A área que carrega fica marcada como ocupada**, e uma região de anúncio diz "Carregando" no início e nada quando termina, a não ser que o resultado mude o que a pessoa deve fazer (alinhada ao anúncio do botão no Guia 8).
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

Do código, hoje: fundo `muted`, cantos `rounded-md` (8px), pulso do Tailwind (`animate-pulse`), parado com movimento reduzido. Na Table, cada célula recebe uma barra de 16px de altura na largura toda, 5 linhas por padrão, e o corpo fica escondido do leitor de tela.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Leitor de tela:** o `Skeleton` não se esconde sozinho; só o `TableSkeleton` tem `aria-hidden`. Pôr `aria-hidden` no próprio Skeleton, e oferecer a região de anúncio com `aria-busy` na área que carrega.
- **Atraso de 300ms:** não existe no código; hoje cada produto decide. Vale um utilitário que só mostra o Skeleton depois de 300ms.
- **Documentação em conflito sobre os 300ms:** o componente Skeleton diz "ações rápidas (< 300ms), usar Loading"; o padrão Loading State diz que abaixo de 300ms nada aparece. Ficar com o padrão Loading State.
- **Padrão Loading State escolhe por tempo** (300ms a 1s spinner, acima de 1s Skeleton); o Guia 8 escolhe pela forma. Reescrever a tabela do padrão pelo Guia 8, mantendo só o "até 300ms, nada".
- **Raio:** o bloco usa 8px sempre. Barras de texto ficariam melhores com 4px e avatar redondo; hoje quem monta ajusta pela classe.
- **Contraste:** o `muted` sobre fundos já cinza (card `ghost`, fundo `muted`) quase some; conferir.
- **Composições prontas:** só a tabela tem (`TableSkeleton`). Texto, card e lista dependem de quem monta. Criar as mais usadas, se os produtos repetirem.
