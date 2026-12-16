# Tag input

**Para que serve:** receber vários valores que a pessoa digita, cada um num chip removível dentro do campo: e-mails, etiquetas, códigos.
**Status:** `beta` (0.0.0) · **Código:** `registry/cit/ui/tag-input.tsx` (campo) e `registry/cit/ui/badge.tsx` (chip)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa digita vários valores livres: e-mails em cópia de um chamado, etiquetas do chamado, palavras-chave de um artigo | Os valores saem de uma lista fixa ou do servidor (grupos, agentes, categorias) → **Multi-select** (Guia 1) |
| Cada valor é curto e tem sentido sozinho | O valor é um só → **Input** (Guia 1) |
| Os valores podem chegar colados de outro lugar, numa lista separada por vírgula | O texto é corrido, com várias linhas → **Textarea** (Guia 6) |
| | Escolher uma opção de uma lista → **Select** ou **Combobox** (Guia 1) |

**Parecidos:** Guia 1 (escolher valores).

## Qual usar (Guia 1)

| Situação | Use |
|---|---|
| Uma opção entre até 5, e há espaço para mostrar todas | Radio |
| Uma opção de uma lista de até 7 | Select |
| Uma opção de uma lista de 8 ou mais, ou vinda do servidor | Combobox |
| Várias opções de uma lista | Multi-select |
| Vários valores que a pessoa digita (e-mails, etiquetas) | **Tag input** |
| Um valor livre, sem lista | Input |

**Digita ou escolhe?** Se o valor existe numa lista que o sistema conhece (os agentes do grupo), é Multi-select, mesmo que a pessoa vá digitar para buscar. Tag input é para valor que só a pessoa sabe (o e-mail de alguém de fora). Tag input que sugere valores enquanto digita (etiquetas já usadas): não existe no código; **A decidir pela UX**.

## Anatomia

| Parte | Nome no código | Obrigatória |
|---|---|---|
| Rótulo | `FieldLabel` | Sim, sempre visível |
| Caixa | `div` com a aparência do Input | Sim |
| Chips | `Badge` `secondary` com X (`onRemove`), dentro da caixa, antes do cursor | Só com valores |
| Campo de digitação | `input` dentro da caixa, depois dos chips | Sim |
| Dica | `labels.hint`, embaixo da caixa | Sim por padrão ("Enter ou vírgula para adicionar mais de um."). Vazia, some |
| Aviso | `notice`, embaixo da caixa | Só quando a tela mudou algo no campo sozinha |
| Erro | `labels.invalid`, embaixo da caixa | Só quando um valor não passou em `validate` |

**Os chips ficam dentro da caixa**, como nos campos de destinatário de e-mail. Com os chips embaixo de um campo vazio, o valor que já veio preenchido parecia não estar lá (medido no piloto do ITSM).

## Variantes

O Tag input não tem variante visual. O que muda é o tipo do valor.

| Forma | Nome no código | Quando usar |
|---|---|---|
| Texto livre | padrão | Etiquetas, palavras-chave, códigos |
| E-mail | `type="email"`, `validate` de e-mail, `separators={/[\s,;]+/}` | Destinatários. O espaço também separa |
| Com placeholder diferente depois do primeiro | `addMorePlaceholder` | "Adicionar outro e-mail" quando já há chips |

## Tamanhos

| Tamanho | Altura mínima | Nome no código | Quando usar |
|---|---|---|---|
| Pequeno | 32 | `size="sm"` | Filtros acima de tabela e barras de ferramentas, ao lado de campos e botões `sm`. Uso denso no computador (decisão 18) |
| Médio | 40 | padrão | Formulários. A mesma do Input |

Nos dois, a caixa cresce em linhas conforme os chips. No `sm`, a caixa tem 1px de respiro em cima e embaixo (o chip mede 26px) e o campo de digitação mede 22px, para fechar em 32 com uma linha. Altura máxima e rolagem com muitos chips: não existe no código; **A decidir pela UX**.

