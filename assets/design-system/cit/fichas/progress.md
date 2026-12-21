# Progress

**Para que serve:** mostrar quanto de uma operação demorada já foi feito (envio de arquivo, importação, processamento em lote), numa barra ou num círculo que enche conforme o andamento real.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Operação com andamento conhecido: envio ou importação de arquivo, processamento em lote (Guia 8) | Espera curta numa área pequena, sem andamento → **Loading** (Guia 8) |
| A operação é longa e a pessoa precisa saber quanto falta | O conteúdo que carrega tem forma conhecida → **Skeleton** (Guia 8) |
| A barra de envio do Upload | A requisição foi disparada por um botão (salvar, enviar) → **Button** no estado carregando (Guia 8) |
| | A pessoa trocou de página → **Page Progress** (Guia 8) |
| | Ação demorada sobre vários itens, que segue em segundo plano → **Batch Toast** (Guia 8) |
| | Mostrar em que etapa de um fluxo a pessoa está → **Stepper** |
| | Mostrar um indicador de negócio (meta atingida, uso do plano) → **Metric Card** ou um gráfico |

**Parecidos:** Guia 8 (feedback, tabela "qual carregamento usar quando").

## Qual usar

Pelo Guia 8: andamento conhecido é Progress; espera sem andamento numa área pequena é Loading.

**Nunca progresso falso.** O valor reflete o estado real da operação. Se não há como medir, use a forma indeterminada (ou o Loading), nunca uma barra que anda sozinha até um número inventado. A barra de troca de página é outro componente (Page Progress), com regra própria.

**Barra ou anel no indeterminado:** a barra indeterminada do Progress e o anel do Loading dizem a mesma coisa. Use a barra indeterminada quando a operação depois passa a ter andamento (o envio que começa sem saber o tamanho), e o anel do Loading para espera curta em área pequena (decidido em 18/12/2026).

## Variantes e tamanhos

**Forma**

| Forma | Identificador | Quando usar |
|---|---|---|
| Linear | `linear` (padrão) | Quase sempre: lista de envios, importação, rodapé de painel |
| Circular | `circular` | Espaço pequeno ou quadrado, como um card de arquivo |

**Modo**

| Modo | Identificador | Quando usar |
|---|---|---|
| Determinado | `determinate` | O andamento é conhecido: o valor vai de 0 a 100 |
| Indeterminado | `indeterminate` | A operação está em andamento, mas ainda não dá para medir quanto falta |

**Tamanhos**

| Forma | Tamanho | Origem |
|---|---|---|
| Linear | um só: 8px de altura, na largura do contêiner | `h-2`, `w-full` |
| Circular | 16, 24 ou 48px, a escala do Loading; 48px por padrão, com traço de 4px (decidido em 18/12/2026) | escala do Loading |

O circular só usa os diâmetros da escala do Loading: 16, 24 e 48px. Outros diâmetros não valem (decidido em 18/12/2026).

## Especificação

**Anatomia, linear**

1. **Trilho:** a faixa inteira, que mostra o total.
2. **Indicador:** a parte cheia, que cresce da esquerda para a direita (da direita para a esquerda em idioma da direita para a esquerda). No indeterminado, um pedaço que desliza.
3. **Valor e rótulo** (opcionais): o texto do que está andando e do percentual, montados fora da barra.

**Anatomia, circular**

1. **Trilho:** o círculo inteiro.
2. **Arco:** a parte cheia, que começa no topo e anda no sentido do relógio. No indeterminado, um arco de um quarto que gira.
3. **Valor** (opcional): o percentual no centro, só no determinado.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Linear, altura | 8px | `h-2` |
| Linear, raio do trilho e do indicador | redondo nas pontas | `rounded-full` |
| Linear indeterminado, pedaço que desliza | 40% da largura | `w-2/5` |
| Linear indeterminado com movimento reduzido | 33% da largura, parado no início | `w-1/3` |
| Circular, diâmetro | 16, 24 ou 48px (padrão 48), a escala do Loading | `size` |
| Circular, traço | 4px | padrão do código |
| Circular, pontas do arco | redondas | |
| Circular indeterminado, arco | um quarto do círculo | |

**Cores**

| Parte | Token |
|---|---|
| Trilho (linear e circular) | `--primary` a 20% |
| Indicador e arco | `--primary` |
| Valor no centro do circular | `--foreground` |

**Tipografia**

Valor no centro do circular em `text-caption` (12/16px, peso 500); no código está como `text-xs font-medium`, com os mesmos valores. Rótulo do linear em `text-sm font-medium`, `--foreground`; percentual em `text-sm`, `--muted-foreground`, com algarismos de largura igual. Os dois ficam 8px acima da barra (`gap-2`).

**Tempos**

| O quê | Valor |
|---|---|
| Linear indeterminado | o pedaço desliza de fora a fora em 1,2s, em repetição (animação `progress-indeterminate` do tema), com o sentido invertido em idioma da direita para a esquerda |
| Circular indeterminado | o arco gira uma volta por segundo (`animate-spin` do Tailwind) |
| Determinado | o indicador anda até o novo valor em `--duration-fast` (150ms), curva `--ease-standard` |
| Movimento reduzido | nada se mexe: o linear indeterminado fica parado no início, o circular indeterminado fica parado |

## Conteúdo

