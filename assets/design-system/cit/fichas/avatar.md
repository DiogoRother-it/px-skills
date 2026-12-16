# Avatar

**Para que serve:** mostrar quem é a pessoa, com a foto ou as iniciais, ao lado do nome ou no lugar dele quando o espaço é curto; e várias pessoas juntas, com o excedente "+N".
**Status:** `beta` · **Código:** `registry/cit/ui/avatar.tsx` (prontos: `UserAvatar` e `AvatarStack`; partes: `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarStatus`, `AvatarBadge`, `AvatarGroup`, `AvatarGroupCount`; ajuda: `getInitials`)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| Identificar quem fez ou quem responde: autor de comentário, responsável pelo chamado, item do histórico | A pessoa precisa ser escolhida numa lista → **Combobox** ou **Multi-select**, com o avatar dentro da opção |
| Mostrar uma equipe ou os participantes num espaço curto (`AvatarStack`) | É a marca de um produto ou um ícone de sistema → ícone ou logotipo, não avatar |
| Mostrar a presença da pessoa (disponível, ausente, ocupado, offline) | É o status de um registro (chamado atrasado) → **Badge** |

**Parecidos:** o turno do `message` já traz o avatar da conversa; o `ActivityFeed` e o `AuditTrail` usam o `UserAvatar` no marcador.

## Anatomia

Círculo com a foto (`AvatarImage`) ou as iniciais (`AvatarFallback`), borda fina por cima e, opcional, o status no canto inferior (`AvatarStatus`). No grupo, os avatares se sobrepõem 8px, cada um com um anel na cor do fundo, e o "+N" fecha a fila.

## Variantes e tamanhos

| Tamanho | Nome no código | Medida | Quando usar |
|---|---|---|---|
| Pequeno | `sm` | 24px | Dentro de linha de tabela, chip, lista densa |
| Médio | `default` | 32px | Padrão: histórico, comentário, card |
| Grande | `lg` | 40px | Cabeçalho de perfil, destaque |

Status de presença (`status`):

| Status | Nome no código | Forma | Cor |
|---|---|---|---|
| Disponível | `online` | check | `success` |
| Ausente | `away` | relógio | `warning` |
| Ocupado | `busy` | traço | `destructive` |
| Offline | `offline` | anel vazio | contorno `muted-foreground` |

Cada status tem forma própria, além da cor: a cor nunca é o único sinal. No `sm` (24px) o ícone some e ficam a cor e o anel do offline; por isso o nome do status vai sempre no nome acessível.

## Conteúdo

- **Iniciais:** a primeira letra do primeiro e do último nome ("Ana Paula Souza" vira "AS"), sem "da", "de", "do", "das", "dos" e "e". Nome de uma palavra dá uma letra. O `getInitials` faz isso; o `UserAvatar` já usa.
- **Foto:** quadrada, recortada no círculo. Se não carregar, entram as iniciais, sem ícone quebrado.
- **Grupo:** até 4 avatares e o "+N" com o resto (`max`, padrão 4). Se sobra só um, ele aparece no lugar do "+1".
- **Textos por prop** (ADR-0014): `statusLabels` (nome de cada status) e, no grupo, `labels.group` e `labels.more`. Números por Intl (`locale`, padrão `pt-BR`).

## Estados

O avatar não é interativo: não tem hover, foco nem desabilitado. Carregando a foto, ficam as iniciais. Avatar dentro de um link ou botão segue o estado de quem o envolve.

**A decidir pela UX:** cor de fundo das iniciais por pessoa (hoje é uma cor só, `secondary`, para todos).

## Comportamento e teclado

Sem teclado próprio. No `AvatarStack`, o "+N" mostra os nomes que faltam no `title`; abrir a lista completa (Popover ou Tooltip) **fica a decidir pela UX**.

## Responsivo

Os tamanhos não mudam com a tela. Avatar não é alvo de toque; quando estiver dentro de um botão, a área de toque de 44px é do botão (decisão 18).

## Acessibilidade

- **Com o nome escrito ao lado** (lista, histórico, mensagem), o avatar é decoração: `decorative`, fora do leitor de tela.
- **Sozinho**, o `UserAvatar` é uma imagem com o nome da pessoa e o status ("Ana Paula Souza, Disponível").
- **O grupo** se anuncia uma vez, com a contagem e os nomes ("7 pessoas: Ana Paula Souza, Bruno Lima…"), e não avatar por avatar.
- A foto tem `alt` vazio: quem dá o nome é o avatar.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| `UserAvatar name="Ana Paula Souza"` e deixar as iniciais saírem do nome | Iniciais escritas à mão, diferentes em cada tela |
| Status com forma e nome | Só uma bolinha verde |
| `decorative` quando o nome já está ao lado | O leitor de tela ler o nome duas vezes |
| `AvatarStack` com `max` e o "+N" | Vinte avatares em fila |

## Medidas

Geradas do código, nunca escritas à mão. **A gerar** com o script de medidas da `px-handoff` sobre a vitrine do @cit.

Do código, hoje: 24, 32 e 40px; iniciais de 12px peso 500 (14px no `lg`); borda de 1px `border`; status de 8, 10 e 12px com anel de 2px na cor do fundo; sobreposição de 8px no grupo, com anel de 2px.

## O que muda no código

- Deixa de ser proxy do `@shadcn/avatar`. Os nomes das peças são os mesmos, então quem já importava `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount` e `AvatarBadge` continua compilando; o visual muda (iniciais em `secondary`, peso 500, borda por cima da foto).
- **A decidir pela UX:** cor por pessoa nas iniciais; lista dos nomes do "+N" ao clicar.
