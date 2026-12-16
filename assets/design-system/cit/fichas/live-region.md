# Live Region e Announcer

**Para que serve:** anunciar ao leitor de tela uma mudança na tela sem mover o foco: "12 resultados", "Filtro removido", "3 selecionados", "Rascunho salvo".
**Status:** `beta` · **Código:** `registry/cit/ui/live-region.tsx`

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A contagem de resultados muda depois de buscar ou filtrar | A pessoa precisa agir agora (erro que bloqueia) → **Alert** na página ou **Alert Dialog** |
| Uma ação termina sem mudar o lugar do foco (remover uma ficha, salvar um rascunho) | O resultado de uma ação já vira toast → o **Sonner** anuncia |
| | O carregamento de um botão → o próprio **Button** anuncia (Guia 8) |

## Anatomia

| Peça | Para que |
|---|---|
| `LiveRegion` | Região que fica na tela e anuncia o próprio texto quando muda (a contagem). Escondida por padrão; `visible` mostra |
| `announce(mensagem)` | Função que anuncia de qualquer lugar, sem texto visível. Funciona fora do React |
| `useAnnouncer()` | O mesmo, dentro de componente; usa o provedor se houver |
| `AnnouncerProvider` | Opcional, na raiz do app: monta as regiões desde o início |

## Variantes

| Prioridade | Prop | Quando |
|---|---|---|
| Educada (padrão) | `politeness="polite"` | Quase tudo: espera a pessoa terminar o que está ouvindo |
| Urgente | `politeness="assertive"` | Só erro que pede ação imediata: interrompe |

## Conteúdo

- Frase curta, com o resultado: "12 chamados", "Filtro Status: Aberto removido". Sem "com sucesso".
- Uma mensagem por evento. Não anuncie cada tecla nem cada pedaço de texto que chega.

## Comportamento

- A região precisa existir antes da mensagem: o `LiveRegion` fica montado desde o início (vazio, se for o caso). O `announce` limpa, espera 100ms e escreve, para a mesma mensagem ser lida de novo; depois de 7s, esvazia.
- Sem provedor, o `announce` cria as regiões no fim do `body` na primeira chamada.

## Acessibilidade

- `role="status"` (educada) ou `role="alert"` (urgente), com `aria-live` e `aria-atomic`.
- O foco nunca se move.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "12 chamados" ao filtrar | Anunciar a lista inteira |
| `assertive` só para erro | `assertive` para tudo |

## A decidir pela UX

- Pôr o `AnnouncerProvider` na casca do `@cit/app` por padrão.

## O que muda no código

- Componente novo (decisão 20). Button, Sheet e Message têm as próprias regiões; podem passar a usar esta.
