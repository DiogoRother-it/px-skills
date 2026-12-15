# Alert Dialog

**Para que serve:** pedir a confirmação da pessoa antes de uma ação destrutiva ou irreversível, como excluir, cancelar ou encerrar, interrompendo a tela até ela decidir.
**Status:** `stable` · **Código:** `registry/cit/ui/alert-dialog.tsx`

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
| X no canto | Não tem | Tem (`showCloseButton`) |
| Tamanhos | `sm` e padrão | `sm`, padrão, `lg` e `fullscreen` |

## Variantes

O Alert Dialog não tem variante própria. O tipo vem da variante do botão de confirmação (`AlertDialogAction`, prop `variant`):

| Variante | Nome no código | Quando usar |
|---|---|---|
| Perigo | `variant="destructive"` no `AlertDialogAction` | Excluir, remover, apagar: a ação destrói algo |
| Padrão | `variant="default"` no `AlertDialogAction` (padrão do código) | Ação irreversível que não destrói: encerrar chamado, publicar, enviar para aprovação sem volta |

O Cancelar (`AlertDialogCancel`) é sempre o Secundário (`secondary`, padrão do código).

**Com ícone** (`AlertDialogMedia`) é um formato, não uma variante: um círculo com o ícone acima do título, e tudo centralizado. **Só em ação irreversível**, com ícone de alerta na cor de perigo. Sem ícone em qualquer outra confirmação (decisão da UX, 2026-11-26).

## Tamanhos

| Tamanho | Largura | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | De 320 a 384, conforme o texto | `size="sm"` | Pergunta e descrição curtas. Os dois botões dividem a largura em duas colunas iguais |
| Médio | Até 512 | padrão | Descrição com mais de uma frase, ou com a lista do que será afetado |

**Padrão do DS:** `sm` para confirmação simples (título, descrição curta e dois botões); o tamanho padrão quando a janela lista os itens afetados ou tem texto mais longo (decisão da UX, 2026-11-26).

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
- **Botões: Cancelar antes, confirmação por último, à direita.** Em Perigo, a confirmação é `destructive`.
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

## Comportamento

- **Foco inicial no Cancelar**, que é o caminho mais seguro.
- **Teclado:** Tab circula só dentro do Alert Dialog. Enter e Espaço acionam o botão com foco.
- **Esc fecha**, como Cancelar.
- **Não fecha clicando fora.** A pessoa precisa escolher um dos botões ou apertar Esc.
- **Sem X no canto.** Cancelar é a saída.
- Ao fechar, o foco volta para o elemento que abriu o Alert Dialog. Se esse elemento sumiu (o item foi excluído), o foco vai para o próximo item da lista ou para o título da área.
- A rolagem da página fica travada enquanto está aberto.

## Responsivo

- No celular, o painel ocupa a largura toda menos 16px de cada lado.
- **Tamanho padrão no celular:** os botões ficam empilhados, com largura toda e a confirmação **em cima**. O título e a descrição ficam centralizados.
- **Tamanho `sm`:** os dois botões ficam lado a lado em qualquer largura, Cancelar à esquerda e confirmação à direita.
- Área de toque de no mínimo 44px nos botões.

## Acessibilidade

- O título é o nome do Alert Dialog, e a descrição é a sua descrição, para o leitor de tela. Os dois são obrigatórios.
- O foco fica preso dentro dele enquanto está aberto e volta ao gatilho ao fechar.
- O ícone (`AlertDialogMedia`) é decorativo: o tipo fica dito no título e no botão, nunca só na cor do ícone.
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

## Medidas

Geradas do código, nunca escritas à mão: largura por tamanho, padding, raio, sombra, fonte e token de cada parte. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: padding de 24px, 16px entre cabeçalho, corpo e rodapé, 16px entre os botões, 8px entre título e descrição, raio `rounded-lg` (12px no tema centralit, igual à decisão 8), título de 18px peso 600, descrição de 14px em `muted-foreground`, ícone em círculo de 48px com ícone de 24px, fundo da tela em preto a 50%, largura máxima de 512px (padrão) e de 320 a 384px (`sm`).

## O que muda no código

Diferenças entre esta ficha, o código atual e a documentação antiga:
- **Confirmação dentro de modal:** a documentação antiga manda resolver inline no próprio Modal. A decisão da UX muda: é sempre um Alert Dialog que substitui o Dialog (troca). Atualizar a documentação.
- **Carregamento:** o `AlertDialogAction` é um botão de fechar (`Close`) e fecha na hora do clique, antes da resposta do servidor. Isso impede o Guia 8 (no erro, a superfície continua aberta). Precisa de um modo em que a confirmação espera a resposta, com `loading`, e só fecha no sucesso.
- **Foco inicial:** a documentação antiga põe o foco no Cancelar, mas o código não define o foco inicial e depende da ordem dos botões. Fixar o foco no Cancelar.
- **Ordem dos botões:** no código depende de quem monta pôr o Cancelar antes. Avaliar um rodapé pronto que já ponha Cancelar antes e a confirmação por último.
- **Sombra:** o painel usa `shadow-lg` do Tailwind; trocar pela sombra do modal do DS (`--sh-modal`, item 3.5).
- **Tamanho:** a documentação antiga fala em "pequeno, fixo"; o código tem `sm` e padrão, e o `sm` não é fixo (de 320 a 384). Definir qual é o padrão.
- **Dialog para confirmar:** a documentação antiga põe a confirmação no Dialog e o Alert Dialog só para o destrutivo. O Guia 3 diz Alert Dialog para destrutivo ou irreversível. Confirmação não destrutiva e reversível não precisa de confirmação.
- **Título:** o Alert Dialog usa `foreground` no título e o Dialog não define cor; alinhar os dois.

Das decisões da UX de 2026-11-26:
- `sm` como tamanho de confirmação simples; ícone só em ação irreversível; digitar o nome só em exclusão em massa ou em cascata.
