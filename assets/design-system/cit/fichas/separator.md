# Separator

**Para que serve:** uma linha fina que separa dois blocos de conteúdo, quando o espaço sozinho não basta.
**Status:** `stable` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Separar blocos de natureza diferente num mesmo card ou painel: no Sheet do chamado, os dados do solicitante e, abaixo, o histórico | Separar seções de um formulário → **grupo de campos com legenda** (FieldSet, ficha do Field) |
| Separar grupos de itens numa linha, na vertical: grupos de botões na barra do editor | Separar caminhos alternativos num formulário ("ou entrar com SSO") → **separador com texto do Field** (FieldSeparator) |
| | Separar itens de um menu → o separador do próprio menu (Dropdown Menu, Context Menu, Command, Select) |
| | Separar itens de uma lista → **separador do Item** (ficha do Item) |
| | Separar blocos que o espaço já separa → só o espaço |

**Espaço primeiro.** A linha entra quando o espaço não deixa claro onde um bloco acaba.

## Variantes

| Orientação | Identificador | Quando usar |
|---|---|---|
| Horizontal | `horizontal` (padrão) | Entre blocos empilhados. Ocupa a largura toda |
| Vertical | `vertical` | Entre grupos numa mesma linha. Ocupa a altura toda do pai |

## Especificação

**Anatomia**

1. Linha: um único traço, sem texto.

**Medidas**

| Medida | Horizontal | Vertical | Origem |
|---|---|---|---|
| Espessura | 1px de altura | 1px de largura | `h-px` / `w-px` |
| Comprimento | 100% da largura do pai | 100% da altura do pai | `w-full` / `h-full` |
| Espaço em volta | 16px acima e abaixo | 16px à esquerda e à direita | `my-4` / `mx-4` |
| Raio | nenhum | nenhum | |

**Cores**

| Parte | Token |
|---|---|
| Linha | `--border` (fundo da linha) |

**Tipografia**

Não tem texto.

## Conteúdo

- Sem texto. Linha com texto no meio ("ou") é o separador com texto do Field (FieldSeparator).
- **Espaço de 16px de cada lado da linha:** acima e abaixo na horizontal, à esquerda e à direita na vertical (decidido em 17/12/2026). O componente já traz o espaço.

## Estados

Nenhum. A linha não é interativa.

## Responsivo

- A horizontal ocupa a largura do pai em qualquer tela.
- **Quando a linha de grupos quebra em várias** no celular, **a vertical some** (decidido em 17/12/2026). **A vertical só existe entre itens da mesma linha**: na quebra, ela some, e não vira uma linha solta no começo ou no fim de uma fila (decidido em 18/12/2026).
- **Quem esconde é o contêiner.** A linha não tem como saber que a fila quebrou; o contêiner sabe em que largura os grupos empilham e esconde a vertical nessa mesma largura.

## Acessibilidade

- O leitor de tela anuncia o Separator como separador (`role="separator"`). Use quando a divisão tem sentido para quem não vê (dois blocos de natureza diferente).
- **Linha só visual não deve ser anunciada:** use `decorative`, que troca o papel por `none`.
- A linha em `border` não precisa de contraste de 3:1: não é controle nem informação. Quando ela é a única marca de que há dois blocos, o espaço ou o título do bloco tem de dizer isso também.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Linha entre os dados do solicitante e o histórico do chamado | Linha entre cada campo do formulário |
| Grupo de campos com legenda para as seções do cadastro de categoria | Separator fazendo papel de título de seção |
| Separador do menu antes de Excluir | Separator comum dentro do menu |
| Espaço entre cards | Linha entre cards que já têm borda |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/separator.tsx`, sobre o `Separator` do Base UI.

| Prop | Parte da regra |
|---|---|
| `orientation` | `"horizontal"` (padrão) ou `"vertical"` |
| `decorative` | linha só visual: `role="none"`, o leitor de tela não anuncia (padrão `false`) |

- Classes: `shrink-0 bg-border`, com `h-px w-full my-4` na horizontal e `h-full w-px mx-4` na vertical. Outro espaço vai no `className` (`my-2`, como no `ItemSeparator`).
- **Vertical na quebra de linha** (decidido em 18/12/2026): o CSS não sabe quando uma fila `flex-wrap` quebrou, por isso o componente não esconde a vertical sozinho. O contêiner esconde no mesmo corte em que os grupos empilham, pelo `className` do `Separator` (por exemplo, fila que empilha abaixo de 768px: `max-md:hidden`). Fila que quebra em qualquer largura, sem corte fixo, não leva a vertical: separe os grupos só pelo espaço.
- Os separadores que não são este: `FieldSet` e `FieldSeparator` (ficha do Field), `ItemSeparator` (ficha do Item), `DropdownMenuSeparator`, `ContextMenuSeparator`, `CommandSeparator` e `SelectSeparator`.

```tsx
<Separator />
<div className="flex h-8 items-center gap-2">
  <Button variant="ghost" size="icon-sm" tooltip="Negrito"><BoldIcon /></Button>
  <Separator orientation="vertical" />
  <Button variant="ghost" size="icon-sm" tooltip="Lista"><ListIcon /></Button>
</div>
```

## O que muda no código

Nada pendente.
