# Verificador do @cit

Decidido em 18/12/2026.

**O que é.** Um script que confere o código do produto contra as regras do Design System @cit que dá para checar por máquina. Ele aponta o arquivo, a linha, o trecho e o que usar no lugar. Não corrige sozinho.

**Por que existe.** As regras do DS valem para qualquer stack, mas até aqui só o repositório do @cit era conferido. Um produto podia usar `shadow-sm`, uma cor escrita à mão ou `px-[58px]` sem aviso. Foi assim que o protótipo do ITSM ficou com 58px de padding no cabeçalho.

## Como usar

1. Instale no produto: `npx shadcn add @cit/check`. O script vai para `scripts/cit-check.mjs`. Num produto sem o shadcn, copie o arquivo `registry/cit/check/cit-check.mjs` do repositório do @cit para a mesma pasta.
2. Rode: `node scripts/cit-check.mjs src` (troque `src` pela pasta do código; dá para passar mais de uma).
3. **Por padrão, só avisa:** lista os problemas e sai com sucesso, para não travar quem está migrando.
4. **No CI e antes do handoff, use `--estrito`:** qualquer problema faz o comando falhar.

| Opção | O que faz |
|---|---|
| `--estrito` | Sai com erro se achar qualquer problema |
| `--incluir-ui` | Confere também `components/ui/`, onde ficam os componentes do @cit copiados (pulada por padrão) |
| `--json` | Saída em JSON, para ferramentas |

**Exceção pontual:** um comentário `cit-check-ignore` na linha (ou `cit-check-ignore-next-line` na linha de cima) pula aquela linha. Use só com motivo escrito no comentário.

Pasta errada ou vazia faz o script parar com erro, para nunca sair verde sem ter conferido nada.

## O que ele confere

Varre `.tsx`, `.ts`, `.jsx`, `.js`, `.vue`, `.svelte`, `.html`, `.css` e `.scss`. As regras de classe olham só o texto entre aspas (className, class, cn(), cva()).

| Regra | O que aponta | Use no lugar | Fonte da regra |
|---|---|---|---|
| `cor-fora-do-token` | Cor escrita à mão: `bg-[#eef0f4]`, `text-[rgb(...)]`, `color: #ff0000` no CSS | Token semântico (`bg-primary`, `text-muted-foreground`, `var(--destructive)`). Cor derivada de token (`oklch(from var(--primary) ...)`) passa | Fundamentos, seções 1 e 11 |
| `paleta-do-tailwind` | Cor da paleta do Tailwind: `bg-blue-500`, `text-zinc-400` | Token semântico | Fundamentos, seção 1 |
| `sombra-fora-do-token` | `shadow`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl` | `shadow-flat`, `shadow-card`, `shadow-priority`, `shadow-modal`, `shadow-header-bottom` | Fundamentos, seção 7 |
| `espaco-fora-do-grid` | Espaçamento fora do grid de 8px: `p-3`, `gap-1.5`, `px-[58px]` | Múltiplos de 8px (`p-2`, `p-4`, `gap-2`); 4px só como mínimo | Fundamentos, seção 3 |
| `fonte-fora-da-escala` | Tamanho fora da escala (`text-[13px]`) e peso acima de semibold (`font-black`) | `text-xs`, `text-sm`, `text-base`...; até `font-semibold` | Fundamentos, seção 2 |
| `raio-fora-da-escala` | Raio escrito à mão: `rounded-[10px]`. Valor a partir de `var(--radius)` passa | `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-full` | Fundamentos, seção 6 |
| `travessao` | Travessão (— ou –) no texto da interface | Vírgula, dois-pontos ou ponto | Diretrizes de engenharia |
| `componente-que-saiu` | Import de `drawer`, `toast`, `native-select` ou `spinner` | `sheet`, `sonner`, `select`, `loading` | Fichas, nomes antigos |
| `tema-desatualizado` | Um componente em `components/ui/` usa um token do @cit que o CSS do produto não define: `--z-overlay`, `--duration-base`. O navegador não avisa; a camada, a animação ou a cor só não aparece | Atualize o tema (`npx shadcn add @cit/theme`) e confira se as cores do produto continuam | Fundamentos, tokens |

A regra `tema-desatualizado` só roda quando a pasta conferida tem o CSS do tema (algum arquivo que define `--primary`).

## Lint do produto

Alguns componentes exportam, no mesmo arquivo, o componente e um hook ou uma constante dele. O `react-refresh/only-export-components` acusa isso, e não é defeito: só afeta a atualização da tela durante o desenvolvimento. Desligue a regra para `components/ui/`, em vez de separar os arquivos do DS. Faça o mesmo com o `react-hooks/set-state-in-effect`, que acusa componentes que leem a tela ao montar (o Combobox e o Cabeçalho global, por exemplo).

## O que ele não confere

Regra que depende de contexto fica com a ficha e com quem revisa: qual componente usar (guias de escolha), um overlay por vez, a ordem dos botões, o texto de cada estado, a acessibilidade de teclado e de leitor de tela, e se a tela usa a Casca de página e o Cabeçalho global. Zero problema aqui não quer dizer que a tela segue as fichas: a última linha do resultado lembra isso.

**Overlay sobre overlay** é avisado em outro lugar: o próprio Sheet, Dialog ou Alert Dialog escreve no console, só em desenvolvimento, quando abre sobre outro fora da exceção do Guia 3. Assim o aviso aparece mesmo quando o segundo painel vem de outro componente.

## Quem roda

- **PX:** antes de entregar o protótipo e antes do handoff, com `--estrito`. O px-proto e o px-handoff pedem.
- **Dev:** no CI do produto, com `--estrito`, depois que a migração zerar os avisos.
- **IA do produto:** a skill cit-fichas pede para rodar depois de montar uma tela.
