# Stepper

**Para que serve:** mostrar as etapas de um fluxo em ordem (cadastro, configuração, onboarding), qual a pessoa está fazendo agora e quais já terminou.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Fluxo com etapas em sequência, em que a ordem importa (padrão Wizard / Stepper) | As seções não dependem de ordem → **Tabs** (padrão Wizard / Stepper) |
| Processo de configuração com muitos campos, onboarding, contratação ou pedido | Fluxo simples, de 1 ou 2 etapas → formulário comum, numa página só |
| A pessoa precisa ver o caminho inteiro e onde está | Mostrar quanto de uma operação já foi feito (envio, importação) → **Progress** |
| | Apresentar o produto passo a passo, sobre a tela real → **Tour** |
| | Mostrar o histórico de um registro (o que já aconteceu, com data) → **Timeline** |
| | Ir para outra página → **Link** ou o menu do Cabeçalho global |

**Parecidos:** padrão Wizard / Stepper em `ds-patterns.md`.

## Variantes e tamanhos

**Orientação**

| Orientação | Identificador | Quando usar |
|---|---|---|
| Horizontal | `horizontal` (padrão) | Acima do conteúdo da etapa, numa página ou num Dialog largo |
| Vertical | `vertical` | Ao lado do conteúdo, quando as etapas têm descrição ou são muitas para a largura |

**Rótulos**

| Forma | Identificador | Quando usar |
|---|---|---|
| Com rótulos | `with-labels` (padrão) | Quase sempre |
| Só ícones | `icons-only` | Sai do DS: o padrão Wizard pede o nome de cada etapa à vista (decidido em 18/12/2026). Continua funcionando no código até a próxima versão maior (regra de saída do @cit); não use em tela nova |

**Tamanho:** um só. O círculo da etapa tem 32px.

## Especificação

**Anatomia**

1. **Lista de etapas:** a sequência inteira, em ordem.
2. **Etapa:** o círculo e o texto.
3. **Círculo:** o número da etapa, o ícone dela, o check (concluída) ou o X (erro).
4. **Rótulo:** o nome da etapa.
5. **Descrição** (opcional): uma linha embaixo do rótulo.
6. **Conector:** a linha entre duas etapas.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Círculo | 32px, redondo, borda de 1px | `size-8`, `rounded-full`, `border` |
| Ícone, check e X no círculo | 16px | `size-4` |
| Anel da etapa atual | 4px em volta do círculo | `ring-4` |
| Espaço entre círculo e texto | 8px | `gap-2` |
| Espaço entre rótulo e descrição | 4px | `mt-1` |
| Conector, horizontal | 1px de espessura, ocupa o espaço que sobra, 8px de cada lado | `h-px`, `flex-1`, `mx-2` |
| Conector, vertical | 1px de largura, 4px acima e abaixo | `w-px`, `my-1` |
| Espaço embaixo do texto, vertical | 32px até a próxima etapa | `pb-8` |
| Área de toque da etapa clicável | 44px abaixo de 768px | `touch-target` |

**Cores por estado**

| Estado | Círculo: fundo | Círculo: borda | Círculo: conteúdo | Rótulo |
|---|---|---|---|---|
| Não iniciada | `--background` | `--border` | número em `--muted-foreground` | `--muted-foreground`, peso 500 |
| Atual | `--primary`, com anel de `--primary` a 10% | `--primary` | `--primary-foreground` | `--foreground`, peso 600 |
| Concluída | `--primary` | `--primary` | check em `--primary-foreground` | `--foreground`, peso 500 |
| Erro | `--destructive` | `--destructive` | X em `--destructive-foreground` | `--destructive-ink`, peso 500 (decisão 6) |
| Desabilitada | `--disabled-fill` | `--disabled-fill` | `--disabled-text` | `--disabled-text` (decisão 18) |
| Foco (etapa clicável) | | | | contorno de 2px em `--ring`, afastado 2px (`--focus-ring-width`, `--focus-ring-offset`) |

