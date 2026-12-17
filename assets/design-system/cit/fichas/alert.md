# Alert

**Para que serve:** mostrar na página ou na seção uma condição que continua valendo, como um aviso, um erro ao carregar ou a falta de permissão, sem bloquear o fluxo.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A condição continua valendo enquanto a pessoa está na tela | É o resultado de uma ação que acabou de acontecer (salvo, enviado, ou falhou por servidor ou rede) → **Toast** (Guia 8) |
| A pessoa precisa saber disso para seguir: configuração faltando, prazo vencendo, dados que não carregaram | O erro é de um campo do formulário → **mensagem do campo** (Guia 8) |
| Um erro precisa ser corrigido e não pode sumir sozinho, como vários campos inválidos ao salvar (Guia 8, "Falha ao salvar") | A pessoa precisa decidir antes de seguir, e a ação é destrutiva ou irreversível → **Alert Dialog** (Guia 3) |
| Falta permissão para uma parte da página | A tela inteira está sem conteúdo ou sem acesso → **estado vazio ou de erro** da página |
| | É uma dica sobre um elemento → **Tooltip** (Guia 3) |

**Parecidos:** Guias 8 (feedback) e 3 (sobreposições).

## Variantes

| Variante | Identificador | Quando usar |
|---|---|---|
| Informação | `info` (padrão) | Contexto útil que não pede ação: "Os dados são atualizados a cada hora" |
| Sucesso | `success` | Um estado bom que continua valendo: "Integração ativa". Para o resultado de uma ação, use Toast |
| Atenção | `warning` | Algo pode dar errado se a pessoa não agir: prazo perto do fim, configuração incompleta |
| Erro | `destructive` | Algo deu errado e continua errado: falha ao carregar, sem permissão, integração fora do ar |

**Cor de erro:** o nome é `destructive` (decisão 5). `error` ainda é aceito como sinônimo obsoleto, até sair. No Toast, o erro sai por `toast.error()`, que é o nome da função da biblioteca do Toast e usa a mesma cor `destructive`: não é outra variante.

Cada variante tem o próprio ícone, que dá o sinal junto com a cor: `info` (círculo com i), `success` (círculo com check), `warning` (triângulo), `destructive` (círculo com x). **O ícone é obrigatório**, de 20px: a cor nunca é o único sinal (decisão da UX, 2026-11-26). O ícone pode ser trocado por outro do mesmo sentido, nunca tirado: um ícone vazio cai no ícone da variante.

## Tamanhos

Um tamanho só. O Alert ocupa a largura do contêiner onde está.

## Especificação

**Anatomia**

1. Contêiner: caixa com borda e fundo tingido, na largura do contêiner pai.
2. Ícone da variante (obrigatório).
3. Conteúdo: título e descrição, empilhados.
4. Ação (opcional): um botão ou link.
5. Fechar (opcional): botão só com ícone X.

**Medidas**

| Medida | Valor | Origem |
|---|---|---|
| Altura | Pelo conteúdo, sem altura fixa | |
| Padding | 16px | `p-4` |
| Espaço entre ícone, conteúdo, ação e fechar | 8px | `gap-2` |
| Espaço entre título e descrição | 4px | `gap-1` |
| Raio | 8px | `rounded-md` (`--radius-md` = `--radius`) |
| Borda | 1px | `border` |
| Ícone da variante | 20px | `size-5` |
| Fechar | botão Fantasma `icon-sm` (32px), ícone X de 16px | Button |
| Alinhamento | ícone, conteúdo e ações alinhados ao topo | `items-start` |

**Cores por variante**

| Variante | Fundo | Borda | Ícone |
|---|---|---|---|
| `info` | `--info` a 10% | `--info` a 30% | `--info` |
| `success` | `--success` a 10% | `--success` a 30% | `--success` |
| `warning` | `--warning` a 10% | `--warning` a 40% | `--warning` |
| `destructive` | `--destructive` a 10% | `--destructive` a 30% | `--destructive` |

Em todas as variantes, o título fica em `--foreground` e a descrição em `--muted-foreground`. Texto que precisar da cor de status usa o token `-ink` (`--destructive-ink`, `--success-ink`, `--warning-ink`, `--info-ink`).

**Tipografia**

- Título: 14px, peso 500 (`text-sm font-medium`, o mesmo que `text-label`).
- Descrição: `text-body` (14px), com parágrafos em linha relaxada (`leading-relaxed`).

## Conteúdo

O Alert tem cinco partes, nesta ordem: ícone (obrigatório), título, descrição, ação e fechar, estes quatro opcionais.

