# Separator

**Para que serve:** uma linha fina que separa dois blocos de conteúdo, quando o espaço sozinho não basta.
**Status:** `stable` (0.0.0) · **Código:** `registry/cit/ui/separator.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Separar blocos de natureza diferente num mesmo card ou painel: no Sheet do chamado, os dados do solicitante e, abaixo, o histórico | Separar seções de um formulário → **FieldSet** (ficha do Field) |
| Separar grupos de itens numa linha, na vertical: grupos de botões na barra do editor | Separar caminhos alternativos num formulário ("ou entrar com SSO") → **FieldSeparator** |
| | Separar itens de um menu → o separador do próprio menu (`DropdownMenuSeparator`, `ContextMenuSeparator`, `CommandSeparator`, `SelectSeparator`) |
| | Separar itens de uma lista → **ItemSeparator** (ficha do Item) |
| | Separar blocos que o espaço já separa → só o espaço |

**Espaço primeiro.** A linha entra quando o espaço não deixa claro onde um bloco acaba.

## Variantes

| Orientação | Nome no código | Quando usar |
|---|---|---|
| Horizontal | padrão | Entre blocos empilhados. Ocupa a largura toda |
| Vertical | `orientation="vertical"` | Entre grupos numa mesma linha. Ocupa a altura toda do pai |

## Conteúdo

- Sem texto. Linha com texto no meio ("ou") é o `FieldSeparator`.
- **Espaço acima e abaixo** (ou dos lados, na vertical): o código não define. Qual é o padrão: **A decidir pela UX**.

## Estados

Nenhum. A linha não é interativa.

## Responsivo

- A horizontal ocupa a largura do pai em qualquer tela.
- Quando a linha de grupos quebra em várias no celular, o que acontece com a vertical: **A decidir pela UX**.

## Acessibilidade

- O leitor de tela anuncia o Separator como separador. Use quando a divisão tem sentido para quem não vê (dois blocos de natureza diferente).
- **Linha só visual não deve ser anunciada.** Hoje o código não tem como esconder (ver "O que muda no código").
- A linha em `border` não precisa de contraste de 3:1: não é controle nem informação. Quando ela é a única marca de que há dois blocos, o espaço ou o título do bloco tem de dizer isso também.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Linha entre os dados do solicitante e o histórico do chamado | Linha entre cada campo do formulário |
| FieldSet para as seções do cadastro de categoria | Separator fazendo papel de título de seção |
| `DropdownMenuSeparator` antes de Excluir | Separator comum dentro do menu |
| Espaço entre cards | Linha entre cards que já têm borda |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 1px de espessura na cor `border`. A horizontal ocupa 100% da largura; a vertical, 100% da altura do pai. Sem margem própria.

## O que muda no código

- **Sem entrada na documentação:** o Separator está na lista dos sem regra. Esta ficha passa a ser a regra.
- **Sempre anunciado:** o `Separator` do Base UI 1.8.0 sai sempre com `role="separator"`, sem a opção de linha decorativa que o Radix tinha (`decorative`). Linha só visual é anunciada à toa. Avaliar uma prop `decorative` que troque o papel por `none`.
- **Sem espaço padrão:** cada tela põe a margem. Depende da decisão da UX acima.
- **Exemplos da vitrine:** cards copiados do shadcn (consumo de energia, álbum, poupança). Trocar por um exemplo do ITSM.
