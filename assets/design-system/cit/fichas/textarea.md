# Textarea

**Para que serve:** receber um texto livre de várias linhas, sem formatação: observação, justificativa, comentário, descrição curta.
**Status:** `stable` · versão 0.1.0 · **Código:** `registry/cit/ui/textarea.tsx` (campo) e `registry/cit/ui/field.tsx` (rótulo, ajuda e erro)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O texto tem várias linhas e não precisa de formatação | O valor cabe numa linha (nome, código, assunto) → **Input** |
| A pessoa escreve com as próprias palavras: observação, justificativa, comentário | O texto será lido depois e fica mais claro com negrito, listas e links (descrição de chamado, comunicado) → **Rich Text Editor**, barra curta (Guia 6) |
| | É um documento completo, com títulos, tabelas e imagens (artigo de conhecimento) → **Rich Text Editor**, barra completa (Guia 6) |
| | A pessoa digita vários valores separados (e-mails, etiquetas) → **Tag input** (Guia 1) |
| | O valor sai de uma lista → **Select** ou **Combobox** (Guia 1) |
| | O texto só é exibido e nunca editado → texto comum, sem campo |

**Textarea ou Rich Text Editor?** Se ninguém vai precisar de negrito, lista ou link para entender o texto depois, é Textarea. Comentário curto nunca vai em editor rico (Guia 6).

**Parecidos:** Guias 6 (texto longo) e 1 (escolher valores). Regras gerais de campo (rótulo, ajuda, erro, obrigatório, validação) na ficha do **Field**.

## Anatomia

Todo Textarea de formulário vai dentro de um **Field**, que monta as partes e liga a acessibilidade sozinho.

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Campo | `FieldControl` com o `Textarea` dentro | Sim |
| Contador | `showCount` com `maxLength` e/ou `minLength` | Não. Embaixo do campo, à direita |
| Ajuda | `FieldDescription` | Não. Embaixo do campo |
| Erro | prop `error` do `Field` (vira `FieldError`) | Só com erro. Embaixo do campo, no lugar da ajuda |

## Variantes

O Textarea não tem variante visual. O que muda é o contador.

| Forma | Nome no código | Quando usar |
|---|---|---|
| Campo puro | `Textarea` | O caso comum |
| Com limite máximo | `showCount` com `maxLength` | Há um limite de caracteres e a pessoa pode chegar perto dele. Mostra "120/500" |
| Com mínimo | `showCount` com `minLength` | A regra de negócio exige um texto mínimo (justificativa de reprovação, motivo de cancelamento). Mostra quantos caracteres faltam |
| Com mínimo e máximo | `showCount`, `minLength` e `maxLength` | As duas regras juntas. Mostra "12/500 · faltam 8" |

Use mínimo só quando a regra de negócio pede. Mínimo para "forçar a escrever mais" não entra.

## Tamanhos

Um só no código: altura inicial de 200px, que comporta várias linhas sem rolar. O campo cresce com o texto a partir daí.

