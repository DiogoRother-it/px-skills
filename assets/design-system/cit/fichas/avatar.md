# Avatar

**Para que serve:** mostrar quem é a pessoa, com a foto ou as iniciais, ao lado do nome ou no lugar dele quando o espaço é curto; e várias pessoas juntas, com o excedente "+N".
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha.

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Identificar quem fez ou quem responde: autor de comentário, responsável pelo chamado, item do histórico | A pessoa precisa ser escolhida numa lista → **Combobox** ou **Multi-select**, com o avatar dentro da opção |
| Mostrar uma equipe ou os participantes num espaço curto (o grupo de avatares) | É a marca de um produto ou um ícone de sistema → ícone ou logotipo, não avatar |
| Mostrar a presença da pessoa (disponível, ausente, ocupado, offline) | É o status de um registro (chamado atrasado) → **Badge** |

**Parecidos:** o turno do **Message** já traz o avatar da conversa; o **Activity Feed** e o **Audit Trail** usam o avatar de uma pessoa no marcador.

## Variantes e tamanhos

| Tamanho | Identificador | Medida | Quando usar |
|---|---|---|---|
| Pequeno | `sm` | 24px | Dentro de linha de tabela, chip, lista densa |
| Médio | `default` | 32px | Padrão: histórico, comentário, card |
| Grande | `lg` | 40px | Cabeçalho de perfil, destaque |

Status de presença:

| Status | Identificador | Forma | Cor |
|---|---|---|---|
| Disponível | `online` | check | `success` |
| Ausente | `away` | relógio | `warning` |
| Ocupado | `busy` | traço | `destructive` |
| Offline | `offline` | anel vazio | contorno `muted-foreground` |

Cada status tem forma própria, além da cor: a cor nunca é o único sinal. No `sm` (24px) o ícone some e ficam a cor e o anel do offline; por isso o nome do status vai sempre no nome acessível.

Há duas formas prontas: o avatar de uma pessoa (foto ou iniciais, com status opcional) e o grupo de avatares (várias pessoas sobrepostas, com o "+N").

## Especificação

**Anatomia**

1. Círculo: a foto ou, sem ela, as iniciais.
2. Borda fina por cima da foto, para a foto clara não sumir no fundo.
3. Status de presença (opcional), no canto inferior do fim.
4. No grupo: os avatares sobrepostos, cada um com um anel na cor do fundo, e o "+N" fechando a fila.

**Medidas**

| Parte | `sm` | `default` | `lg` | Origem |
|---|---|---|---|---|
| Círculo | 24px | 32px | 40px | `size-6`, `size-8`, `size-10`; raio `rounded-full` |
| Borda | 1px | 1px | 1px | `border` |
| Status | 8px | 10px | 12px | `size-2`, `size-2.5`, `size-3`; anel de 2px (`ring-2`) na cor do fundo |
| Ícone do status | some | 8px | 8px | `size-2`, traço de 3 |
| "+N" do grupo | 24px | 32px | 40px | mesmo tamanho dos avatares, anel de 2px |
| Sobreposição no grupo | 8px | 8px | 8px | `-space-x-2`, anel de 2px (`ring-2`) |

**Cores**

| Parte | Fundo | Texto ou ícone | Borda ou anel |
|---|---|---|---|
| Iniciais | `secondary` | `secondary-foreground` | `border` |
| Status `online` | `success` | `success-foreground` | anel `background` |
| Status `away` | `warning` | `warning-foreground` | anel `background` |
| Status `busy` | `destructive` | `destructive-foreground` | anel `background` |
| Status `offline` | `background` | nenhum | contorno de 2px `muted-foreground`, anel `background` |
| "+N" | `muted` | `muted-foreground` | anel `background` |
| Avatar dentro do grupo | igual ao avatar | igual ao avatar | anel `background` |

**Tipografia**

- Iniciais e "+N": `text-caption` (12px, peso 500); no `lg`, 14px peso 500 (`text-label`). Iniciais em maiúsculas pelo próprio texto, números do "+N" com algarismos de largura fixa.

