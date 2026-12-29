# Tour

**Para que serve:** apresentar o produto passo a passo sobre a tela real, escurecendo tudo menos o elemento de cada passo e explicando-o num balão, mesmo quando os passos estão em páginas diferentes.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Onboarding de quem chega ao produto | Dica pontual sobre um elemento só → **Tooltip** |
| Apresentar uma jornada completa do produto, que atravessa páginas | Etapas que a pessoa preenche em ordem numa tela → **Stepper** |
| Destacar uma funcionalidade nova | Explicar uma regra ou condição que continua valendo na página → **Alert** |
| | Conteúdo de ajuda que a pessoa lê quando quiser → a Ajuda, no menu da conta do **Cabeçalho global** |
| | Avisar o resultado de uma ação → **Toast** |

**Parecidos:** Tooltip (dica de um elemento) e Stepper (fluxo de etapas).

## Variantes e tamanhos

Um só componente, com dois tipos de passo:

| Tipo de passo | Identificador | Quando usar |
|---|---|---|
| Conteúdo | `content` (padrão) | O alvo está no corpo da tela: a página rola até ele, que fica no centro |
| Barra | `tab` | O alvo está no cabeçalho, sempre à vista: a página não rola |

**Tamanho:** um só. O balão tem 340px de largura.

## Especificação

**Anatomia**

1. **Gatilho:** o botão que começa (ou recomeça) o tour do primeiro passo, com o ícone de bússola e "Tour guiado".
2. **Escurecimento:** cobre a tela inteira menos o alvo.
3. **Recorte do alvo:** a área clara em volta do elemento do passo.
4. **Ponto:** um ponto no centro da parte visível do alvo, com dois anéis que pulsam.
5. **Balão:** o card com o passo.
6. **Contagem:** "Passo 2 de 5", no topo do balão.
7. **Fechar:** o X no canto do balão.
8. **Título** do passo.
9. **Descrição** do passo.
10. **Ações:** Pular à esquerda; Voltar e Próximo (ou Concluir) à direita.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Gatilho | Button `sm` (32px), ícone de 16px | ficha do Button |
| Recorte do alvo | 8px de folga em volta do elemento, raio de 8px | `rounded-md` (`--radius`) |
| Ponto | 14px, com halo de 4px | |
| Anéis do ponto | crescem até 2,4 vezes o ponto e somem | animação `tour-pulse` do tema |
| Balão, largura | 340px, nunca mais que a tela menos 32px | `w-[340px]`, `max-w-[calc(100vw-32px)]` |
| Balão, raio | 12px | `rounded-lg` (Card) |
| Balão, espaço interno | 16px nas laterais e em cima e embaixo | `px-4` e Card `density="compact"` |
| Balão, posição | 12px abaixo do alvo. A borda esquerda do balão fica entre 16px da borda esquerda da tela e 360px antes da borda direita; o topo fica pelo menos 220px acima da base da tela | |
| Balão sem alvo | no centro da tela | |
| Ações | Button `sm` (32px), 8px entre eles | `gap-2` |
| Ícone do X | 16px, com área de toque de 44px abaixo de 768px | `touch-target` |
| Camada | 100, acima de tudo | `--z-tour`; o ponto fica acima do balão com `--z-raised` |

**Espaço vertical do balão:** vale a densidade compacta do Card, com 16px por dentro, como o código pede: 16px em cima e embaixo, 4px entre contagem, título e descrição e 16px antes das ações (decidido em 18/12/2026): o Card do balão usa a densidade `compact`.

**Cores**

| Parte | Token |
|---|---|
| Escurecimento com alvo | `--overlay-scrim` (50% no claro, 65% no escuro) |
| Escurecimento sem alvo | `--overlay-scrim` |
| Ponto | `--primary`, halo `--primary` a 18% |
| Anéis do ponto | `--primary` a 55% |
| Balão | Card `elevated`: fundo `--card`, borda `--border`, sombra `--shadow-priority` |
| Contagem | `--muted-foreground` |
| Título | `--foreground` |
| Descrição | `--muted-foreground` |
| X | `--muted-foreground`; hover `--foreground`; foco 2px em `--ring`, afastado 2px |
| Pular | Button `ghost` |
| Voltar | Button `secondary` |
| Próximo e Concluir | Button `default` (primário) |

**Tipografia**