**Duas alturas** (decisão da UX, 2026-11-26): a **padrão**, de 200px, para descrição e texto longo; a **compacta**, de cerca de 3 linhas, para comentário e observação rápida, em Sheet, Dialog ou linha de histórico. As duas crescem com o texto. Ninguém troca a altura na tela: escolhe uma das duas.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, substantivo curto, sem dois-pontos: "Observação", "Justificativa". Regras completas na ficha do Field.
- **Placeholder** para um exemplo do que escrever ("Descreva o que aconteceu e quando"), ou vazio. Nunca no lugar do rótulo.
- **Ajuda** quando a pessoa precisa saber o que escrever ou para quem: "Visível para o solicitante." Uma frase.
- **Limite:** se há `maxLength`, diga o limite na ajuda ("Até 500 caracteres"), além do contador.
- **Texto do contador** sai do `counterLabel`, em pt-BR por padrão: "120/500", "12/500 · faltam 8", "Mínimo 20 caracteres · faltam 8".
- **Erro específico:** "Escreva a justificativa, com pelo menos 20 caracteres.", e não "Campo inválido".
- **Obrigatório:** asterisco vermelho depois do rótulo (`required` no `Field`), como em todo campo.
- **Largura:** ocupa a coluna do grid, a largura toda no formulário. Textarea nunca fica numa coluna estreita.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | Borda `--input`, fundo transparente | Sempre |
| Foco | Borda `--ring` e anel de 3px a 50% | Campo com o cursor |
| Erro | Borda e anel na cor `destructive`, mensagem embaixo | Valor que não passou na validação |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`. Sem opacidade (decisão 4) | O campo não se aplica agora |
| Somente leitura | Fundo `--muted`, sem anel de foco, cursor comum. Texto legível e copiável | O texto existe e é mostrado no formulário, mas a pessoa não pode mudar (justificativa de quem aprovou) |
| Abaixo do mínimo | Contador mostra quantos faltam | O texto ainda não chegou ao `minLength` |
| Limite do contador | Contador na cor de erro | O texto chegou ao `maxLength` |

**Desabilitado ou somente leitura?** Mesma regra do Input: somente leitura mostra um texto que vale e que a pessoa pode ler e copiar; desabilitado é um campo que não se aplica agora. Texto longo já gravado quase sempre é somente leitura, ou nem é campo: texto comum.

## Validação

Mesma regra de todo campo (decisão 14, detalhada na ficha do Field):
- O erro aparece quando a pessoa sai do campo e some assim que o valor fica válido.
- **O mínimo é validado ao sair do campo**, como qualquer erro. Enquanto a pessoa escreve, o contador só informa quantos faltam, sem cor de erro. O código hoje pinta de vermelho desde o início (ver "O que muda no código").
- O máximo não vira erro: o campo não deixa passar do limite.
- Ao enviar, valida tudo e mostra o resumo de erros.

## Comportamento

- **Teclado:** Tab entra e sai. **Enter quebra a linha**, nunca envia o formulário.
- **Atalho para enviar** (Ctrl+Enter, em comentário): não existe no código. Se um produto precisar, ele entra no DS, e não numa tela só.
- **Cresce com o texto:** começa em 200px e aumenta conforme a pessoa escreve. Hoje não há teto. Proposta: cresce até cerca de metade da altura da tela e, dali, rola por dentro.
- **Alça de redimensionar:** a do navegador, só na vertical.
- **Contador:** conta enquanto a pessoa digita. O máximo trava a digitação. Texto colado que passa do limite é cortado sem aviso; o ideal é avisar.
- **Clicar no rótulo** leva o cursor ao campo.

## Responsivo

- No celular, o texto do campo sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- No celular, o campo ocupa a largura toda.
- No celular, com o teclado aberto, o campo que cresce não pode esconder o botão de enviar: o rodapé da superfície continua visível.

## Acessibilidade

- **Rótulo ligado ao campo**, sempre, pelo `Field`. Campo sem rótulo visível (caixa de comentário numa linha do tempo): nome acessível obrigatório (`aria-label`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.
- O erro é anunciado assim que aparece.
- **O contador é anunciado sem interromper a pessoa.** Ele não deve falar a cada letra: anuncia ao se aproximar do limite e ao chegar nele.
- O limite também está na ajuda, para quem usa leitor de tela saber antes de começar a escrever.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Textarea para a justificativa de uma reprovação | Rich Text Editor para um comentário de uma frase |
| Rich Text Editor na descrição de chamado, que será lida depois | Textarea com a pessoa escrevendo "**" ou "-" para formatar |
| Input para o assunto, Textarea para a descrição | Textarea para um nome ou código |
| "Até 500 caracteres" na ajuda e o contador embaixo | Contador sem limite dito, que só aparece em vermelho no fim |
| Erro do mínimo ao sair do campo | "Faltam 20" em vermelho antes de a pessoa escrever |
| Somente leitura para a justificativa já gravada | Desabilitado para um texto que a pessoa precisa ler e copiar |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: altura mínima de 200px, crescendo com o conteúdo; padding de 16px nas laterais e 8px em cima e embaixo; raio de 8px (`--radius-md`); borda de 1px (`--input`); sombra `shadow-xs` do Tailwind; texto de 16px no celular e 14px a partir de 768px, peso 400. Contador de 12px, à direita, 4px abaixo do campo, em `--muted-foreground` (na cor de erro abaixo do mínimo ou no limite). No tema escuro, fundo `--input` a 30%.

## O que muda no código

Diferenças entre esta ficha e o código atual:
- **Contador abaixo do mínimo:** hoje fica vermelho desde o campo vazio, antes de a pessoa escrever. Conflita com a decisão 14 (erro só ao sair do campo). Proposta: contador neutro enquanto falta; a falta do mínimo vira erro do `Field` ao sair do campo.
- **Cor do contador (decisão 6):** usa `text-destructive`. Passa a `text-destructive-ink`.
- **Contador anunciado a cada tecla:** o `aria-live="polite"` fala a contagem toda vez que muda. Anunciar só perto do limite e no limite.
- **Contador fora do `aria-describedby`:** ele não é ligado ao campo. Ligar, como a ajuda e o erro.
- **Contador e ajuda:** o contador fica num bloco próprio, entre o campo e a ajuda. Proposta: ajuda ou erro à esquerda e contador à direita, na mesma linha.
- **Sem teto de altura:** o `field-sizing-content` cresce sem limite. Definir uma altura máxima e rolar por dentro. Em navegador sem suporte a `field-sizing`, o campo fica em 200px e rola.
- **Altura compacta:** depende da decisão da UX acima. Se ficar, entra como opção do componente, e não como classe solta na tela.
- **Texto colado acima do limite:** o `maxLength` corta sem aviso.
- **Sombra:** `shadow-xs` do Tailwind, que deve virar a sombra do DS (seção 2.3 da análise).
- O `disabled-*` e o `destructive-ink` só existem na marca `centralit`.

Diferenças entre a documentação e o código:
- A documentação diz que o contador aparece com `showCount` e `maxLength`. O código também aceita `minLength`, sozinho ou junto, e o texto do contador por `counterLabel`. Esta ficha passa a ser a regra.
- A anatomia da documentação traz "Label (opcional)". A regra é rótulo sempre visível (ficha do Field).
- A documentação não cita somente leitura nem o crescimento com o texto, que o código já tem.
- A documentação diz "Disabled nunca com opacidade". Para campos, a decisão 4 manteve isso, e o Textarea já segue.
- Não há regra entre Textarea e Rich Text Editor na documentação. O Guia 6 passa a ser a regra.

Das decisões da UX de 2026-11-26:
- Criar a altura compacta (cerca de 3 linhas) como opção do Textarea, ao lado da padrão de 200px.
