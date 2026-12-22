# Alert Dialog

**Para que serve:** pedir a confirmação da pessoa antes de uma ação destrutiva ou irreversível, como excluir, cancelar ou encerrar, interrompendo a tela até ela decidir.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A ação apaga algo ou não pode ser desfeita (excluir, cancelar, encerrar) | A ação é simples e reversível (salvar rascunho, adicionar item) → só o **Button**, sem confirmação |
| A ação afeta muitos registros de uma vez | Já existe "desfazer" → **Toast** com a ação de desfazer |
| Há risco de clique por engano numa ação grave | É preciso preencher campos ou fazer uma tarefa curta → **Dialog** (Guia 3) |
| A confirmação destrutiva nasce dentro de um Dialog ou de um Sheet | É só informar algo, sem decisão → **Alert** ou **Toast** (Guia 8) |

**Parecidos:** Guias 3 (sobreposições) e 8 (carregamento no botão).

### Alert Dialog ou Dialog?

| | Alert Dialog | Dialog |
|---|---|---|
| Para | Confirmar uma ação destrutiva ou irreversível | Uma tarefa curta com foco total |
| Conteúdo | Pergunta, consequência e dois botões | Formulário, detalhe, conteúdo |
| Fecha clicando fora | Não | Sim |
| X no canto | Não tem | Tem |
| Tamanhos | `sm` e padrão | `sm`, padrão, `lg` e `fullscreen` |

## Variantes

O Alert Dialog não tem variante própria. O tipo vem da variante do botão de confirmação:

| Variante | Identificador (do botão de confirmação) | Quando usar |
|---|---|---|
| Perigo | `destructive` | Excluir, remover, apagar: a ação destrói algo |
| Padrão | `default` (padrão) | Ação irreversível que não destrói: encerrar chamado, publicar, enviar para aprovação sem volta |

O Cancelar é sempre o Secundário (`secondary`, o padrão).

**Com ícone** (mídia) é um formato, não uma variante: um círculo com o ícone acima do título, e tudo centralizado. **Só em ação irreversível**, com ícone de alerta na cor de perigo. Sem ícone em qualquer outra confirmação (decisão da UX, 2026-11-26).

## Tamanhos

| Tamanho | Largura | Identificador | Quando usar |
|---|---|---|---|
| Pequeno | De 320 a 448, conforme o texto | `sm` (padrão) | Pergunta e descrição curtas. Os dois botões dividem a largura em duas colunas iguais |
| Médio | Até 512 | `default` | Descrição com mais de uma frase, ou com a lista do que será afetado |

**Padrão do DS:** `sm` para confirmação simples (título, descrição curta e dois botões); o tamanho padrão quando a janela lista os itens afetados ou tem texto mais longo (decisão da UX, 2026-11-26).

## Especificação

**Anatomia**

1. Fundo da tela escurecido.
2. Painel: centralizado, com borda, raio e sombra.
3. Mídia (opcional, só em ação irreversível): círculo com o ícone, acima do título.
4. Título.
5. Descrição.
6. Rodapé: Cancelar e o botão de confirmação.

**Medidas por tamanho**

| Identificador | Largura | Origem no código |
|---|---|---|
| `sm` | a do conteúdo, de no mínimo 320px e no máximo 448px (ou a tela menos 32px, se for menor). Era 384px até 22/12/2026, e "Continuar editando" quebrava em duas linhas | `w-fit min-w-80 max-w-[min(28rem,calc(100%-2rem))]` |
| `default` | até 512px a partir de 640px de tela; abaixo, a tela menos 32px | `sm:max-w-lg`, `max-w-[calc(100%-2rem)]` |

Altura máxima: nenhuma; o diálogo cresce com o conteúdo, porque o código não limita a altura (decidido em 21/12/2026).

| Parte | Medida | Origem no código |
|---|---|---|
| Painel | padding de 24px; 16px entre cabeçalho, corpo e rodapé; borda de 1px; raio 12px (decisão 8) | `p-6`, `gap-4`, `border`, `rounded-lg` (`--radius` mais 4px) |
| Cabeçalho | 8px entre título e descrição; centralizado; no `default` sem mídia, alinhado ao início a partir de 640px | `gap-2`, `text-center`, `sm:text-start` |
| Mídia | círculo de 48px, ícone de 24px, 8px abaixo dele | `size-12 rounded-full`, `size-6`, `mb-2` |
| Rodapé, `default` | 16px entre os botões; empilhados abaixo de 640px, com a confirmação em cima e primeiro no Tab; em fila à direita a partir de 640px | `gap-4`, `flex-col sm:flex-row sm:justify-end` |
| Rodapé, `sm` | duas colunas iguais em qualquer largura, 16px entre elas | `grid-cols-[repeat(2,minmax(min-content,1fr))]`, `gap-4` |
| Botões | os do Button no tamanho `default` (40px) | `size="default"` |

