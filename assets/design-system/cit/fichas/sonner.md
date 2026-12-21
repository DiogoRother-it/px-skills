# Toast

**Para que serve:** dar o resultado de uma ação que a pessoa acabou de fazer (salvo, enviado, falhou por servidor ou rede) num aviso curto no canto da tela, que some sozinho e não interrompe o trabalho.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa acabou de fazer uma ação e precisa saber o resultado: "Fornecedor salvo", "Convite enviado" | A condição continua valendo na tela (aviso, erro ao carregar, sem permissão) → **Alert** (Guia 8) |
| A ação falhou por servidor ou rede e a pessoa só pode tentar de novo (Guia 8, "Falha ao salvar") | O erro é de um campo ou de vários campos que a pessoa precisa corrigir → **mensagem do campo** e **Alert** no topo do formulário (Guia 8) |
| O resultado não pede decisão: a pessoa lê e segue | A pessoa precisa decidir antes de seguir → **Alert Dialog** (Guia 3) |
| | É o andamento de uma ação demorada sobre vários itens → **Batch Toast** |
| | O conteúdo está carregando → **Skeleton** ou **Loading** (Guia 8) |

**Parecidos:** Guia 8 (feedback). O Toast é o resultado de um momento; o Alert é uma condição que fica.

## Variantes

| Variante | Como chamar | Quando usar |
|---|---|---|
| Sucesso | `success` | A ação deu certo: "Fornecedor salvo" |
| Erro | `error` (a cor é a `destructive`) | A ação falhou por servidor ou rede: "Não foi possível salvar o fornecedor" |
| Atenção | `warning` | A ação deu certo com ressalva: "Salvo, mas o e-mail de aviso não saiu" |
| Informação | `info` | Um fato sobre a ação que não é sucesso nem erro: "Exportação na fila" |
| Carregando | `loading` | Só enquanto uma ação curta termina, trocado pelo resultado no mesmo Toast |

**Nome do erro:** `error` é o nome da função da biblioteca do Toast. A cor é a mesma `destructive` do Alert e do Button: não é outra variante.

Cada variante tem o próprio ícone preenchido, que dá o sinal junto com a cor: sucesso (círculo com check), informação (círculo com i), atenção (triângulo), erro (octógono com x), carregando (anel girando). A cor nunca é o único sinal.

## Tamanhos

Um tamanho só, com largura fixa no desktop e a largura da tela no celular.

## Especificação

**Anatomia**

1. Contêiner: caixa neutra com borda e sombra.
2. Ícone da variante.
3. Título: o que aconteceu, em uma linha.
4. Descrição (opcional): um detalhe que ajuda.
5. Ação (opcional): um botão de texto, como "Desfazer" ou "Tentar novamente".
6. Barra de tempo: linha fina no pé do Toast, que encolhe no tempo que falta para ele sumir.

**Medidas** (lidas na vitrine, tema claro, 1024px)

| Medida | Valor | Origem |
|---|---|---|
| Largura | 356px | padrão da biblioteca do Toast |
| Altura | pelo conteúdo | |
| Padding | 16px | padrão da biblioteca |
| Espaço entre ícone e texto | 6px | padrão da biblioteca |
| Espaço entre título e descrição | 2px | padrão da biblioteca |
| Raio | 8px | `--radius` |
| Borda | 1px | `--border` |
| Sombra | `--shadow-priority` (0 4px 12px, preto a 10% no claro; a 50% no escuro) | `shadow-priority!` no `classNames.toast` |
| Ícone | 20px | `size-5` |
| Título | 14px, altura de linha 20px, peso 500 | `text-body` com peso 500 |
| Descrição | 14px, altura de linha 20px, peso 400 | `text-body` |
| Barra de tempo | 2px de altura, na largura toda, colada no pé | `h-0.5` |
| Distância da borda da tela | 80px do topo (24px abaixo do cabeçalho) e 24px da direita no desktop; 72px do topo e 16px dos lados no celular | ficha da Casca de página |

**Cores**

| Parte | Cor |
|---|---|
| Fundo | `--popover` (sem fundo tingido por variante) |
| Borda | `--border` |
| Título | `--popover-foreground` |
| Descrição | `--muted-foreground` |
| Barra de tempo | a cor da variante (`--success`, `--destructive`, `--warning`, `--info`); `--primary` quando o Toast não tem variante |
| Ícone | disco na cor da variante (`--success`, `--info`, `--warning`, `--destructive`) com o desenho em `-foreground` da mesma variante; carregando em `--muted-foreground` |
| Ação | botão de texto em `--primary-ink` (decidido em 21/12/2026), sem fundo, 32px de altura, sublinhado no hover (o Link do Button) (corrigido em 21/12/2026) |
| Foco do Toast, da ação e do X | contorno de 2px em `--ring`, afastado 2px (decisão 18), também com a sombra do Toast (corrigido em 21/12/2026) |

## Conteúdo

- **Título** diz o que aconteceu, com o nome da coisa: "Fornecedor salvo", "3 chamados fechados". Não "Sucesso!" nem "Operação realizada".
- **Erro** diz o que não deu certo e o que fazer: título "Não foi possível salvar o fornecedor", descrição "Verifique a conexão e tente de novo.", ação "Tentar novamente".
- **Descrição** só quando ajuda. A maior parte dos Toasts tem só o título.
- **Ação** com verbo: "Desfazer", "Tentar novamente", "Ver chamado". No máximo uma.
- Primeira letra maiúscula, sem ponto final no título.