| Parte | Token |
|---|---|
| Descrição | `--muted-foreground` (desabilitada, `--disabled-text`) |
| Conector depois de uma etapa concluída | `--primary` |
| Conector antes da etapa atual em diante | `--border` |

**Tipografia**

- Número no círculo em `text-label` (14/20px, peso 500); no código, `text-sm font-medium`.
- Rótulo em `text-label` (14/20px), no peso da tabela acima.
- Descrição em `text-body` (14/20px, peso 400); no código, `text-sm`.

## Conteúdo

- **Rótulo da etapa: substantivo curto**, uma ou duas palavras: "Dados", "Endereço", "Revisão". Primeira letra maiúscula, o resto minúsculo.
- **Descrição** opcional, de uma linha, para dizer o que a etapa pede.
- **Etapa opcional é dita no texto** ("Anexos, opcional" na descrição) (padrão Wizard).
- **Todas as etapas à vista**, do começo ao fim. Nunca esconda as próximas (padrão Wizard).
- **Progresso claro**, "Etapa 2 de 4" (padrão Wizard): o Stepper mostra isso pela posição; em tela estreita, ver Responsivo.
- **De 3 a 7 etapas.** Com mais, o fluxo se divide (decidido em 18/12/2026). Fluxo de 1 ou 2 etapas não é Stepper (padrão Wizard).

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Não iniciada | Círculo vazado com o número, rótulo apagado | Etapas depois da atual |
| Atual | Círculo cheio com o número e um anel em volta; rótulo mais forte | A etapa que a pessoa está fazendo |
| Concluída | Círculo cheio com check | Etapas antes da atual |
| Erro | Círculo vermelho com X, rótulo vermelho | Uma etapa tem dado inválido que a pessoa precisa corrigir |
| Desabilitada | Círculo e texto em cinza de desabilitado, sem opacidade (decisão 18). Nunca clicável | A etapa depende de um pré-requisito que ainda não foi cumprido |
| Stepper inteiro desabilitado | Todas as etapas como desabilitadas, sem interação | O fluxo está bloqueado |

## Comportamento e teclado

**O fluxo** (padrão Wizard / Stepper):
- O Stepper fica à vista durante todo o fluxo, acima (ou ao lado) do conteúdo da etapa.
- **Valide cada etapa antes de avançar.** O erro aparece na etapa, não fica para o fim.
- **A pessoa volta para etapas anteriores sem perder o que digitou.**
- Em fluxo longo, permita salvar rascunho. Ao cancelar, confirme antes de descartar o rascunho.
- Quando há, a última etapa é a revisão, antes de confirmar.

**Os botões do fluxo** ficam embaixo do conteúdo da etapa, numa fila: Cancelar (Link) e Voltar (Secundário) antes, e **Avançar (Primário) por último, à direita**. Avançar habilita depois que a etapa é válida. Na última etapa, o principal diz a ação final com verbo ("Criar contrato"), nunca só "Concluir" (ficha do Button). Na primeira etapa, sem Voltar.

**Etapas clicáveis:**
- Só as etapas já alcançadas (as concluídas e a atual) podem ser clicadas, para voltar. As futuras nunca: não se pula etapa.
- Etapa desabilitada nunca é clicável.
- **Fluxo não linear** (a pessoa escolhe a ordem das etapas) não entra agora: o Stepper só deixa voltar a etapas já feitas (decidido em 18/12/2026).

**Teclado:** cada etapa clicável é um botão. Tab passa por elas na ordem; Enter ou Espaço vão para a etapa. Etapa que não é clicável não recebe foco.

## Responsivo

- O horizontal encolhe os textos na largura disponível; o vertical não muda.
- **Em tela estreita** (abaixo de 768px), o horizontal mostra só os círculos, com "Etapa 2 de 4" e o nome da atual, como pede o padrão Wizard (decidido em 18/12/2026).
- A etapa clicável tem área de toque de 44px no celular, por dentro, sem mudar o desenho (decisão 18).