**Cores**

| Parte | Fundo | Texto | Borda |
|---|---|---|---|
| Fundo da tela | `--overlay-scrim` (preto a 50% no claro, a 65% no escuro) | não se aplica | não se aplica |
| Painel | `--background`; sombra `--shadow-modal` | herdado | `--border` |
| Título | não se aplica | `--foreground` | não se aplica |
| Descrição | não se aplica | `--muted-foreground` | não se aplica |
| Mídia | `--muted` | `--foreground` (o ícone de alerta vem na cor de perigo, `--destructive`) | não se aplica |
| Confirmação | as do Button `destructive` ou `default` | idem | idem |
| Cancelar | as do Button `secondary` | idem | idem |

**Tipografia:** título em `text-title-3` (18/28px, peso 600); descrição em `text-body` (14/20px, peso 400).

**Movimento e camada:** camada `--z-overlay`; aparece e sai em `--duration-base` (200ms), com `--ease-enter` na entrada e `--ease-exit` na saída; o painel esmaece com leve zoom (95%).

## Conteúdo

- **Título como pergunta ou como a ação:** "Excluir o chamado 4521?" ou "Excluir chamado". Nunca "Atenção!", "Tem certeza?" ou "Confirmação".
- **Diga o objeto.** O título ou a descrição dizem o que será afetado, pelo nome: "Excluir a oferta Suporte remoto?".
- **Descrição com a consequência exata:** o que acontece e se dá para voltar. "O chamado e os 3 anexos serão apagados. Esta ação não pode ser desfeita."
- **Efeito em outros registros:** diga quantos. "As 12 tarefas ligadas a ele também serão excluídas."
- **Botão de confirmação com o verbo da ação**, o mesmo do título: "Excluir", "Excluir chamado", "Encerrar". Nunca "Sim", "OK" ou "Confirmar".
- **Cancelar** se chama "Cancelar". Não "Não" nem "Voltar".
- **Alto impacto:** pedir que a pessoa digite o nome do item para liberar o botão de confirmação **só quando a exclusão é irreversível e em massa, ou leva junto itens dependentes (em cascata)** (decisão da UX, 2026-11-26).
- Sem campos além desse. Se a confirmação precisa de um motivo ou de uma escolha, é um Dialog.
- Primeira letra maiúscula, o resto minúsculo. Sem caixa alta e sem travessão.

## Posição

- **Centralizado na tela**, sobre um fundo escuro a 50%.
- **Botões: Cancelar antes, confirmação por último, à direita.** Em Perigo, a confirmação é `destructive`. O DS tem um **rodapé pronto**, que já monta os dois nessa ordem: quem monta só diz o rótulo da ação e a variante, e o Cancelar já vem com o rótulo "Cancelar" (decidido em 18/12/2026). Use o rodapé pronto sempre que a confirmação tem só esses dois botões.
- **Um overlay por vez.** O Alert Dialog nunca fica empilhado sobre um Dialog.
- **Dentro de um Dialog:** a confirmação destrutiva é sempre um Alert Dialog que **substitui** o Dialog (troca): o Dialog fecha e o Alert Dialog abre no lugar. Nunca empilhado, e nunca resolvida dentro do próprio Dialog. Ao cancelar, o Dialog volta como estava, com os dados preenchidos.
- **Dentro de um Sheet:** é a única exceção. O Sheet pode abrir o Alert Dialog por cima e continua aberto embaixo.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Aberto | Painel com título, descrição e botões; o fundo da tela escurece e não recebe clique | Depois que a pessoa aciona a ação |
| Carregando | O botão de confirmação mostra o anel e não aceita outro clique; Cancelar continua ativo | A confirmação chamou o servidor (ver "Carregamento") |
| Erro | O Alert Dialog continua aberto, o botão volta ao rótulo e a mensagem de erro aparece no corpo | O servidor recusou ou falhou |
| Fechado | Sai com fade e leve zoom | Cancelou, apertou Esc ou a ação deu certo |

## Carregamento

Toda confirmação que chama o servidor mostra carregamento no botão de confirmação. Regra completa no Guia 8, "Carregamento no botão":

