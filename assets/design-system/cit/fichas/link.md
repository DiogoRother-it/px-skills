# Link

**Para que serve:** levar a pessoa a outra página, outro endereço ou um ponto da mesma página, com um texto clicável, dentro de um parágrafo ou sozinho.
**Status:** `stable` · **Implementação de referência:** React (@cit), no fim da ficha

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| A pessoa vai para outra página ou endereço (muda a URL) | A ação salva, envia, exclui ou muda dados → **Button** (Guia 5) |
| Referência interna ou externa dentro de um texto ("Veja a política de SLA") | A ação faz algo na tela, sem mudar o endereço, com baixo destaque ("Limpar filtros", "Ver mais") → **Button**, variante `link` (Guia 5) |
| Ir para outra página como ação principal da tela ("Novo chamado" que abre o cadastro): continua sendo link, com aparência de botão | Navegação principal do produto → **cabeçalho global** e **Navigation Menu** |
| Um ponto da mesma página (âncora) | O caminho até a página atual → **Breadcrumb** |
| | Trocar de conteúdo na mesma página sem mudar o endereço → **Tabs** (Guia 2) |

**Parecidos:** Guia 5 (ir ou fazer). Se muda o endereço, é Link; se faz algo na tela, é Button. A aparência não decide.

## Qual usar (Guia 5)

| Situação | Use |
|---|---|
| Ir para outra página ou endereço (muda a URL) | **Link** |
| Ir para outra página como ação principal da tela ("Novo chamado" que abre o cadastro) | **Link** com aparência de botão: continua sendo link |
| Executar uma ação (salvar, filtrar, abrir um painel) | Button |
| Ação de baixo destaque, dentro de um texto ou ao lado de um campo ("Limpar filtros", "Ver mais") | Button, variante Link |

## Variantes e tamanhos

Um componente só, que serve nos dois usos:

| Uso | Identificador | Quando usar |
|---|---|---|
| No texto | `inline` | Dentro de um parágrafo, de uma ajuda de campo ou de uma mensagem |
| Sozinho | `standalone` | Isolado, fora de um texto: "Ver todos os chamados", ao pé de um card |

| Opção | Identificador | O que faz |
|---|---|---|
| Externo | `external` | Abre em outra aba, com o ícone `arrow-up-right` no fim e o aviso ao leitor de tela |

**Tamanho:** o Link não tem tamanho próprio. Usa o tamanho do texto em volta.

**Link com aparência de botão:** quando a ida a outra página é a ação principal da tela, o link ganha o desenho de um Button (variante e tamanho da ficha do Button) e continua sendo link (`<a href>`). As regras de cor, medida e estado são as do Button.

## Especificação

**Anatomia**

1. Texto do link: na cor do link. No texto (`inline`), sublinhado sempre; sozinho (`standalone`), sublinhado só no hover e no foco (decidido em 20/12/2026).
2. Sublinhado, afastado 4px do texto: sempre no `inline`; no `standalone`, no hover e no foco.
3. Ícone de saída (só externo): `arrow-up-right`, no fim.
4. Aviso ao leitor de tela (só externo): "(abre em nova aba)", fora da tela.
5. Contorno de foco.

**Medidas**

| Parte | Medida | Origem |
|---|---|---|
| Espaço entre o texto e o ícone | 4px | `gap-1` |
| Ícone de saída | 16px | decisão 7 (ícone em controles) |
| Afastamento do sublinhado | 4px | `underline-offset-4` |
| Raio do contorno de foco | 4px | `rounded-sm` (o `--radius` menos 4px) |
| Contorno de foco | 2px em `--ring`, afastado 2px | `--focus-ring-width`, `--focus-ring-offset` (decisão 18) |

**Cores por estado**

| Estado | Texto | Sublinhado |
|---|---|---|
| Padrão | `--primary-ink` (decidido em 21/12/2026) | sim no `inline`; não no `standalone` |
| Hover | `--primary-ink` | sim |
| Foco | `--primary-ink`, com o contorno de 2px em `--ring` | sim |

Com a preferência "Sublinhar links" do painel de acessibilidade, todo link de texto fica sublinhado também em repouso (ficha do Accessibility Panel).

**Tipografia:** o tamanho e a altura de linha do texto em volta, com peso 500. Sozinho, o mesmo do bloco em que está (no corpo, `text-body` com peso 500, o que dá `text-label`, 14/20px).

## Conteúdo

