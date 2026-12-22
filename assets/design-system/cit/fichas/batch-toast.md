# Batch Toast

**Para que serve:** mostrar o andamento de uma ação demorada sobre vários itens num aviso que segue em segundo plano ("Fechando 48 chamados… 12 de 48"), com Cancelar quando a ação permite, e o resultado no fim, com sucesso, falha e o link para ver as falhas.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ação em lote que leva mais que alguns segundos (fechar, reatribuir, exportar vários itens) | Ação sobre um item só, que responde rápido → **Button** no estado carregando e o Toast do resultado (Guia 8) |
| A pessoa pode continuar trabalhando enquanto a ação roda | A pessoa precisa esperar o fim para seguir (o resultado muda a tela em que ela está) → **Button** no estado carregando na superfície da ação |
| O servidor informa quantos itens já foram processados | Sem andamento conhecido → Toast do resultado no fim, sem barra (nunca progresso falso) |
| | Envio de um arquivo, com andamento → **Progress** no próprio campo (Upload) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"), Toast, barra de seleção da Table (de onde a ação em lote parte).

## Variantes e tamanhos

Uma só, na largura do Toast.

## Especificação

**Anatomia**

Em andamento:
1. **Título:** o que está acontecendo, com o total ("Fechando 48 chamados…").
2. **Andamento:** "12 de 48" e a barra do Progress, determinada. Com lote esperando, "1 na fila" na mesma linha, à direita (decidido em 18/12/2026).
3. **Ocultar:** botão Fantasma `sm`, numa linha abaixo da barra, à direita, antes do Cancelar (decidido em 18/12/2026; linha própria decidida em 22/12/2026).
4. **Cancelar** (só quando a ação permite): botão Secundário `sm`, na mesma linha do Ocultar, por último.

Resultado:
1. **Ícone e título** do Toast: sucesso, aviso (parte falhou), erro (tudo falhou) ou ícone de X (cancelado).
2. **Contagem:** "46 com sucesso e 2 com falha".
3. **Ver falhas** (só com falha): botão Link `xs`.
4. **Fechar** (só com falha): botão só com ícone, com tooltip.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Superfície, ícone, título, largura e posição | as do Toast do @cit (topo à direita) | Toast |
| Ícone do resultado | 20px | `size-5` do Toast |
| Espaço acima do andamento | 8px | `mt-2` |
| Espaço entre "12 de 48" e a barra | 8px | `gap-2` |
| Barra | 8px de altura, raio total, na largura do aviso | Progress (`h-2 rounded-full`) |
| Ocultar | 32px de altura | Button `ghost` `sm` (`h-8`) |
| Cancelar | 32px de altura | Button `secondary` `sm` (`h-8`) |
| Espaço entre a barra e a linha dos botões | 8px | `gap-2` |
| Linha dos botões | abaixo da barra, alinhada à direita | `flex justify-end` |
| Espaço entre Ocultar e Cancelar | 8px | `gap-2` |
| Espaço entre "12 de 48" e "1 na fila" | no mínimo 8px; "1 na fila" encostado à direita | `gap-2` |
| Espaço entre a contagem e "Ver falhas" | 4px | `gap-1` |
| Ver falhas | 24px de altura, sem padding lateral | Button `link` `xs` |
| Fechar | 24px | Button `ghost` `icon-xs` |

**Cores por estado**

| Parte | Token |
|---|---|
| "12 de 48", "1 na fila" e contagem do resultado | `--muted-foreground` |
| Barra: trilho | `--primary` a 20% |
| Barra: preenchido | `--primary` |
| Ícone do resultado: sucesso, aviso, erro | preenchido em `--success`, `--warning`, `--destructive` (do Toast) |
| Ícone do cancelado | X de 20px em `--muted-foreground` |

**Tipografia**

Título e textos: os do Toast. "12 de 48" com algarismos de largura fixa (`tabular-nums`), para o número não tremer. O tamanho do título e da descrição não é definido no Batch Toast; vem do Toast.

**Tempos e limites**