- O botão de confirmação mostra o anel e mantém o rótulo ("Excluir"); o leitor de tela ouve o mesmo nome, marcado como ocupado.
- O Cancelar continua ativo. Se a pessoa cancelar durante o envio, o Alert Dialog fecha e o envio segue, ou é cancelado se o servidor permitir.
- **No sucesso:** check no botão, o Alert Dialog fecha e aparece o toast ("Chamado excluído").
- **No erro:** o botão volta ao rótulo e o Alert Dialog continua aberto, com a mensagem de erro.
- Quando a confirmação chama o servidor, o botão não fecha a janela sozinho: o clique só avisa a tela, que liga o carregamento durante o envio e fecha no sucesso.

## Comportamento

- **Foco inicial no Cancelar**, que é o caminho mais seguro. O painel já faz isso, seja qual for a ordem dos botões.
- **Teclado:** Tab circula só dentro do Alert Dialog. Enter e Espaço acionam o botão com foco.
- **Esc fecha**, como Cancelar.
- **Não fecha clicando fora.** A pessoa precisa escolher um dos botões ou apertar Esc.
- **Sem X no canto.** Cancelar é a saída.
- Ao fechar, o foco volta para o elemento que abriu o Alert Dialog. Se esse elemento sumiu (o item foi excluído), o foco vai para o próximo item da lista ou para o título da área.
- A rolagem da página fica travada enquanto está aberto.

## Responsivo

- No celular, o painel ocupa a largura toda menos 16px de cada lado.
- **Tamanho padrão no celular:** os botões ficam empilhados, com largura toda e a confirmação **em cima**. Empilhados, o Tab segue a tela: passa primeiro pela confirmação, em cima, e depois pelo Cancelar (decidido em 21/12/2026). O título e a descrição ficam centralizados.
- **Tamanho `sm`:** os dois botões ficam lado a lado em qualquer largura, Cancelar à esquerda e confirmação à direita.
- Área de toque de no mínimo 44px nos botões.

## Acessibilidade

- O título é o nome do Alert Dialog, e a descrição é a sua descrição, para o leitor de tela. Os dois são obrigatórios.
- O foco fica preso dentro dele enquanto está aberto e volta ao gatilho ao fechar.
- O ícone (mídia) é decorativo: o tipo fica dito no título e no botão, nunca só na cor do ícone.
- Foco sempre visível nos botões.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Excluir o chamado 4521?" | "Tem certeza?" |
| Cancelar, depois "Excluir" (Perigo), alinhados à direita | "Excluir" à esquerda de Cancelar |
| "Excluir" no botão | "Sim" ou "OK" no botão |
| Descrição que diz que não dá para desfazer | Descrição que repete o título |
| No Dialog, trocar pelo Alert Dialog | Alert Dialog empilhado sobre o Dialog, ou "Tem certeza?" escrito dentro do Dialog |
| No Sheet, abrir o Alert Dialog por cima | Fechar o Sheet e perder o que estava nele |
| Erro do servidor com o Alert Dialog ainda aberto | Fechar e mostrar só um toast de erro |
| Confirmar só o que é destrutivo ou irreversível | Confirmar salvar rascunho |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/alert-dialog.tsx`.

| Peça da ficha | Componente e props |
|---|---|
| Painel e tamanho | `AlertDialogContent` com `size` (`sm`, o padrão, ou `default`); já põe o foco inicial no Cancelar |
| Mídia | `AlertDialogMedia` |
| Cabeçalho | `AlertDialogHeader`, com `AlertDialogTitle` e `AlertDialogDescription` |
| Rodapé | `AlertDialogFooter`. **Rodapé pronto** (decidido em 18/12/2026): com `actionLabel`, ele mesmo monta o `AlertDialogCancel` e depois o `AlertDialogAction`; os filhos não entram. Props: `actionLabel`, `cancelLabel` (padrão "Cancelar"), `actionVariant` (padrão `default`), `onAction`, `actionLoading`, `closeOnAction` (padrão `true`), `actionProps` e `cancelProps`. Sem `actionLabel`, a ordem fica com quem monta |
| Confirmação | `AlertDialogAction` com `variant` (padrão `default`) e `loading` |
| Cancelar | `AlertDialogCancel` (padrão `secondary`) |

Confirmação com carregamento: `closeOnClick={false}` e `loading` no `AlertDialogAction` (no rodapé pronto, `closeOnAction={false}` e `actionLoading`), com o `open` controlado. O clique só chama o `onClick`; quem monta liga o `loading` durante o envio e fecha no sucesso.

```tsx
<AlertDialogFooter
  actionLabel="Excluir chamado"
  actionVariant="destructive"
  closeOnAction={false}
  actionLoading={excluindo}
  onAction={async () => { if (await excluir()) setOpen(false) }}
/>
```

## O que muda no código

Nada pendente.