- **Diga o que está andando**, perto da barra: o nome do arquivo, "Importando contatos". A barra sozinha não diz o que é.
- **Percentual** em número inteiro, com o símbolo: "60%". O circular arredonda sozinho.
- **Numa ação sobre vários itens**, a contagem: "12 de 48" (como no Batch Toast).
- **Posição do texto na barra linear:** o rótulo fica em cima, à esquerda, e o percentual em cima, à direita (decidido em 18/12/2026).
- Sem caixa alta, sem travessão no texto.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Indeterminado | Linear: pedaço deslizando; circular: arco girando | Em andamento, sem medida ainda |
| Andando | Indicador do tamanho do valor | Valor de 0 a 100 |
| Concluído | Indicador cheio (100) | A operação terminou. O que vem depois (sumir, virar o arquivo enviado, um Toast) é do componente que usa o Progress |
| Movimento reduzido | Sem animação, só o estado: o indeterminado fica parado | Movimento reduzido ligado no sistema ou no painel de acessibilidade |

**Erro:** o Progress não tem estado de erro. Quem usa mostra o erro do jeito do componente dono da operação (a linha do Upload, o Batch Toast, um Alert), com "Tentar novamente".

O Progress não é interativo: sem hover, foco nem desabilitado.

## Comportamento e teclado

- **O valor só anda com a operação** (nunca progresso falso).
- **De indeterminado para determinado:** quando a medida chega, a barra passa a mostrar o valor.
- **Nenhuma animação em repetição além do carregamento** (decisão 21): o indeterminado desliza ou gira porque é carregamento.
- Teclado: o Progress não recebe foco.

## Responsivo

- O linear ocupa a largura do contêiner em qualquer tela.
- O circular tem o mesmo diâmetro em toda largura.

## Acessibilidade

- **Papel de barra de progresso** (`role="progressbar"`), com `aria-valuemin` 0, `aria-valuemax` 100 e `aria-valuenow` no determinado. No indeterminado, sem `aria-valuenow`, e o leitor de tela ouve "Em andamento" (`aria-valuetext`), em português, no lugar do número (corrigido em 21/12/2026).
- **Nome acessível que diz o que está andando** ("Enviando relatorio.pdf"). Sem nome, o leitor de tela ouve só "Progresso", que não diz o quê.
- **O leitor de tela não ouve cada passo do valor.** Quem usa anuncia o início e o fim numa região `aria-live="polite"` (como o Button e o Batch Toast), não cada percentual.
- **Movimento reduzido** (sistema ou painel de acessibilidade, `data-a11y-motion="reduce"`): nada se mexe (decisão 21).
- **Cor não é o único sinal:** o percentual ou a contagem em texto acompanham a barra quando o valor importa.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Barra que anda com o envio real do arquivo | Barra que anda sozinha até 90% e espera |
| "relatorio.pdf" e "60%" junto da barra | Barra sem dizer o que está andando |
| Indeterminado até a medida chegar | Determinado em 0% parado enquanto não há medida |
| "12 de 48" numa ação sobre vários itens | Só a barra, sem dizer quantos itens faltam |
| Progress no envio de arquivo | Progress para mostrar a etapa de um formulário (é Stepper) |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/progress.tsx`. Exporta `Progress` (linear, sobre o Progress do Base UI) e `CircularProgress` (SVG próprio).

| Componente | Props |
|---|---|
| `Progress` | `value` (0 a 100; sem `value` ou com `null`, indeterminado), `indeterminateLabel` (o que o leitor de tela ouve no indeterminado, padrão "Em andamento"; um `getAriaValueText` passado vence), `aria-label` (passe sempre; o padrão "Progresso" fica só até a próxima versão maior), `label` (rótulo em cima, à esquerda; vira o nome acessível), `showValue` (percentual em cima, à direita, só no determinado) e as do Base UI |
| `CircularProgress` | `value` (sem `value`, indeterminado), `indeterminateLabel` (padrão "Em andamento"), `size` (16, 24 ou 48, padrão 48; outros números saem do DS), `strokeWidth` (padrão 4), `showValue` (padrão `false`), `aria-label` (padrão "Progresso") |

```tsx
<Progress value={60} aria-label="Enviando relatorio.pdf" />
<CircularProgress value={60} showValue aria-label="Enviando relatorio.pdf" />
<Progress aria-label="Preparando importação" />
<Progress value={60} label="Enviando relatorio.pdf" showValue />
```

O que o React já faz sozinho:
- O `Progress` determinado usa o Base UI, que põe `role="progressbar"` e os valores.
- O `CircularProgress` põe `role="progressbar"`, `aria-valuemin`, `aria-valuemax` e `aria-valuenow` só no determinado, e limita o valor entre 0 e 100.
- No indeterminado, os dois põem `aria-valuetext` com o `indeterminateLabel` (corrigido em 21/12/2026). Antes, o `Progress` saía com o "indeterminate progress" do Base UI, em inglês.
- O indeterminado usa `animate-progress-indeterminate` (linear) e `animate-spin` (circular), os dois com `motion-reduce:animate-none`; o painel de acessibilidade para as animações pelo `accessibility.css`.
- O `showValue` só aparece no determinado e arredonda o valor.
- Com `label` ou `showValue`, o `Progress` monta o rótulo e o percentual em cima da barra (`Progress.Label` e `Progress.Value` do Base UI).
- A transição do determinado usa `--duration-fast` e `--ease-standard`.
- Sem `aria-label`, `label` nem `aria-labelledby`, o `Progress` e o `CircularProgress` avisam no console durante o desenvolvimento. O padrão "Progresso" fica só até a próxima versão maior, quando o nome passa a ser obrigatório no tipo.

## O que muda no código

Nada pendente.
