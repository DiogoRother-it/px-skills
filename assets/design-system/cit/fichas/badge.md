# Badge

**Para que serve:** marcar um item com uma informação curta que não se clica: o status, uma contagem ou uma etiqueta.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O item tem um status que a pessoa precisa ler de relance (coluna de status, cabeçalho do detalhe) | O status pede ação ou explicação longa → **Alert** (Guia 8) |
| É preciso mostrar uma contagem ao lado de um rótulo (aba, filtro, menu) | É o resultado de uma ação que a pessoa acabou de fazer → **Toast** (Guia 8) |
| Um valor escolhido pode ser tirado ali mesmo (filtro aplicado, item escolhido) | A pessoa digita os valores (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | A pessoa escolhe vários valores de uma lista → **Multi-select** (Guia 1) |
| | O clique executa uma ação → **Button**; leva a outra página → **Link** (Guia 5) |
| | É ligar ou desligar um filtro numa barra → **Toggle** (Guia 2) |

**Parecidos:** Guias 1 (escolher valores), 2 (ligar e escolher) e 8 (feedback).

## Três usos, três formas

O Badge tem três usos. Cada um tem a sua forma, e eles não se misturam.

| Uso | Como fica | Variante | Exemplo |
|---|---|---|---|
| **Status** | Texto na cor `-ink` sobre fundo claro da mesma cor (tinta a 15%), com ou sem ponto | `success`, `warning`, `info`, `destructive`; `secondary` para o neutro | "Em andamento", "Atrasado", "Concluído" |
| **Contagem** | Número sozinho, sem ponto e sem X | `default` ou `secondary` | Aba "Pendentes 12", "+3" num Multi-select |
| **Etiqueta removível** | Rótulo com X à direita | `secondary` | Filtro aplicado "Grupo: Suporte N1" |

**Etiqueta removível ou Tag input?** Se a pessoa **digita** os valores, é Tag input: ele já junta a caixa, os chips e o teclado (Enter, vírgula, colar uma lista, Backspace). Se os valores **vêm de uma lista**, é Multi-select no modo `badges`. Badges removíveis soltos só para mostrar o que já foi escolhido em outro lugar, como os filtros aplicados acima de uma tabela. Nunca monte um campo de valores juntando Input e Badges.

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Sucesso | `success` | Status concluído, aprovado, ativo, dentro do prazo |
| Atenção | `warning` | Status que pede atenção sem estar errado: perto do prazo, pendente de alguém |
| Informação | `info` | Status neutro com destaque: novo, em andamento, em análise |
| Erro | `destructive` | Status de falha ou fora do limite: atrasado, recusado, com erro |
| Primário | `default` | Contagem que precisa de destaque. Fundo cheio na cor primária |
| Secundário | `secondary` | Status neutro (rascunho, inativo), contagem discreta e etiqueta removível |
| Contorno | `outline` | **Etiqueta de categoria** (Hardware, Rede, Financeiro): classifica, não indica estado (decisão da UX, 2026-11-26) |
| Fantasma | `ghost` | **Sai do DS** (decisão 13). Obsoleto: ainda aceito até sair, não use |
| Link | `link` | **Sai do DS**: navegar é papel do Link (Guia 5) (decisão 13). Obsoleto: ainda aceito até sair, não use |

As quatro de status usam texto na cor `-ink` (decisão 6). A cor pura não serve para o texto: sobre a tinta de 15% ela não passa no contraste. No `success`, o fundo é o `--success-bg`, opaco, para o texto passar de 4.5:1 sobre o branco, o `--muted` e o `--page`, nas duas marcas e nos dois temas (corrigido em 21/12/2026). O `destructive` também é tinta, e não fundo cheio. Não há variante neutra própria: o status neutro é o `secondary`.

**O que não é variante:** o ponto antes do rótulo e o X de remover à direita valem em qualquer variante.

## Tamanhos

Um só. O Badge não tem tamanho no código.

## Especificação

**Anatomia**

1. Contêiner: pílula de borda totalmente arredondada, numa linha só.
2. Ponto (opcional): círculo na cor do texto, antes do rótulo, decorativo.
3. Ícone (opcional, no lugar do ponto): antes do rótulo.
4. Rótulo: o texto ou o número.
5. Remover (opcional): botão X à direita.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Altura | 24px no mínimo, com o conteúdo centralizado (16px de linha e 1px de borda em cima e embaixo), sem altura fixa | `min-h-6`, `border` e `text-xs` |
| Padding lateral | 8px (4px à direita no removível) | `px-2` (`pe-1`) |
| Padding vertical | nenhum: a altura mínima centraliza o conteúdo | `min-h-6`, `items-center` |
| Espaço entre as partes | 4px | `gap-1` |
| Raio | total (pílula) | `rounded-full` |
| Borda | 1px, transparente (visível em `outline` e no erro) | `border border-transparent` |
| Ícone | 12px | `size-3` |
| Ponto | 6px | `size-1.5` |
| X de remover | desenho de 10px dentro de um botão de 14px | `size-2.5` em `size-3.5` |
| Área de toque do X | 44 × 44px abaixo de 768px, sem mudar o desenho | `touch-target` (decisão 18) |

**Cores por variante e estado**

| Variante | Fundo | Texto | Borda | Hover (só quando é link) |
|---|---|---|---|---|
| `default` | `--primary` | `--primary-foreground` | transparente | `--primary` a 90% |
| `secondary` | `--secondary` | `--secondary-foreground` | transparente | `--secondary` a 90% |
| `success` | `--success-bg` (opaco: a tinta a 15% dava 4.20:1 sobre o `--muted` no claro; corrigido em 21/12/2026) | `--success-ink` | transparente | `--success` a 25% |
| `warning` | `--warning` a 15% | `--warning-ink` | transparente | `--warning` a 25% |
| `info` | `--info` a 15% | `--info-ink` | transparente | `--info` a 25% |
| `destructive` | `--destructive` a 15% | `--destructive-ink` | transparente | `--destructive` a 25% |
| `outline` | sem fundo | `--foreground` | `--border` | fundo `--accent`, texto `--accent-foreground` |
| `ghost` (obsoleto) | sem fundo | herdado | transparente | fundo `--accent`, texto `--accent-foreground` |
| `link` (obsoleto) | sem fundo | `--primary-ink` | transparente | sublinhado |

- **Foco** (Badge que é link, ou o X): contorno sólido de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`).
- **Erro** (`aria-invalid`): borda `--destructive`.
- **X de remover:** cor do texto a 70%; no hover, cor cheia com fundo da cor do texto a 20%.

**Tipografia**

12px, peso 500 (`text-xs font-medium`, o mesmo que `text-caption`), sem quebra de linha.

## Conteúdo

- **Status: uma ou duas palavras**, primeira letra maiúscula, o resto minúsculo. "Em andamento", e não "EM ANDAMENTO".
- **O texto diz o status, a cor só reforça.** Nunca um Badge só com cor, sem texto.
- **Mesmo status, mesma cor, no produto inteiro.** Defina a tabela de status por produto e não troque de cor por tela.
- **Contagem:** só o número. Acima de 99, mostre "99+".
- **Texto não quebra:** o Badge fica numa linha só. Se o texto não cabe, o rótulo está longo demais.
- **Ícone** de 12px, antes do rótulo. Use ponto ou ícone, não os dois. O Badge não é controle, então fica fora da regra de 16px em controles (decisão 7): o ícone acompanha o texto de 12px.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Cor da variante | Sempre |
| Hover | Fundo um tom acima | Só quando o Badge é um link. O Badge comum não reage ao ponteiro |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px (decisão 18) | Badge que é link, ou o X do removível |
| Erro | Borda `destructive` sólida | O Badge faz parte de um campo com erro (`aria-invalid`) |

O Badge não tem desabilitado nem carregando.

## Comportamento

- **Removível:** o X é um botão próprio. Clicar nele remove o valor e não aciona o que estiver em volta (a linha da tabela, o card).
- **Teclado:** o Badge comum não recebe foco. O X do removível recebe foco pelo Tab e remove com Enter ou Espaço.
- **Depois de remover, o foco vai para um lugar que continua na tela** (o próximo Badge ou o campo), e não se perde (o Tag input já faz isso).

## Responsivo

- **Área clicável do X: 24 × 24px**, maior que o desenho (X de 10px), em qualquer tela. A área sobra para fora do Badge sem mudar o tamanho dele; Badges removíveis vizinhos ficam espaçados para as áreas não se sobreporem.
- Numa coluna estreita, vários Badges quebram linha entre si, mas cada um continua inteiro.

## Acessibilidade

- **O X precisa de nome acessível que diga o quê:** "Remover Suporte N1", e não só "Remover". Com texto no Badge, o padrão já monta o nome: "Remover" mais o texto.
- **Contagem precisa de contexto:** "12" sozinho não diz nada ao leitor de tela. O rótulo ao lado, ou um texto só para leitor de tela, diz "12 pendentes".
- O ponto é decorativo e fica escondido do leitor de tela (`aria-hidden="true"`). O texto é quem informa.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Atrasado" em `destructive`, texto `-ink` sobre fundo claro | Texto branco sobre vermelho cheio |
| Status com texto e cor | Ponto colorido sem texto |
| Tag input para a pessoa digitar e-mails | Input mais uma fila de Badges removíveis montada à mão |
| Multi-select no modo `badges` para escolher grupos | Badges removíveis embaixo de um Select comum |
| Link para ir ao chamado | Badge clicável que troca de página |
| Nome do X "Remover Suporte N1" | X com o nome "Remover" em cinco Badges iguais |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/badge.tsx`. Exporta `Badge` e `badgeVariants`.

| Prop | Parte da regra |
|---|---|
| `variant` | as variantes acima; `default` é o padrão. `ghost` e `link` estão `@deprecated` e saem do código quando os produtos deixarem de usar |
| `dot` | o ponto antes do rótulo |
| `onRemove` | quando passada, mostra o X e vira etiqueta removível. O clique chama `stopPropagation()` para não acionar o que está em volta |
| `removeLabel` | o nome acessível do X: texto fixo ou função que recebe o nome do item. Padrão: "Remover" mais o texto do Badge ("Remover Suporte N1"); só "Remover" quando o conteúdo não é texto |
| `render` | troca o elemento (por exemplo, um link). Nesse modo o conteúdo passa cru, sem ponto nem X |

- O Multi-select mostra os escolhidos como Badges com `variant="badges"`.
- O hover só existe quando o Badge é um `<a>` (seletor `[a&]:hover`).
- No removível, o rótulo corta no próprio `span` (`truncate`) e o Badge fica `max-md:overflow-visible`, para a área de toque de 44px do X não ser cortada.
- O `useRender` é chamado sem condição (regra dos hooks).

```tsx
<Badge variant="destructive" dot>Atrasado</Badge>
<Badge variant="secondary">12</Badge>
<Badge variant="secondary" onRemove={() => tirar("n1")} removeLabel="Remover Suporte N1">
  Grupo: Suporte N1
</Badge>
```

## O que muda no código

Nada pendente.