## Acessibilidade

- **Lista ordenada** (`ol` com `li`): o leitor de tela ouve quantas etapas são e em qual está.
- **A etapa atual tem** `aria-current="step"`.
- **O estado de cada etapa em texto**, não só pela cor e pelo ícone. O leitor de tela ouve "concluída", "atual", "com erro" e "pendente" (decidido em 18/12/2026).
- Na forma só ícones, que sai do DS, o nome da etapa continua sendo lido: o rótulo vira o nome acessível do círculo.
- Ícone, check e X são decorativos; o sentido vem do texto.
- **Etapa clicável:** o botão do círculo leva o nome e o estado do texto da etapa ("Dados, concluída"), e esse texto sai da leitura corrida, para não ser lido duas vezes (corrigido em 20/12/2026).
- Depois de Enter numa etapa clicável, o foco continua no botão dela (corrigido em 20/12/2026).
- Foco sempre visível nas etapas clicáveis (decisão 18).

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Todas as etapas à vista, do começo ao fim | Mostrar só a etapa atual, sem o caminho |
| Validar a etapa antes de Avançar | Deixar todos os erros para o fim |
| Voltar mantendo o que foi digitado | Voltar e apagar a etapa |
| Rótulo "Endereço" | Rótulo "Preencha o seu endereço completo" |
| Cancelar e Voltar antes, Avançar à direita | Avançar à esquerda do Voltar |
| Stepper num fluxo de 4 etapas | Stepper num formulário de 2 campos |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/stepper.tsx`. Exporta `Stepper`, `DEFAULT_STEPPER_LABELS` e os tipos `StepItem` e `StepperLabels`. Composição própria, sem base no shadcn.

| Prop | Parte da regra |
|---|---|
| `steps` | a lista de etapas (`StepItem`: `label`, `description`, `icon` do Lucide, `disabled`) |
| `currentStep` | o índice da etapa atual; antes dela, concluídas; depois, não iniciadas |
| `errorStep` | o índice da etapa com erro |
| `orientation` | `horizontal` (padrão) ou `vertical` |
| `hideLabels` | a forma só ícones. `@deprecated`: sai do DS, continua funcionando até a próxima versão maior |
| `onStepClick` | torna clicáveis as etapas já alcançadas (índice menor ou igual ao atual) |
| `disabled` | desabilita o Stepper inteiro |
| `labels` | textos, parcial: `status` (estado lido: "concluída", "atual", "com erro", "pendente") e `progress(atual, total)` ("Etapa 2 de 4") |

```tsx
<Stepper
  steps={[
    { label: "Dados" },
    { label: "Endereço" },
    { label: "Anexos", description: "Opcional" },
    { label: "Revisão" },
  ]}
  currentStep={1}
  onStepClick={irParaEtapa}
/>
```

O que o React já faz sozinho:
- Calcula o estado de cada etapa pelo `currentStep` e pelo `errorStep`.
- Só torna botão as etapas alcançadas e não desabilitadas, com `touch-target` e `focus-visible:focus-ring`.
- Põe `aria-current="step"` na atual e esconde os ícones do leitor de tela.
- Diz o estado de cada etapa em texto, depois do nome (no botão, no `aria-label`; na forma só ícones, num texto escondido ao lado do círculo).
- No horizontal, o conector fica dentro do `li` (lista válida).
- Abaixo de 768px, o horizontal esconde os textos da tela (seguem lidos) e mostra embaixo "Etapa 2 de 4" e o nome da atual.
- Transição de cor do círculo em `--duration-fast`.
- Os botões do fluxo (Cancelar, Voltar, Avançar) não fazem parte do componente: são o Button, montados por quem usa.

## O que muda no código

Nada pendente.