- **Título** diz o que acontece, em uma linha: "Integração com o e-mail fora do ar". Não "Atenção!" nem "Erro".
- **Descrição** diz o que fazer ou o que isso afeta: "Os chamados por e-mail não estão sendo abertos. Verifique a conta em Configurações."
- **Erro sempre com o próximo passo.** Diga o que aconteceu, em linguagem clara, e o que a pessoa pode fazer. Código de erro, se precisar, vai como informação secundária no fim da descrição.
- **Ação** é um botão ou link para resolver: "Tentar novamente", "Ir para Configurações". Uma ação só, com verbo.
- **Título sozinho** quando a frase cabe em uma linha e não precisa de explicação. **Descrição sozinha** quando o título só repetiria a variante.
- **Comprimento:** até três linhas de descrição. Se passa disso, o conteúdo é de outra superfície.
- **Cor do texto:** título em `foreground` e descrição em `muted-foreground`, nunca na cor da variante. A cor da variante fica no ícone, na borda e no fundo. Se algum texto precisar da cor de status, ele vai na cor `-ink` (decisão 6).
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Perto do que ele afeta.** Alert da página inteira fica no topo do conteúdo, abaixo do cabeçalho da página. Alert de uma seção fica no topo da seção.
- **Dentro de formulário**, no topo do formulário, para um erro que vale para o formulário todo (o envio falhou e os dados continuam na tela). Erro de um campo fica no campo.
- **Um por área.** Vários avisos na mesma área viram um Alert com lista na descrição, com a variante do mais grave.
- Não use Alert dentro de linha de tabela nem dentro de card pequeno: lá cabe um Badge ou um ícone com tooltip.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Visível | Fundo da variante a 10%, borda da variante a 30% (40% no `warning`), ícone na cor da variante | A condição vale |
| Fechado | Sai da tela | A pessoa clicou em fechar, ou a condição mudou |

**Quem fecha.** O Alert fica até a condição mudar (Guia 8). O botão de fechar só aparece quando a tela oferece o fechamento. Só ponha fechar em `info` e `success`: `warning` e erro ficam até a condição mudar. Quando a pessoa fecha, o Alert não volta na mesma sessão, a menos que a condição mude.

## Comportamento

- Aparece no lugar, sem animação e sem empurrar o foco para ele.
- **Não some sozinho.** Some quando a condição deixa de valer (os dados carregaram, a permissão foi dada) ou quando a pessoa fecha.
- **Fechar:** botão só com ícone (X), Fantasma, tamanho `icon-sm`, com tooltip "Fechar" (o texto pode ser trocado).
- **Teclado:** Tab chega na ação e no fechar, nesta ordem. O Alert em si não recebe foco.

## Responsivo

- No celular, o Alert ocupa a largura toda e o texto quebra em várias linhas.
- A ação fica à direita do texto no código. No celular, com texto longo, ela aperta o conteúdo: a ação deve descer para baixo do texto abaixo de 768.

## Acessibilidade

- **O leitor de tela anuncia conforme a gravidade.** `warning` e erro usam `role="alert"`, que interrompe a fala. `info` e `success` usam `role="status"`, que espera a fala terminar. O papel pode ser trocado por quem usa o Alert.
- Um Alert que já está na página quando ela carrega não precisa interromper: nesse caso, até o erro pode usar `role="status"`.
- **Cor nunca é o único sinal:** o ícone vem sempre junto.
- O botão de fechar tem nome acessível ("Fechar"), que vem do tooltip.
- Contraste: título e descrição em cores neutras garantem AA sobre o fundo tingido.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Alert de erro "Não foi possível carregar os chamados" com "Tentar novamente" | Toast para um erro que a pessoa precisa resolver |
| Toast "Chamado salvo" depois de salvar | Alert de sucesso para o resultado de uma ação |
| Erro do campo embaixo do campo | Alert no topo para "E-mail inválido" |
| Título que diz o que aconteceu | Título "Atenção!" ou "Erro" |
| Um Alert com os três avisos em lista | Três Alerts empilhados na mesma área |
| Erro que fica até a condição mudar | Botão de fechar num erro que continua valendo |
| Texto em `foreground` e `muted-foreground` | Texto vermelho ou amarelo sobre o fundo tingido |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/alert.tsx`. Exporta `Alert`, `AlertTitle` e `AlertDescription`.

| Prop | Parte da regra |
|---|---|
| `variant` | `info` (padrão), `success`, `warning`, `destructive`; `error` é sinônimo `@deprecated` de `destructive` |
| `icon` | troca o ícone da variante. O tipo não aceita `icon={null}` nem `false`, e um valor vazio (`null`, `false`, `""`) cai no ícone da variante |
| `action` | a ação, renderizada à direita do conteúdo |
| `onDismiss` | quando passada, mostra o botão de fechar |
| `dismissLabel` | o tooltip e o nome acessível do fechar (padrão "Fechar") |
| `role` | troca o `role` que vem da variante |

- O título é `AlertTitle` (`font-medium text-foreground`) e a descrição é `AlertDescription` (`text-sm text-muted-foreground`).
- O contêiner usa flex (`relative flex w-full items-start gap-2 rounded-md border p-4 text-sm`), não o grid do shadcn. O fechar é um `<Button variant="ghost" size="icon-sm">` com `className="-my-1"` para não aumentar a altura.

```tsx
<Alert variant="destructive" action={<Button variant="secondary" size="sm">Tentar novamente</Button>}>
  <AlertTitle>Não foi possível carregar os chamados</AlertTitle>
  <AlertDescription>Verifique a conexão e tente de novo.</AlertDescription>
</Alert>

<Alert variant="info" onDismiss={() => setVisivel(false)}>
  <AlertDescription>Os dados são atualizados a cada hora.</AlertDescription>
</Alert>
```

## O que muda no código

Diferenças entre esta ficha, o código atual e a documentação antiga:
- A documentação antiga não diz quem pode ser fechado. Se a regra "só `info` e `success` fecham" for validada, o tipo pode impedir `onDismiss` em `warning` e `destructive`. *Decidido em 17/12/2026: só o informativo e o de sucesso podem ser fechados.*
- A ação fica à direita do texto em qualquer largura. Levar para baixo do texto no celular, se validado. *Decidido em 17/12/2026: abaixo de 768px, a ação vai para baixo do texto.*