## Conteúdo

- **Rótulo sempre visível**, acima do campo, no plural: "E-mails em cópia", "Etiquetas". Sem dois-pontos.
- **Placeholder** com um exemplo do formato ("nome@empresa.com.br") ou vazio. Não tem padrão: depende do que se digita.
- **Dica fixa** ensina o gesto: "Enter ou vírgula para adicionar mais de um." (padrão). Troque se o espaço também separa: "Enter, vírgula ou espaço para adicionar mais de um."
- **Erro específico**, pelo `labels.invalid`: "E-mail inválido. Confira o endereço que ficou no campo.", e não o padrão "Valor inválido."
- **Chip** mostra o valor como foi digitado. Valor longo é cortado com reticências dentro do chip.
- **Limite de quantidade** de chips e de tamanho de cada valor: não existe no código; **A decidir pela UX**.
- **Obrigatório:** asterisco vermelho depois do rótulo (`required` no `Field`), como em todo campo. Obrigatório quer dizer pelo menos um chip.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Vazio | Borda `--input`, fundo `--background`, placeholder | Sem valores |
| Com valores | Chips dentro da caixa, cursor depois do último | Um ou mais valores |
| Foco | Contorno sólido de 2px na cor `--ring`, afastado 2px; a borda não muda (decisão 18), na caixa toda | Cursor no campo de digitação |
| Chip marcado | O contorno de foco (2px `--ring`, afastado 2px) no último chip | Primeiro Backspace com o campo vazio |
| Erro | Borda `destructive`, também com o foco; o valor recusado fica no campo e a mensagem em `--destructive-ink` aparece embaixo | Um valor não passou em `validate` |
| Desabilitado | Fundo `--disabled-bg`, borda `--disabled-border`, texto `--disabled-text`, sem sombra; chips em `--disabled-fill` com texto `--disabled-text`, sem X; dica em `--disabled-text`. Sem opacidade (decisão 18) | O campo não se aplica agora |
| Somente leitura | Não existe no código. Valores gravados exibidos como chips sem X, fora de campo: **A decidir pela UX** | Os e-mails em cópia de um chamado fechado |

## Validação

- **O valor recusado fica no campo**, com o erro embaixo. Apagar o que a pessoa digitou esconderia justamente o erro.
- **O erro aparece ao confirmar o valor** (Enter, vírgula, ponto e vírgula ou sair do campo). É a regra da decisão 14: erro ao sair do campo.
- **Valor repetido é ignorado** sem diferenciar maiúsculas, e o campo limpa. Nada se perde, porque o valor já está lá. Avisar a pessoa que era repetido: **A decidir pela UX**.
- Ao enviar, o obrigatório sem nenhum chip vira erro do `Field`, como em todo campo.

## Comportamento

- **Virar chip:** Enter, vírgula, ponto e vírgula ou sair do campo. Enter não envia o formulário.
- **Colar uma lista** separada por vírgula ou ponto e vírgula (ou espaço, no e-mail) adiciona todos de uma vez. Os inválidos ficam no campo, com o erro.
- **Remover:** o X do chip remove e devolve o foco ao campo. A remoção é anunciada ("suporte@empresa.com removido").
- **Backspace com o campo vazio, em dois toques:** o primeiro marca o último chip e anuncia; o segundo remove. Qualquer outra tecla desmarca. Remover de uma vez apagaria sem aviso quem só queria corrigir o que digitava.
- **Teclado:** Tab entra no campo de digitação e passa pelos X dos chips. As setas não andam entre os chips; o foco nunca fica preso.
- **Clicar na caixa**, fora dos chips, leva o cursor ao campo.
- **Aviso da tela** (`notice`): quando a tela muda o campo sozinha ("O solicitante foi incluído em cópia"), o aviso aparece embaixo e é anunciado.

## Responsivo

