# Live Region e Announcer

**Para que serve:** anunciar ao leitor de tela uma mudança na tela sem mover o foco: "12 resultados", "Filtro removido", "3 selecionados", "Rascunho salvo".
**Status:** `beta` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A contagem de resultados muda depois de buscar ou filtrar | A pessoa precisa agir agora (erro que bloqueia) → **Alert** na página ou **Alert Dialog** |
| Uma ação termina sem mudar o lugar do foco (remover uma ficha, salvar um rascunho) | O resultado de uma ação já vira toast → o **Sonner** anuncia |
| | O carregamento de um botão → o próprio **Button** anuncia (Guia 8) |

## Partes

| Peça | Para que |
|---|---|
| Região (Live Region) | Região que fica na tela e anuncia o próprio texto quando muda (a contagem). Escondida por padrão; pode ficar visível |
| Anunciador (Announcer) | Uma função que anuncia de qualquer lugar, sem texto visível. Funciona sem depender do framework da tela |
| Provedor do anunciador | Na raiz do app: monta as regiões do anunciador desde o início. Vem por padrão na casca do app (`@cit/app`) (decidido em 17/12/2026) |

## Variantes

| Prioridade | Identificador | Quando |
|---|---|---|
| Educada (padrão) | `polite` | Quase tudo: espera a pessoa terminar o que está ouvindo |
| Urgente | `assertive` | Só erro que pede ação imediata: interrompe |

## Especificação

**Anatomia**

1. Região: um elemento com `role` e `aria-live`, vazio até a mensagem chegar.
2. Mensagem: o texto escrito na região.

O anunciador usa duas regiões fixas, uma `polite` e uma `assertive`, ambas escondidas.

**Atributos**

| Prioridade | `role` | `aria-live` | `aria-atomic` |
|---|---|---|---|
| `polite` | `status` | `polite` | `true` (lê a região inteira a cada mudança; a região pode desligar) |
| `assertive` | `alert` | `assertive` | `true` |

**Medidas**

Escondida pela técnica `sr-only` (1px recortado, ver ficha do Visually Hidden). A região visível não tem medida própria: herda do lugar onde está.

**Cores e tipografia**

Nenhuma própria.

**Tempos**

| Momento | Valor |
|---|---|
| Entre limpar a região e escrever a mensagem | 100ms (é o que faz a mesma mensagem ser lida de novo) |
| Até a região esvaziar | 7s depois de escrever (para o texto velho não ficar no caminho de quem navega) |
| Mensagem nova antes do fim | cancela os tempos da anterior e recomeça |

## Conteúdo

- Frase curta, com o resultado: "12 chamados", "Filtro Status: Aberto removido". Sem "com sucesso".
- Uma mensagem por evento. Não anuncie cada tecla nem cada pedaço de texto que chega.
- Mensagem vazia não anuncia.

## Comportamento

- A região precisa existir antes da mensagem: a região fica montada desde o início (vazia, se for o caso), porque a região que nasce já com o texto não é lida pela maioria dos leitores de tela. O anunciador limpa, espera 100ms e escreve, para a mesma mensagem ser lida de novo; depois de 7s, esvazia.
- O provedor vem por padrão na casca do app (`@cit/app`) (decidido em 17/12/2026). Sem provedor (fora da casca), o anunciador cria as duas regiões no fim do `body` na primeira chamada.

## Acessibilidade

- `role="status"` (educada) ou `role="alert"` (urgente), com `aria-live` e `aria-atomic`.
- O foco nunca se move.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "12 chamados" ao filtrar | Anunciar a lista inteira |
| `assertive` só para erro | `assertive` para tudo |

## Implementação React (@cit)

Arquivo: `registry/cit/ui/live-region.tsx`.

| Peça | Componente |
|---|---|
| Região | `LiveRegion` (props `politeness`, `atomic`, `visible`; padrão `polite`, `true`, `false`) |
| Anunciador | `announce(mensagem, { politeness })`, função que funciona fora do React |
| Anunciador dentro de componente | `useAnnouncer()`; usa o provedor se houver |
| Provedor | `AnnouncerProvider` |

Os tempos são as constantes `WRITE_DELAY` (100) e `CLEAR_AFTER` (7000). As regiões do anunciador têm `data-slot="announcer"`.

## O que muda no código

- Componente novo (decisão 20). Button, Sheet e Message têm as próprias regiões; podem passar a usar esta.
- **Provedor na casca:** a casca do app (`@cit/app`) ainda não monta o provedor do anunciador. Passa a montar por padrão.