## Conteúdo

- **Iniciais:** a primeira letra do primeiro e do último nome ("Ana Paula Souza" vira "AS"), sem "da", "de", "do", "das", "dos" e "e". Nome de uma palavra dá uma letra. As iniciais sempre saem do nome, pela mesma função em todas as telas.
- **Foto:** quadrada, recortada no círculo. Se não carregar, entram as iniciais, sem ícone quebrado.
- **Grupo:** até 4 avatares e o "+N" com o resto (o máximo é configurável, padrão 4). Se sobra só um, ele aparece no lugar do "+1".
- **Textos configuráveis** (ADR-0014): o nome de cada status e, no grupo, o nome do grupo e o do "+N". Números formatados pelo idioma (Intl, padrão `pt-BR`).

## Estados

O avatar não é interativo: não tem hover, foco nem desabilitado. Carregando a foto, ficam as iniciais. Avatar dentro de um link ou botão segue o estado de quem o envolve.

As iniciais têm uma cor de fundo só, `secondary`, para todas as pessoas; não há cor por pessoa (decidido em 17/12/2026).

## Comportamento e teclado

Sem teclado próprio. No grupo, o "+N" mostra os nomes que faltam no `title`. Ao clicar no "+N", abre um Popover com os nomes que faltam (decidido em 17/12/2026).

## Responsivo

Os tamanhos não mudam com a tela. Avatar não é alvo de toque; quando estiver dentro de um botão, a área de toque de 44px é do botão (decisão 18).

## Acessibilidade

- **Com o nome escrito ao lado** (lista, histórico, mensagem), o avatar é decoração: `aria-hidden`, fora do leitor de tela.
- **Sozinho**, o avatar é uma imagem (`role="img"`) com o nome da pessoa e o status no `aria-label` ("Ana Paula Souza, Disponível").
- **O grupo** se anuncia uma vez, como uma imagem com a contagem e os nomes ("7 pessoas: Ana Paula Souza, Bruno Lima…"), e não avatar por avatar.
- A foto tem `alt` vazio: quem dá o nome é o avatar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Passar o nome da pessoa e deixar as iniciais saírem dele | Iniciais escritas à mão, diferentes em cada tela |
| Status com forma e nome | Só uma bolinha verde |
| Avatar decorativo quando o nome já está ao lado | O leitor de tela ler o nome duas vezes |
| Grupo com máximo e o "+N" | Vinte avatares em fila |

## Implementação React (@cit)

- **Arquivo:** `registry/cit/ui/avatar.tsx`.
- **Prontos:** `UserAvatar` (uma pessoa) e `AvatarStack` (o grupo). **Partes:** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarStatus`, `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount`. **Ajuda:** `getInitials`, que tira as iniciais do nome; o `UserAvatar` já usa.
- **Props do `UserAvatar`:** `name`, `src`, `size` (`sm`, `default`, `lg`), `status` (`online`, `away`, `busy`, `offline`), `statusLabels` (nome de cada status) e `decorative` (tira do leitor de tela quando o nome já está ao lado; padrão `false`).
- **Props do `AvatarStack`:** `people` (`{ name, src }`), `max` (padrão 4), `size`, `labels` (`group` e `more`) e `locale` (padrão `pt-BR`).
- O `AvatarStack` já usa cada `UserAvatar` como `decorative` e põe `role="img"` com o nome do grupo; o "+N" tem `aria-hidden` e o `title` com o texto de `labels.more`.
- Exemplo:

```tsx
<UserAvatar name="Ana Paula Souza" status="online" />
<AvatarStack people={equipe} max={4} />
```

## O que muda no código

- Deixa de ser proxy do `@shadcn/avatar`. Os nomes das peças são os mesmos, então quem já importava `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` e `AvatarBadge` continua compilando; o visual muda (iniciais em `secondary`, peso 500, borda por cima da foto).
- O "+N" do grupo abre um Popover com os nomes que faltam ao clicar (decidido em 17/12/2026). Hoje só tem o `title`.
