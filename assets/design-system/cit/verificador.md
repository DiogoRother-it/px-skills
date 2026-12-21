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

## O que ele não confere

Regra que depende de contexto fica com a ficha e com quem revisa: qual componente usar (guias de escolha), a ordem dos botões, o texto de cada estado, a acessibilidade de teclado e de leitor de tela, e se a tela usa a Casca de página e o Cabeçalho global.

## Quem roda

- **PX:** antes de entregar o protótipo e antes do handoff, com `--estrito`. O px-proto e o px-handoff pedem.
- **Dev:** no CI do produto, com `--estrito`, depois que a migração zerar os avisos.
- **IA do produto:** a skill cit-fichas pede para rodar depois de montar uma tela.