| O quê | Valor |
|---|---|
| Andamento | fica até terminar (sem tempo para sumir) |
| Resultado sem falha | some no tempo do Toast (4s) |
| Resultado com falha, ou tudo falhou | fica até a pessoa fechar |
| Barra | anda só quando o número muda; de 0 a 100% conforme feitos sobre o total |
| Barra de tempo do Toast | só no resultado sem falha; o andamento e o resultado com falha ficam sem ela, como o Toast fixo |

## Conteúdo

- **Título do andamento:** verbo no gerúndio, o total e a entidade: "Fechando 48 chamados…". Quem chama escreve.
- **Andamento:** "12 de 48".
- **Fila:** "1 na fila", "2 na fila" (decidido em 18/12/2026).
- **Ocultar:** "Ocultar" (decidido em 18/12/2026).
- **Resultado:** título padrão genérico ("Ação concluída", "Ação concluída com falhas", "Não foi possível concluir a ação", "Ação cancelada"); prefira o título específico ("46 chamados fechados").
- **Contagem:** "46 com sucesso e 2 com falha"; sem falha, "48 com sucesso".
- Todo texto pode ser trocado, em pt-BR por padrão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Em andamento | Título, "12 de 48" e a barra; Cancelar se a ação permite. Fica até terminar | No início e a cada número novo |
| Em andamento, com fila | Como o em andamento, com "1 na fila" à direita do "12 de 48" (decidido em 18/12/2026) | Um segundo lote foi pedido com este rodando |
| Oculto | Sai da tela; a ação segue e o andamento aparece no sino do Cabeçalho global até o fim (decidido em 18/12/2026). Ao terminar, o resultado volta como aviso, com "Ver falhas" quando houver falha, e o sino também guarda o resultado (decidido em 20/12/2026) | Depois do clique em Ocultar |
| Cancelando | Título vira "Cancelando…", o Cancelar mostra o carregando do Button e não aceita outro clique | Depois do clique em Cancelar, até quem chama informar o fim |
| Tudo certo | Toast de sucesso com a contagem; some sozinho no tempo do Toast | Fim sem falha |
| Parte falhou | Toast de aviso com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | Fim com sucesso e falha |
| Tudo falhou | Toast de erro com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | Fim sem nenhum sucesso |
| Cancelado | Toast com ícone de X e a contagem do que chegou a ser feito (decidido em 17/12/2026) | Fim depois de cancelar |

## Comportamento

- **Segue em segundo plano:** o aviso não bloqueia a tela; a pessoa continua trabalhando.
- **Um aviso por ação**, atualizado no lugar: o andamento e o resultado usam o mesmo aviso.
- **Um lote por vez:** só uma ação em lote roda de cada vez (decidido em 17/12/2026). **Fila:** um segundo lote pedido durante o primeiro entra na fila; o aviso do primeiro mostra "1 na fila" e o segundo começa, com o aviso dele, quando o primeiro termina (decidido em 18/12/2026). Quem guarda a fila e começa o próximo é o produto.
- **Ocultar o andamento:** o botão "Ocultar" fica no próprio aviso (decidido em 18/12/2026). O aviso sai da tela, a ação segue, e o andamento continua no sino do Cabeçalho global até terminar (decidido em 17/12/2026). Levar o andamento ao sino é trabalho do produto e do Cabeçalho global, não do Batch Toast. No fim, o resultado aparece como aviso, como no andamento à vista.
- **A barra só anda com o dado real** (o número que o servidor informou). Nunca progresso falso.
- **Cancelar** pede a parada e mostra "Cancelando…" até quem chama informar o fim como cancelado, com o que chegou a ser feito.
- **Ver falhas** fecha o aviso e abre a lista das falhas (num Sheet ou filtrando a tabela).
- **Nenhuma animação em repetição:** sem anel girando no andamento; quem mostra o movimento é a barra, que só anda quando o número muda.

Teclado: Tab chega a Ocultar, Cancelar, Ver falhas e Fechar. Quando o resultado troca os botões e o foco estava neles (o Cancelar), o foco vai para a primeira ação do resultado (Ver falhas ou Fechar) ou, sem ação, para o próprio aviso, e não cai no topo da página (corrigido em 21/12/2026).

## Responsivo

Segue o Toast: no topo à direita; no celular, na largura da tela.

## Acessibilidade