## Posição

Canto de cima, à direita, abaixo do cabeçalho global: 24px abaixo da barra (80px do topo) e 24px da borda direita no desktop, para não cobrir o sino e a conta (decidido em 18/12/2026, ficha da Casca de página). Vários Toasts empilham, o mais novo em cima; aparecem no máximo 3 de cada vez.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Entrando | Desliza para dentro e aparece | Ao disparar |
| Parado | A barra encolhe no tempo que falta para sumir | Depois de entrar |
| Pausado | O tempo e a barra param, e os Toasts se abrem em lista | Ponteiro em cima, ou Alt + T pelo teclado |
| Fixo | Sem barra de tempo, com o X para fechar | Toast com ação no celular |
| Saindo | Desliza para fora e some | No fim do tempo, ao fechar ou ao arrastar |

## Comportamento

- **Some sozinho em 4 segundos.** O tempo pausa com o ponteiro em cima ou quando a pessoa chega pelo teclado (Alt + T), e volta a contar quando ela sai.
- **Toast com ação no celular (abaixo de 768px) fica até a pessoa fechar** (decidido em 17/12/2026). Sem mouse, não há como pausar, e a ação sumiria antes do toque. Ele ganha o X para fechar e não mostra a barra de tempo. No desktop, o Toast com ação segue os 4 segundos com a pausa.
- **Não interrompe:** não tira o foco da tela nem bloqueia nada.
- **Um por resultado.** Não dispare um Toast por campo nem um por item de uma ação em lote (para isso, Batch Toast).
- **Sucesso depois de salvar** aparece junto com o check do botão (Guia 8), e a superfície fecha.
- **Carregando** é trocado pelo resultado no mesmo Toast, sem abrir outro.
- A pessoa pode dispensar arrastando para o lado.

## Responsivo

Abaixo de 600px, o Toast ocupa a largura da tela, com 16px de margem dos lados, 16px abaixo do cabeçalho (72px do topo).

## Acessibilidade

- Os Toasts ficam numa região que o leitor de tela anuncia sem interromper (`aria-live="polite"`).
- O ícone é decorativo (`aria-hidden`): o título já diz o resultado.
- A ação é um botão de verdade, alcançável pelo teclado; Alt + T leva o foco à região dos Toasts.
- Com movimento reduzido, o carregando não gira e a barra de tempo não aparece. A barra é só um apoio visual: o tempo não depende dela.
- Não ponha no Toast a única forma de fazer algo: se a ação importa, ela também está na tela.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Fornecedor salvo" depois de salvar | "Sucesso!" |
| Toast de erro com "Tentar novamente" quando o servidor falhou | Toast de erro para campo inválido |
| Um Toast para o resultado da ação | Um Toast por campo ou por item |
| Alert para condição que continua valendo | Toast para "Integração fora do ar" |

## Implementação React (@cit)

Posição: o Toaster do @cit já vem com `offset={{ top: 80, right: 24 }}` e `mobileOffset={{ top: 72, left: 16, right: 16 }}`, abaixo do cabeçalho global. Um app sem o cabeçalho pode trocar pelas props.

**Arquivo:** `registry/cit/ui/sonner.tsx`, base Sonner (`npx shadcn add @cit/sonner`; quem pede `@cit/toast` recebe o mesmo). Monte `<Toaster />` uma vez na raiz do app e dispare com `toast.success("Título", { description, action })`, `toast.error(...)`, `toast.warning(...)`, `toast.info(...)` e `toast.loading(...)`.

**Importe o `toast` de `@/components/ui/sonner`, não de `sonner`.** O do @cit aplica a regra do celular: com `action` e sem `duration` própria, abaixo de 768px, o Toast fica até fechar, com o X ("Fechar aviso") e sem a barra. Com `duration: Infinity`, o Toast também sai sem a barra (não há tempo a mostrar).

O `batch-toast` chama o `toast` de `sonner` direto: ele tem regra própria de tempo (ficha do Batch Toast).

| Parte | No código |
|---|---|
| Posição e tempo | `position="top-right"`, `duration={4000}` no `Toaster` |
| Superfície | `--normal-bg: var(--popover)`, `--normal-border: var(--border)`, `--border-radius: var(--radius)` |
| Ícones | `icons` do `Toaster`, Lucide com `fill` na cor da variante |
| Título e descrição | `classNames.title` e `classNames.description` com `text-sm! leading-5!` (o `!` vence o 13px da biblioteca) |
| Barra de tempo | `classNames.toast` com o `::after` e a animação `animate-toast-countdown` (`@keyframes toast-countdown` em `brands.css`), pausada com `data-expanded=true` |
| Ação e foco | `classNames.actionButton` com o desenho do Link do Button e `focus-visible:focus-ring!`; `focus-visible:focus-ring!` também no `classNames.toast` e no `classNames.closeButton` (o `!` vence o estilo que o Sonner injeta) |
| Tema | lido da classe `.dark`, sem `next-themes` |
| Nomes para o leitor de tela | região "Avisos" (`containerAriaLabel`) e X "Fechar aviso" (`closeButtonAriaLabel`) |

```tsx
import { toast } from "@/components/ui/sonner"

toast.success("Fornecedor salvo")

toast.error("Não foi possível salvar o fornecedor", {
  description: "Verifique a conexão e tente de novo.",
  action: { label: "Tentar novamente", onClick: salvar },
})
```

## O que muda no código

Nada pendente.
