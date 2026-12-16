# Batch Toast

**Para que serve:** mostrar o andamento de uma ação demorada sobre vários itens num aviso que segue em segundo plano ("Fechando 48 chamados… 12 de 48"), com Cancelar quando a ação permite, e o resultado no fim, com sucesso, falha e o link para ver as falhas.
**Status:** `beta` · **Código:** `registry/cit/ui/batch-toast.tsx` (`batchToast`, sobre o `sonner` do @cit)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Ação em lote que leva mais que alguns segundos (fechar, reatribuir, exportar vários itens) | Ação sobre um item só, que responde rápido → **Button** com `loading` e o Toast do resultado (Guia 8) |
| A pessoa pode continuar trabalhando enquanto a ação roda | A pessoa precisa esperar o fim para seguir (o resultado muda a tela em que ela está) → **Button** com `loading` na superfície da ação |
| O servidor informa quantos itens já foram processados | Sem andamento conhecido → Toast do resultado no fim, sem barra (nunca progresso falso) |
| | Envio de um arquivo, com andamento → **Progress** no próprio campo (Upload) |

**Parecidos:** Guia 8 (tabela "qual carregamento usar quando"), Toast (`sonner`), barra de seleção da Table (de onde a ação em lote parte).

## Anatomia

**Em andamento:**
1. **Título:** o que está acontecendo, com o total ("Fechando 48 chamados…").
2. **Andamento:** "12 de 48" e a barra do Progress, determinada.
3. **Cancelar** (só quando a ação permite): botão Secundário `sm`, à direita.

**Resultado:**
1. **Ícone e título** do Toast: sucesso, aviso (parte falhou), erro (tudo falhou) ou informação (cancelado).
2. **Contagem:** "46 com sucesso e 2 com falha".
3. **Ver falhas** (só com falha): botão Link `xs`.
4. **Fechar** (só com falha): botão só com ícone, com tooltip.

## Variantes e tamanhos

Uma só, na largura do Toast.

## Conteúdo

- **Título do andamento:** verbo no gerúndio, o total e a entidade: "Fechando 48 chamados…". Quem chama escreve.
- **Andamento:** "12 de 48".
- **Resultado:** título padrão genérico ("Ação concluída", "Ação concluída com falhas", "Não foi possível concluir a ação", "Ação cancelada"); prefira o específico pelo `title` ("46 chamados fechados").
- **Contagem:** "46 com sucesso e 2 com falha"; sem falha, "48 com sucesso".
- Todo texto é prop, em pt-BR por padrão (`labels`).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Em andamento | Título, "12 de 48" e a barra; Cancelar se houver `onCancel`. Fica até terminar | `batchToast()` e cada `update()` |
| Cancelando | Título vira "Cancelando…", o Cancelar mostra o carregando do Button e não aceita outro clique | Depois do clique em Cancelar, até quem chama informar o fim |
| Tudo certo | Toast de sucesso com a contagem; some sozinho no tempo do Toast | `finish()` sem falha |
| Parte falhou | Toast de aviso com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | `finish()` com sucesso e falha |
| Tudo falhou | Toast de erro com a contagem, "Ver falhas" e Fechar; fica até a pessoa fechar | `finish()` sem nenhum sucesso |
| Cancelado | Toast de informação com a contagem do que chegou a ser feito | `finish({ cancelled: true })` |

## Comportamento

- **Segue em segundo plano:** o aviso não bloqueia a tela; a pessoa continua trabalhando.
- **Um aviso por ação**, atualizado no lugar: o andamento e o resultado usam o mesmo aviso.
- **A barra só anda com o dado real** (`update` com o número que o servidor informou). Nunca progresso falso.
- **Cancelar** chama `onCancel` e mostra "Cancelando…" até quem chama informar o fim com `finish({ cancelled: true, … })`, com o que chegou a ser feito.
- **Ver falhas** fecha o aviso e chama `onViewFailures` (abrir a lista das falhas, num Sheet ou filtrando a tabela).
- **Nenhuma animação em repetição:** sem anel girando no andamento; quem mostra o movimento é a barra, que só anda quando o número muda.

Teclado: Tab chega a Cancelar, Ver falhas e Fechar.

## Responsivo

Segue o Toast: no topo à direita; no celular, na largura da tela.

## Acessibilidade

- **O leitor de tela ouve o título no início e o resultado no fim**, pela região do `Toaster`. O "12 de 48" e a barra ficam escondidos dele, para ele não ler cada número.
- **Status nunca só por cor:** o resultado tem ícone e texto com a contagem.
- **Com falha, o aviso não some sozinho:** o link "Ver falhas" não pode desaparecer antes de a pessoa chegar a ele. Fechar é botão só com ícone, com tooltip.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Fechando 48 chamados…" com "12 de 48" | "Processando…" sem dizer o quê nem quanto |
| Um aviso que vira o resultado | Um Toast novo a cada item processado |
| "46 chamados fechados" e "2 com falha", com "Ver falhas" | "Concluído" escondendo as falhas |
| Cancelar só quando o servidor sabe parar | Cancelar que some com o aviso e deixa a ação rodando |
| Barra que anda com o número real | Barra que anda sozinha no tempo |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: superfície, ícones, título e posição do `Toaster` do @cit; andamento com 8px acima e 8px entre o texto e a barra; barra do Progress (8px de altura); Cancelar Secundário `sm` (32px); Ver falhas Link `xs`; Fechar `icon-xs` com tooltip. Andamento e resultado com falha sem tempo para sumir.

## O que muda no código

Diferenças entre esta ficha, o código e a documentação atual:
- **Fechar o andamento:** o aviso em andamento não tem Fechar (a ação segue sem ele). *Espera decisão da UX: se a pessoa pode esconder o andamento e onde ele volta a aparecer.*
- **Resultado com falha sem tempo para sumir:** decisão do código, por acessibilidade. *Espera decisão da UX.*
- **Ícone do cancelado:** informação. *Espera decisão da UX.*
- **Vários lotes ao mesmo tempo:** cada um tem o seu aviso, empilhado pelo `sonner`. *Espera decisão da UX.*
- **Barra de contagem regressiva do Toast** descrita em `ds-components_v4.md`: o CSS dela não está no tema do @cit, então o resultado de sucesso some sem a barra.
