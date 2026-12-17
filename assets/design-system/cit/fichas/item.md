# Item

**Para que serve:** uma linha com ícone, texto e ações: a aprovação de uma ação do agente, um resultado ou um item de lista.
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha · **Base:** shadcn, ajustado ao DS

## Aprovação de ação do agente (Confirmation)

| Parte | O que leva |
|---|---|
| Ícone | O ícone do que o agente vai fazer |
| Título | A ação como pergunta: "Isolar o servidor CITDFSRV124?" |
| Descrição | O impacto: o que acontece e quem é afetado |
| Ações | **Recusar** (Secundário) e a **aprovação nomeada pela ação** (Primário, por exemplo "Isolar servidor"), nesta ordem, à direita |

- Nunca "Aprovar" ou "OK": o botão diz o que vai acontecer.
- Depois da resposta, a linha vira o registro: "Você aprovou: isolar o servidor" ou "Você recusou: …", com o ícone do resultado.
- Ação irreversível e grave: a aprovação usa **Perigo** em vez de Primário.

## Variantes

| Variante | Identificador | Como fica |
|---|---|---|
| Padrão | `default` | Sem borda e sem fundo |
| Contorno | `outline` | Com borda (o da aprovação) |
| Suave | `muted` | Fundo suave, sem borda |

Tamanhos: `default`, `sm` e `xs`.

**Item dentro de lista com margem própria:** quando o item fica numa lista, num menu ou num card que já tem padding, ele perde o padding lateral (0 no lugar de 8px no `xs` e 16px no `sm`), para o texto alinhar com o resto do bloco. Numa lista de linhas, o item também perde a borda e o raio, e as linhas são separadas só por uma borda de 1px embaixo. Fora desses casos, use o item com as medidas da tabela abaixo.

## Especificação

**Anatomia**

1. Contêiner: a linha, que quebra em mais linhas quando precisa.
2. Cabeçalho (opcional): faixa na largura toda, acima.
3. Mídia (opcional): ícone ou imagem, à esquerda.
4. Conteúdo: título e descrição.
5. Ações (opcional): os botões, à direita.
6. Rodapé (opcional): faixa na largura toda, abaixo.
7. Grupo e separador: a lista de itens e a linha entre eles.

**Medidas**

| Medida | `default` | `sm` | `xs` | Origem |
|---|---|---|---|---|
| Altura | pelo conteúdo | pelo conteúdo | pelo conteúdo | |
| Padding | 16px nas laterais, 8px em cima e embaixo | 16px e 8px | 8px nos dois eixos (sem padding dentro de menu) | `px-4 py-2` / `px-2 py-2` |
| Espaço entre as partes | 8px | 8px | 8px | `gap-2` |
| Espaço entre título e descrição | 4px | 4px | 0 | `gap-1` / `gap-0` |
| Imagem | 40px | 32px | 24px | `size-10` / `size-8` / `size-6`, raio 4px (`rounded-sm`) |
| Ícone | 16px | 16px | 16px | `size-4` |
| Raio | 12px | 12px | 12px | `rounded-lg` (`--radius` + 4px) |
| Borda | 1px | 1px | 1px | `border` (transparente fora do `outline`) |
| Espaço entre itens no grupo | 16px | 8px | 8px | `gap-4` / `gap-2` |
| Espaço do separador | 8px em cima e embaixo | | | `my-2` |

Com descrição, a mídia sobe para o topo e desce 2px para alinhar com o título.

**Cores por variante e estado**

| Variante | Fundo | Borda |
|---|---|---|
| `default` | sem fundo | transparente |
| `outline` | sem fundo | `--border` |
| `muted` | `--muted` a 50% | transparente |

- Título: cor do texto herdada. Descrição: `--muted-foreground`; link dentro dela sublinhado, `--primary` no hover.
- Item que é link: fundo `--muted` no hover.
- Foco: contorno sólido de 2px em `--ring`, afastado 2px.
- Separador: `--border` (ficha do Separator).

**Tipografia**

- Título: 14px, peso 500, linha justa (`text-sm font-medium leading-snug`), uma linha só, com reticências.
- Descrição: 14px, peso 400 (`text-body`), até duas linhas com reticências; 12px no `xs` (`text-body-sm`).

**Tempos**

Transição de cor de 100ms no hover.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Recusar" antes, "Isolar servidor" à direita | "Aprovar" à esquerda, ou os dois iguais |
| Impacto na descrição | Pedir aprovação sem dizer o que muda |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/item.tsx`. Exporta `Item`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemHeader`, `ItemFooter`, `ItemGroup` e `ItemSeparator`.

| Prop | Parte da regra |
|---|---|
| `variant` (`Item`) | `default`, `outline`, `muted` |
| `size` (`Item`) | `default`, `sm`, `xs` |
| `render` (`Item`) | troca o elemento (por exemplo, um link) |
| `variant` (`ItemMedia`) | `default`, `icon` (ícone de 16px) ou `image` (imagem no tamanho do item) |

- O `ItemGroup` tem `role="list"`. No `xs` dentro de um menu, o item fica sem padding.

```tsx
<Item variant="outline">
  <ItemMedia variant="icon"><ServerOffIcon /></ItemMedia>
  <ItemContent>
    <ItemTitle>Isolar o servidor CITDFSRV124?</ItemTitle>
    <ItemDescription>O servidor sai da rede e os 40 usuários do setor perdem o acesso.</ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="secondary" size="sm">Recusar</Button>
    <Button size="sm">Isolar servidor</Button>
  </ItemActions>
</Item>
```

## O que muda no código

Nada registrado.
