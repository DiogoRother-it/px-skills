# Code editor

**Para que serve:** escrever ou ler um trecho de código, com números de linha e cores da sintaxe: o script que roda no servidor, uma expressão, uma configuração em texto.
**Status:** `beta` (0.0.0) · **Implementação de referência:** React (@cit), no fim da ficha. Rótulo, ajuda e erro seguem a ficha do [Field](field.md)

## Use quando / Não use quando

| Use quando | Não use quando, e use |
|---|---|
| O valor é código que alguém vai executar ou conferir (janela "Executar script") | O texto é para pessoas lerem (observação, justificativa) → **Textarea** (Guia 6) |
| A pessoa precisa achar uma linha pelo número, por exemplo a do erro | O texto precisa de negrito, listas ou links → **Rich Text Editor** (Guia 6) |
| | O valor cabe numa linha (código do chamado, chave) → **Input** |
| | O código só aparece citado numa frase → texto com a fonte de código, sem campo |

**Script nunca vai em editor rico:** a formatação entra no meio do código e ele deixa de rodar.

**Parecidos:** Guia 6 (texto longo). Regras gerais de campo na ficha do **Field**.

## Variantes

O Code editor não tem variante visual. O que muda é a linguagem das cores.

| Linguagem | Identificador | Quando usar |
|---|---|---|
| JavaScript | `javascript` (padrão) | Script |
| Texto | `text` | Código de outra linguagem: números de linha, sem cores |

Linguagem nova entra pelo DS, e não numa tela só.

## Tamanhos

Um tamanho: 200px de altura inicial, crescendo com o código até 320px; dali, rola por dentro. É a mesma regra do Textarea. O somente leitura mostra o código inteiro, sem altura mínima nem máxima.

## Especificação

### Anatomia

| # | Parte | Obrigatória |
|---|---|---|
| 1 | Rótulo (do Field) | Sim, sempre visível |
| 2 | Caixa do campo | Sim |
| 3 | Números de linha, à esquerda, separados por uma linha de 1px | Sim |
| 4 | Código | Sim |
| 5 | Dica do teclado, no lugar da ajuda | Sim no campo que se edita; sai no desabilitado e no somente leitura |
| 6 | Erro (do Field) | Não. No lugar da dica, dizendo a linha |

### Medidas

| Medida | Valor | Origem |
|---|---|---|
| Altura | 200px, crescendo até 320px | `min-h-50`, `max-h-80` |
| Padding vertical | 8px | |
| Coluna dos números | 40px no mínimo, número à direita, a 8px da linha divisória | |
| Recuo do código | 8px depois da linha divisória | |
| Recuo de um nível | 2 espaços | |
| Raio | 8px | `rounded-md` |
| Borda | 1px | `border` |
| Fonte | a de código; 14px com linha de 20px a partir de 768px, 16px com linha de 24px abaixo; sem ligaduras | `font-mono` |
| Sombra | `--sh-flat` | `shadow-flat` |

### Cores por estado

| Estado | Fundo | Texto | Borda |
|---|---|---|---|
| Padrão | `--background` (no escuro, `--input` a 30%) | `--foreground` | `--input` |
| Foco | igual ao padrão; a linha do cursor em `--muted` | igual ao padrão | não muda; contorno de 2px em `--ring`, afastado 2px |
| Erro | igual ao padrão; a linha do erro em `--destructive-bg` e o número dela em `--destructive-ink` | igual ao padrão | `--destructive` |
| Desabilitado | `--disabled-bg` | `--disabled-text`, sem as cores da sintaxe | `--disabled-border`, sem sombra |
| Somente leitura | nenhum | igual ao padrão, com as cores | nenhuma, sem sombra |

**Cores da sintaxe**, no claro e no escuro:

| Parte do código | Cor |
|---|---|
| Palavra-chave (`var`, `for`, `if`) | `--info-ink` |
| Texto entre aspas | `--success-ink` |
| Número, verdadeiro, falso e nulo | `--warning-ink` |
| Comentário e número da linha | `--muted-foreground` |
| O resto | `--foreground` |

## Conteúdo

- **Rótulo:** o que o código é: "Script", "Expressão".
- **Dica do teclado:** "Tab sai do campo. Para recuar a linha, use Ctrl + ] e Ctrl + [." No Mac, "Cmd". Se a tela escrever uma ajuda própria, ela substitui a dica: inclua o teclado nela.
- **Erro com a linha e o que falta:** "Linha 2: falta fechar as aspas.", e não "Erro de sintaxe". Um erro por vez, o primeiro.
- **Vazio no somente leitura:** "Não informado".

## Estados