| Parte | Estilo |
|---|---|
| Contagem | `text-caption` (12/16px, peso 500); no código, `text-xs font-medium` |
| Título | `text-title-4` (16/24px, peso 600); no código, `text-base font-semibold` |
| Descrição | `text-body` (14/20px); no código, `text-sm` |

**Tempos**

| O quê | Valor |
|---|---|
| Entrada do tour | esmaecer em 0,35s (animação `tour-fade-in` do tema) |
| Recorte, ponto e balão indo ao próximo alvo na mesma página | deslizam em `--duration-slower` (500ms), curva `--ease-enter` |
| Pulso do ponto | 2,2s, em repetição, dois anéis com 1,1s de diferença (animação `tour-pulse` do tema). É a única repetição fora de carregamento (decisão 21, decidido em 17/12/2026) |
| Procura do alvo | até 20 tentativas, uma a cada 100ms |
| Espera depois de rolar até o alvo | 250ms |
| Movimento reduzido | sem esmaecer, sem deslizar e sem pulso |

## Conteúdo

- **Título curto**, com o nome da área ou da ação que o passo mostra.
- **Descrição** que diz o que a pessoa faz ali, em uma ou duas frases. O balão tem 340px de largura: o texto precisa ser curto.
- **Contagem** "Passo 2 de 5", sempre.
- **Botões:** "Pular", "Voltar", "Próximo" e, no último passo, "Concluir". O X tem o nome "Fechar tour". O gatilho diz "Tour guiado". Todos os textos podem ser trocados e vêm em pt-BR por padrão.
- Sem caixa alta, sem travessão.
- **No máximo 7 passos** (decidido em 18/12/2026).

## Estados

| Estado | Como fica |
|---|---|
| Passo do meio | Pular, Voltar e Próximo |
| Primeiro passo | Sem Voltar |
| Último passo | Próximo vira Concluir |
| Alvo ainda não montado | O tour procura o alvo por até 2s (20 tentativas de 100ms). Enquanto isso, e se não achar, a tela fica inteira escurecida, sem recorte e sem ponto, e o balão fica no centro |
| Alvo fora da tela | Sem ponto; o recorte e o balão seguem a posição do alvo |
| Fechado | Por Pular, pelo X, por Esc ou por Concluir. O tour acaba e o andamento é apagado |
| Movimento reduzido | Sem animação, só o estado: o balão e o recorte trocam de lugar na hora, o ponto não pulsa |

## Comportamento e teclado

- **Cada passo aponta para um elemento marcado na tela de destino** (o atributo `data-tour` com o nome do passo) e para a página em que ele está.
- **O tour atravessa páginas.** Se o passo está em outra página, o tour vai até ela; por padrão, recarregando a página. Produto com roteador próprio troca de página sem recarregar.
- **O andamento fica guardado no navegador**, com um nome próprio por produto, para sobreviver à troca de página e não se misturar com o tour de outro produto.
- **Passo `content`:** a página rola até o alvo, que fica no centro. **Passo `tab`:** sem rolagem.
- **O alvo não recebe clique durante o tour:** o escurecimento cobre a tela inteira, inclusive o recorte.
- **O escurecimento e o balão ficam por cima da página inteira**, fora do bloco em que o tour foi colocado: um bloco com contenção ou transformação não tira o recorte e o balão do lugar do alvo. Quando a página ou um bloco rola, ou a janela muda de tamanho, o recorte e o balão acompanham o alvo (corrigido em 20/12/2026).
- **O gatilho sempre recomeça do primeiro passo.**
- **O tour só começa pelo gatilho "Tour guiado"**, o primeiro item do menu da conta do Cabeçalho global, fora da Ajuda (decidido em 29/12/2026). Nunca começa sozinho (decidido em 18/12/2026).

**Teclado:**
- **Esc** fecha o tour.
- Tab percorre o X, Pular, Voltar e Próximo, na ordem da tela.
- **Foco ao abrir e ao fechar:** o tour é um painel que abre por cima. Pelos fundamentos (seção 9), o foco vai para dentro do balão ao abrir, o Tab fica preso nele e o foco volta para o gatilho ao fechar.

## Responsivo

- O balão nunca passa da largura da tela menos 32px.
- Abaixo de 640px, o gatilho mostra só o ícone de bússola.
- O balão fica sempre abaixo do alvo, empurrado para dentro da tela quando não cabe.
- Abaixo de 768px, o X e os botões têm área de toque de 44px (decisão 18).