- **O leitor de tela ouve o título no início e o resultado no fim**, pela região de anúncio do Toast. O "12 de 48" e a barra ficam escondidos dele (`aria-hidden`), para ele não ler cada número.
- **Status nunca só por cor:** o resultado tem ícone e texto com a contagem.
- **Com falha, o aviso não some sozinho:** fica até a pessoa fechar (decidido em 17/12/2026), porque o link "Ver falhas" não pode desaparecer antes de a pessoa chegar a ele. Fechar é botão só com ícone, com tooltip.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Fechando 48 chamados…" com "12 de 48" | "Processando…" sem dizer o quê nem quanto |
| Um aviso que vira o resultado | Um Toast novo a cada item processado |
| "46 chamados fechados" e "2 com falha", com "Ver falhas" | "Concluído" escondendo as falhas |
| Cancelar só quando o servidor sabe parar | Cancelar que some com o aviso e deixa a ação rodando |
| Barra que anda com o número real | Barra que anda sozinha no tempo |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/batch-toast.tsx`. Exporta a função `batchToast` e `DEFAULT_BATCH_TOAST_LABELS`, sobre o `sonner` do @cit. Precisa do `<Toaster />` do @cit montado no app.

| Opção de `batchToast()` | Parte da regra |
|---|---|
| `title` | o título do andamento |
| `total` | quantos itens |
| `onCancel` | liga o Cancelar |
| `onHide` | liga o Ocultar (decidido em 18/12/2026); recebe `id`, `title`, `done`, `total` e `queued` para o produto levar o andamento ao sino |
| `queued` | lotes esperando a vez, mostrado como "1 na fila" (decidido em 18/12/2026); padrão 0 |
| `id` | id do aviso no `sonner` |
| `labels` | troca os textos (`progress`, `cancel`, `cancelling`, `doneTitle`, `partialTitle`, `failedTitle`, `cancelledTitle`, `summary`, `viewFailures`, `close`, `hide`, `queued`) |

| Método devolvido | Parte da regra |
|---|---|
| `update(feitos)` | atualiza o andamento |
| `finish({ succeeded, failed, cancelled, title, description, onViewFailures })` | troca o andamento pelo resultado; `onViewFailures` liga o "Ver falhas" |
| `dismiss()` | tira o aviso; a ação não para |
| `setQueued(n)` | troca a contagem da fila; 0 tira |
| `show()` | volta o andamento oculto para a tela (o clique no sino) |
| `isHidden()` | diz se o andamento está oculto |

- Ocultar é `<Button variant="ghost" size="sm">`, antes do Cancelar, no mesmo grupo à direita. Ao ocultar, o aviso sai (`toast.dismiss`) e `update` e `setQueued` não o trazem de volta; `finish` traz o resultado como aviso; `show()` traz o andamento.
- O Batch Toast não fala com o sino: o produto usa `onHide` e as próprias chamadas de `update` para levar o andamento ao sino do Cabeçalho global.
- A fila fica com o produto: o componente só mostra a contagem (`queued`, `setQueued`). Quando o primeiro lote termina, o produto chama `finish` nele e o próximo `batchToast`.
- O cancelado usa o tipo `info` do `sonner` com o ícone trocado pelo `XIcon` (`icon`).
- O andamento usa `duration: Infinity`; o resultado com falha também. O resultado sem falha usa o `duration` do `Toaster` (4000ms).
- O andamento e o resultado com falha passam `className: "after:hidden"`, que esconde a barra de tempo do `Toaster`; o resultado sem falha mostra a barra.
- Dois `batchToast` chamados ao mesmo tempo mostram dois avisos: a fila é do produto, que chama o próximo só depois do `finish` do primeiro.
- Cancelar é `<Button variant="secondary" size="sm" loading={cancelando}>`; Ver falhas, `<Button variant="link" size="xs" className="px-0">`; Fechar, `<Button variant="ghost" size="icon-xs" tooltip="Fechar">`.

```tsx
const lote = batchToast({ title: "Fechando 48 chamados…", total: 48, onCancel })
lote.update(12)
lote.finish({ succeeded: 46, failed: 2, onViewFailures: abrirFalhas })

// Com Ocultar e fila
const lote2 = batchToast({ title: "Reatribuindo 30 chamados…", total: 30, onHide: levarAoSino })
lote2.setQueued(1)
```

## O que muda no código

Nada pendente.