| Estado | Como fica | Quando |
|---|---|---|
| Carregando | O código já aparece e já se edita, sem cores nem números; o foco e o cursor ficam onde estavam quando o editor chega | O editor ainda está baixando |
| Não baixou | Campo de várias linhas comum, com a fonte de código, editável | A rede falhou |
| Padrão | Números de linha e cores | Sempre |
| Foco | Contorno e a linha do cursor marcada | Campo com o cursor |
| Erro | Borda de erro, linha marcada e mensagem embaixo | O código não passou na validação |
| Desabilitado | Cinza, sem cores, fora do Tab | O campo não se aplica agora |
| Somente leitura | Sem caixa, com números e cores; dá para selecionar e copiar | O código existe e a pessoa não pode mudar |

## Validação

- O editor não confere o código sozinho: quem valida é o produto, em geral no servidor.
- O erro aparece quando a resposta chega, com a linha marcada, e some quando o código fica válido.
- A marca acompanha a linha enquanto a pessoa edita acima dela.

## Comportamento

- **Tab sai do campo**, e Shift + Tab volta. O editor nunca prende quem usa teclado.
- **Recuar a linha:** Ctrl + ] aumenta, Ctrl + [ diminui (Cmd no Mac). Enter mantém o recuo da linha de cima.
- **Enter quebra a linha**, nunca envia nem executa.
- **Desfazer e refazer:** os atalhos do sistema.
- **Colar** entra como texto puro, sem formatação.
- **Sem corretor ortográfico**, sem maiúscula automática e sem tradução do navegador.
- **Linha longa** rola de lado dentro do campo: quebrar mudaria a leitura do código.
- **Num Dialog ou Sheet, Esc fecha a superfície**, com o aviso de descarte se algo mudou (ficha do Unsaved Guard).

## Responsivo

- No celular, a fonte sobe para 16px, para o navegador não dar zoom ao tocar.
- O campo ocupa a largura toda e a linha longa rola dentro dele.
- **Em árabe, o código continua da esquerda para a direita**, com os números à esquerda. O rótulo e a dica seguem o idioma.

## Acessibilidade

- O nome acessível vem do rótulo; clicar nele leva o cursor ao campo.
- O leitor de tela encontra um campo de texto de várias linhas, com a dica do teclado ou o erro na descrição. Os números de linha não são lidos: por isso a mensagem de erro diz a linha.
- A cor não é a única pista: o código se lê igual sem ela, e o erro tem borda, linha marcada e mensagem.
- Contraste de 4,5:1 no mínimo em todas as cores da sintaxe, no claro e no escuro.

## Faça / Não faça

| Faça | Não faça |
|---|---|
| Code editor para o script da janela "Executar script" | Rich Text Editor para script |
| "Linha 2: falta fechar as aspas." | "Script inválido" |
| Somente leitura para mostrar o script que já rodou | Desabilitado para um script que a pessoa precisa copiar |
| Botão "Executar" no rodapé, depois de "Cancelar" | Executar ao apertar Enter |

## Implementação React (@cit)

**Arquivos:** `registry/cit/ui/code-editor.tsx` (o campo) e `registry/cit/lib/code-editor-view.ts` (o motor, sobre o CodeMirror 6, licença MIT). Instale com `npx shadcn add @cit/code-editor`.

| Contrato | No React |
|---|---|
| Valor | `value` e `onChange(texto)`, texto puro com quebra de linha `\n` |
| Linguagem | `language="javascript"` (padrão) ou `"text"` |
| Linha com erro | `errorLine` (a partir de 1), com a mensagem no `error` do `Field` |
| Desabilitado, somente leitura | `disabled`, `readOnly` |
| Textos | `labels`: `keyboardHint(tecla)` e `empty` (padrão em `DEFAULT_CODE_EDITOR_LABELS`) |
| Outros | `placeholder`, `autoFocus`, `className` e os `aria-*` |

- **Carrega sob demanda:** o motor só baixa quando um editor aparece na tela. Não importe `code-editor-view` direto: um import estático o leva para o pacote inicial.
- A dica vira a ajuda do Field por `useFieldControlHint`; fora de um Field, o próprio campo a desenha.
- O recuo é o `defaultKeymap` do CodeMirror. O `indentWithTab` fica de fora de propósito.

```tsx
<Field error={erro && `Linha ${erro.linha}: ${erro.mensagem}`} required>
  <FieldLabel>Script</FieldLabel>
  <FieldControl>
    <CodeEditor value={script} onChange={setScript} errorLine={erro?.linha} />
  </FieldControl>
</Field>
```

**Testes:** `tests/code-editor.test.tsx`.

## O que muda no código

Nada pendente.