## Acessibilidade

- **O tour é um diálogo modal** (`role="dialog"`, `aria-modal="true"`), com nome acessível: o título do passo (`aria-labelledby`).
- **O passo novo é anunciado** quando muda (`aria-live="polite"`): contagem, título e descrição. A região que anuncia tem só esses três textos; os botões ficam fora dela e não são lidos a cada passo (corrigido em 20/12/2026).
- O ponto e os anéis ficam escondidos do leitor de tela (`aria-hidden`).
- O X tem nome acessível ("Fechar tour").
- O gatilho só com ícone (abaixo de 640px) tem Tooltip, e o nome acessível sai dele (decisão 2).
- **Movimento reduzido** (sistema ou painel de acessibilidade, `data-a11y-motion="reduce"`): sem esmaecer, sem deslizar, sem pulso e com rolagem sem suavizar (decisão 21).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Passos curtos, um elemento por passo | Um balão explicando a tela inteira |
| Marcar o alvo na própria tela de destino | Apontar para um elemento que só existe às vezes |
| Pular sempre à mão, em todo passo | Tour que só fecha no último passo |
| Voltar antes, Próximo à direita | Próximo à esquerda do Voltar |
| Tooltip para a dica de um botão | Tour de um passo só |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/tour.tsx`. Exporta `TourTrigger` (o gatilho), `TourOverlay` (escurecimento, ponto e balão), `DEFAULT_TOUR_LABELS` e os tipos `TourStep` e `TourLabels`. Composição própria sobre `Button` e `Card`.

| Componente | Props |
|---|---|
| `TourTrigger` | `steps`, `storageKey` (obrigatório), `onNavigate`, `children` (o texto), `labels.trigger` (padrão "Tour guiado") e as do `Button` (padrão `variant="secondary"`, `size="sm"`) |
| `TourOverlay` | `steps`, `storageKey` (obrigatório), `onNavigate`, `labels` (parcial) |

| `TourStep` | O quê |
|---|---|
| `path` | a página do passo |
| `anchor` | o valor do `data-tour` do alvo |
| `title`, `description` | os textos do balão |
| `variant` | `content` (padrão) ou `tab` |

`labels` (7 textos): `progress(atual, total)` ("Passo 2 de 5"), `skip` ("Pular"), `back` ("Voltar"), `next` ("Próximo"), `finish` ("Concluir"), `close` ("Fechar tour") e `trigger` ("Tour guiado").

```tsx
const PASSOS: TourStep[] = [
  { path: "/", anchor: "menu", title: "Menu do produto", description: "Os domínios e as telas de cada um.", variant: "tab" },
  { path: "/chamados", anchor: "fila", title: "Fila de chamados", description: "Os chamados abertos para você." },
]

<TourTrigger steps={PASSOS} storageKey="itsm-tour" onNavigate={navigate} />
<TourOverlay steps={PASSOS} storageKey="itsm-tour" onNavigate={navigate} />
```

Renderize os dois em toda página que participa do tour, com a mesma lista de passos e o mesmo `storageKey`.

O que o React já faz sozinho:
- Guarda `<storageKey>-ativo` e `<storageKey>-passo` no `localStorage`; sem `onNavigate`, troca de página com `window.location.href`.
- Procura o alvo (20 tentativas de 100ms), rola até ele no passo `content` e calcula o recorte, o ponto e a posição do balão.
- Renderiza o escurecimento, o ponto e o balão num portal no `document.body` (`createPortal`), para um ancestral com `contain` ou `transform` não deslocar o `fixed`; remede o alvo no `scroll` (de qualquer contêiner) e no `resize` (corrigido em 20/12/2026).
- Fecha com Esc; esconde o ponto quando o alvo está fora da tela.
- Leva o foco ao balão ao abrir, prende o Tab nele e devolve o foco ao fechar (a quem tinha o foco ou ao gatilho, marcado com `data-tour-trigger`).
- Dá ao diálogo o nome do título do passo (`aria-labelledby`) e a descrição (`aria-describedby`).
- Abaixo de 640px, o gatilho fica só com o ícone, com o texto no Tooltip e no nome acessível.
- Rola sem suavizar com movimento reduzido (sistema ou painel).
- `motion-reduce:` nas transições, no esmaecer e no pulso; o painel de acessibilidade para as animações de CSS pelo `accessibility.css`.

## O que muda no código

Nada pendente.