- **O texto diz para onde vai:** "Ver a política de SLA", "Chamado 1042". Nunca "clique aqui" ou "saiba mais" sem o destino.
- **Curto**, sem repetir a frase inteira dentro do link.
- **Abre em outra aba:** ícone `arrow-up-right` no fim, sempre (Guia 5), e o aviso "abre em nova aba" ao leitor de tela.
- Primeira letra maiúscula quando abre a frase; no meio do texto, segue o texto. Sem caixa alta e sem travessão.

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Padrão | `--primary-ink`; sublinhado no `inline`, sem sublinhado no `standalone` (decidido em 20/12/2026) | Sempre |
| Hover | Sublinhado | Ponteiro em cima |
| Foco | Sublinhado e contorno de 2px em `--ring`, afastado 2px (decisão 18) | Navegando pelo teclado |

**Link desabilitado não existe:** link que não leva a lugar nenhum some da tela (decidido em 18/12/2026).

## Comportamento e teclado

- **Tab** chega ao link; **Enter** segue o link (Espaço não, como em todo link do navegador).
- Externo: abre em nova aba, com `rel="noopener noreferrer"`.
- O link nunca executa ação que muda dados. Se a pessoa precisa salvar, enviar ou excluir, é Button.

## Responsivo

- O link acompanha o texto em qualquer largura.
- Abaixo de 768px, o link sozinho, fora de um texto, segue a área de toque de 44 × 44px da decisão 18. O link no meio de um parágrafo segue a linha do texto: é a exceção do WCAG 2.5.8 para alvo dentro de uma frase.

## Acessibilidade

- É um link de verdade (`<a href>`), para o leitor de tela anunciar "link" e o navegador oferecer abrir em outra aba.
- O nome acessível é o texto do link: tem de fazer sentido fora da frase.
- Externo: o ícone é decorativo (`aria-hidden`) e o aviso "abre em nova aba" entra no nome, por um texto só para leitor de tela.
- A cor não é o único sinal: no meio do texto o link é sempre sublinhado, porque a cor dele contra o texto em volta não chega a 3:1 (WCAG 1.4.1, decidido em 20/12/2026); sozinho, o lugar diz que é link, e o sublinhado aparece no foco e no hover. A preferência "Sublinhar links" deixa o sublinhado fixo para quem precisa.
- Foco sempre visível. Nunca tire o contorno de foco.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| "Ver a política de SLA" | "Clique aqui" |
| Link para ir à Matriz | Button que troca de página |
| Button para Salvar | Link que salva ou exclui |
| `arrow-up-right` e "abre em nova aba" no link externo | Link que abre outra aba sem avisar |
| "Novo chamado" como link com aparência de botão, quando abre o cadastro | Button com navegação feita à mão para abrir o cadastro |

## Implementação React (@cit)

**Arquivo:** `registry/cit/ui/link.tsx`. Exporta `Link`, o `<a>` nativo estilizado (não vem do shadcn).

| Prop | O que é |
|---|---|
| `href` | O destino |
| `external` | Abre em nova aba: ícone `ArrowUpRight` de 16px, `target="_blank"`, `rel="noopener noreferrer"` e o aviso só para leitor de tela |
| `externalLabel` | Texto do aviso (padrão "abre em nova aba") |
| `variant` | `inline` (padrão, no texto) ou `standalone` (sozinho, fora de um texto) |
| `disabled` | `@deprecated`: sai do DS (link sem destino some da tela). Até a próxima versão maior: sem `href`, `tabIndex={-1}`, `aria-disabled` |
| demais props de `a` | Vão para o `<a>` |

```tsx
<p>
  Leia a <Link href="/politicas/sla">política de SLA</Link> antes de abrir o chamado.
</p>

<Link href="https://status.exemplo.com.br" external variant="standalone">
  Status dos serviços
</Link>
```

Link com aparência de botão: use o `Button` com `render={<a href="…" />}` (ficha do Button).

O que o React já faz sozinho:
- Cor `text-primary-ink`, peso `font-medium`, `underline-offset-4`, foco com `focus-ring`. O `inline` tem `underline` sempre; o `standalone`, só no hover e no foco.
- No externo, o ícone, a nova aba com `rel` seguro e o texto `sr-only` " (abre em nova aba)".
- `inline` é `display: inline`: o link longo quebra a linha junto com o texto em volta. `standalone` é `inline-flex` com `touch-target` (44px abaixo de 768px).
- No desabilitado (que sai do DS), tira o `href`, tira do Tab e aplica `text-disabled-text` sem sublinhado.
- `data-slot="link"`. A preferência "Sublinhar links" do tema vale para todo `a[href]` que não é botão, e o Link entra nela.

## O que muda no código

Nada pendente.