- No celular, o texto sobe para 16px, para o navegador não dar zoom ao tocar. A partir de 768px, volta a 14px.
- Abaixo de 768px, o X do chip (14px) tem área de toque de 44px, que vem do próprio Badge (decisão 18), e o espaço entre chips vai a 16px, para o toque num chip não remover o vizinho.
- Os chips quebram em linhas; o campo de digitação vai para a linha de baixo quando não cabe (mínimo de 160px).
- Com `type="email"` ou `inputMode`, o celular abre o teclado certo.

## Acessibilidade

- **Rótulo ligado ao campo de digitação** pelo `id`, que é obrigatório.
- **A lista de chips tem nome** (`labels.list`, padrão "Valores"). Troque pelo nome do campo ("E-mails em cópia").
- **Cada X tem nome** com o valor: "Remover suporte@empresa.com".
- **Remoção, marcação e aviso são anunciados** sem interromper a pessoa.
- **O erro é anunciado** assim que aparece, e a dica e o erro estão ligados ao campo (`aria-describedby`).
- **O asterisco é escondido do leitor de tela**; quem informa o obrigatório é o `aria-required`.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Tag input para os e-mails em cópia do chamado | Input com e-mails separados por vírgula |
| Multi-select para os agentes do grupo | Tag input para valores que o sistema já conhece |
| "E-mail inválido. Confira o endereço que ficou no campo." | "Valor inválido." |
| Valor recusado continua no campo para a pessoa corrigir | Apagar o que a pessoa digitou quando não valida |
| Nome da lista igual ao rótulo ("E-mails em cópia") | Deixar o nome padrão "Valores" |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: caixa com altura mínima de 40px (32px no `sm`), padding de 8px nas laterais e 4px em cima e embaixo (1px no `sm`), 8px entre chips (16px abaixo de 768px), borda de 1px (`--input`), raio de 8px (`--radius-md`), sombra `shadow-flat`. Campo de digitação de 32px de altura (22px no `sm`) e no mínimo 160px de largura, padding lateral de 4px, texto de 16px no celular e 14px a partir de 768px. Chip: `Badge` `secondary`, 12px, peso 500, raio total, X de 14px. 8px entre a caixa, a dica, o aviso e o erro, todos de 12px. No tema escuro, fundo `--input` a 30%.

## O que muda no código

- **Sem integração com o Field:** o componente não aceita `aria-invalid` nem `aria-describedby` de fora. O erro do `Field` (obrigatório vazio ao enviar) não pinta a borda nem é ligado ao campo. O `FieldControl` injeta os dois, e o componente os ignora.
- **Ajuda, dica e erro em dobro:** o componente tem dica e erro próprios, de 12px, e o `Field` tem ajuda e erro de 14px. Dentro de um `Field`, a pessoa pode ver dois erros e duas ajudas. Proposta: a dica e o erro do componente passam pelo `Field`, e o erro aparece no lugar da ajuda.
- **O erro some cedo:** qualquer tecla esconde o erro, mesmo com o valor ainda inválido. A decisão 14 diz que ele some quando o valor fica válido.
- **Nome padrão da lista** "Valores" não diz de qual campo. Ligar a lista ao rótulo do campo, ou exigir o nome.
- **Repetido sem aviso:** depende da decisão da UX acima.
- **Sem altura máxima** com muitos chips. Depende da decisão da UX acima.
- **Exemplo na vitrine:** a vitrine do @cit não tem exemplo do Tag input. O script de medidas precisa de um.

O que já segue as regras: erro em `--destructive-ink` (decisão 6), com reserva em `--destructive` fora da marca `centralit`; desabilitado com as cores de campo e reserva em `--border`, `--muted` e `--muted-foreground`; textos por prop (ADR-0014).

Diferenças entre a documentação e o código:
- A documentação de componentes não tem entrada do Tag input; só o `component-status.md` o lista, como `beta`. O Guia 1 e esta ficha passam a ser a regra.
