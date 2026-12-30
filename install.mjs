#!/usr/bin/env node
// Instalador das skills PX + docs de design system num repo de produto.
// Uso: rodar DENTRO do repo alvo (o diretório de trabalho vira o destino).
//   npx github:DiogoRother-it/px-skills
// ou, após publicar no npm:
//   npx @centralit/px-skills

import { fileURLToPath } from "node:url"
import { dirname, join, relative } from "node:path"
import { createHash } from "node:crypto"
import {
  copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync,
} from "node:fs"

const PKG = dirname(fileURLToPath(import.meta.url))
const TARGET = process.cwd()

// Cópia recursiva própria. NÃO usar fs.cpSync aqui: no Node 24 (Windows) a versão
// nativa e recursiva do cpSync corrompe o encoding do destino quando o caminho tem
// caractere fora do ASCII ("Relatórios" virava "RelatÃ³rios"), sem lançar erro —
// o instalador contava as skills, e elas iam parar numa pasta irmã com nome quebrado.
// copyFileSync passa pelo mesmo caminho de writeFileSync, que nunca teve o problema.
// copyFileSync também sobrescreve por padrão, então reinstalar não lança exceção.
const copyDir = (src, dest) => {
  mkdirSync(dest, { recursive: true })
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    const s = join(src, entry.name), d = join(dest, entry.name)
    if (entry.isDirectory()) copyDir(s, d)
    else copyFileSync(s, d)
  }
}
const fail = (m) => { console.error(`\x1b[31m✖\x1b[0m ${m}`); process.exit(1) }

// Versão: fonte única é o package.json. Nunca escreva o número à mão aqui.
const VERSION = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8")).version

const c = { g: "\x1b[32m", y: "\x1b[33m", b: "\x1b[36m", d: "\x1b[2m", x: "\x1b[0m" }
const log = (m) => console.log(m)
const ok = (m) => log(`${c.g}✓${c.x} ${m}`)
const info = (m) => log(`${c.b}·${c.x} ${m}`)
const warn = (m) => log(`${c.y}!${c.x} ${m}`)

log(`\n${c.b}Instalador de skills PX — Central IT${c.x}`)
log(`${c.d}destino: ${TARGET}${c.x}\n`)

// 1. Skills → <target>/.claude/skills/
const skillsSrc = join(PKG, "skills")
const skillsDest = join(TARGET, ".claude", "skills")
mkdirSync(skillsDest, { recursive: true })

// Marca da versão já instalada neste repo — é o que permite resumir só o delta.
const stampPath = join(skillsDest, ".px-skills-version")
const prev = existsSync(stampPath) ? readFileSync(stampPath, "utf8").trim() : null
let nSkills = 0
const faltando = []
for (const name of readdirSync(skillsSrc)) {
  const src = join(skillsSrc, name)
  if (!statSync(src).isDirectory()) continue
  const dest = join(skillsDest, name)
  copyDir(src, dest)
  // Verificação pós-cópia: contar só o que chegou de fato no destino. "N skills
  // instaladas" sem conferir o arquivo é o falso verde que a 1.17.1 corrigiu.
  if (existsSync(join(dest, "SKILL.md"))) nSkills++
  else faltando.push(name)
}
if (faltando.length) {
  fail(`${faltando.length} skill(s) não chegaram ao destino: ${faltando.join(", ")}\n` +
       `  esperado em ${skillsDest}\n` +
       `  nada foi marcado como instalado; verifique o caminho e rode de novo`)
}
ok(`${nSkills} skills instaladas em ${relative(TARGET, skillsDest) || ".claude/skills"}`)
writeFileSync(stampPath, VERSION + "\n")

// 2. Docs de design system → <target>/docs/design-system/, sempre os do @cit.
//
// Desde 2026-11-17 há um DS só: o @cit (GitLab, centralit/shadcn). O boilerplate-cit (GitHub,
// centralit-boilerplate, registry @centralit) foi descontinuado. O pacote traz os docs do @cit em
// assets/design-system/cit/, atualizados por scripts/sync-ds.mjs a cada versão.
//
// Pasta com components.json no registry @centralit recebe um aviso: está no DS antigo e precisa de
// um sandbox novo (px-setup). Os docs instalados continuam sendo os do @cit.
//
// SOBRESCREVE: a cópia que nunca era atualizada é o que fez cada projeto ter uma versão diferente do
// mesmo documento. A pasta é gerada, como .claude/skills/, e o ORIGEM.md diz de onde veio. Cópia
// antiga feita à mão (sem ORIGEM.md) e diferente vai para .anterior-<data>/ antes de ser trocada.
const acharComponentsJson = (dir, nivel = 0) => {
  const achados = []
  let entradas = []
  try { entradas = readdirSync(dir, { withFileTypes: true }) } catch { return achados }
  for (const e of entradas) {
    if (e.isFile() && e.name === "components.json") achados.push(join(dir, e.name))
    else if (e.isDirectory() && nivel < 2 && !["node_modules", "dist"].includes(e.name) && !e.name.startsWith("."))
      achados.push(...acharComponentsJson(join(dir, e.name), nivel + 1))
  }
  return achados
}
const usaDsAntigo = (arquivo) => {
  try {
    const regs = JSON.parse(readFileSync(arquivo, "utf8")).registries || {}
    return "@centralit" in regs && !("@cit" in regs)
  } catch { return false }
}
if (process.argv.some((a) => a.startsWith("--ds="))) info("--ds foi removido: o design system é sempre o @cit")
const antigos = acharComponentsJson(TARGET).filter(usaDsAntigo)
if (antigos.length) {
  warn("Pasta(s) no design system antigo (registry @centralit), descontinuado:")
  for (const a of antigos) warn(`  ${relative(TARGET, a)}`)
  warn("  o PX usa só o @cit: monte um sandbox novo com a px-setup")
}
const dsEscolhido = "cit", motivoDS = "único design system"
if (dsEscolhido) {
  const dsSrc = join(PKG, "assets", "design-system", dsEscolhido)
  const dsDest = join(TARGET, "docs", "design-system")
  const origem = JSON.parse(readFileSync(join(dsSrc, "ORIGEM.json"), "utf8"))
  mkdirSync(dsDest, { recursive: true })
  const origemMd = join(dsDest, "ORIGEM.md")
  const gerada = existsSync(origemMd)
  const anterior = gerada ? (readFileSync(origemMd, "utf8").match(/^\*\*Design system:\*\* (.+)$/m)?.[1] ?? null) : null
  const docs = readdirSync(dsSrc).filter((f) => f.endsWith(".md"))
  const backup = join(dsDest, `.anterior-${new Date().toISOString().slice(0, 10)}`)
  let nGuardados = 0
  for (const f of docs) {
    const dest = join(dsDest, f)
    if (!gerada && existsSync(dest) && readFileSync(dest, "utf8") !== readFileSync(join(dsSrc, f), "utf8")) {
      mkdirSync(backup, { recursive: true })
      copyFileSync(dest, join(backup, f))
      nGuardados++
    }
    copyFileSync(join(dsSrc, f), dest)
  }
  // Subpastas (fichas/): espelhadas, porque são geradas. Ficha que saiu da fonte sai do projeto.
  for (const sub of readdirSync(dsSrc, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const sDest = join(dsDest, sub.name)
    rmSync(sDest, { recursive: true, force: true })
    mkdirSync(sDest, { recursive: true })
    for (const f of readdirSync(join(dsSrc, sub.name)).filter((x) => x.endsWith(".md") || x.endsWith(".schema.json"))) copyFileSync(join(dsSrc, sub.name, f), join(sDest, f))
  }
  const ref = origem.commit
    ? `${origem.repo.replace(/\.git$/, "")}, commit \`${origem.commit.slice(0, 7)}\` (${origem.data?.slice(0, 10)})`
    : `${origem.repo.replace(/\.git$/, "")}, versão ${origem.versao}`
  writeFileSync(origemMd,
    `# Origem destes documentos\n\n` +
    `**Design system:** ${origem.rotulo}\n\n` +
    `Gerados pelo instalador das skills PX (v${VERSION}) a partir de ${ref}, pasta \`${origem.caminho}/\`.\n\n` +
    `**Não edite aqui.** A fonte é o repositório do design system: mude lá, e a próxima versão das skills\n` +
    `traz a mudança. Uma edição aqui some na próxima instalação.\n` +
    (origem.provisorio ? `\n⚠️ ${origem.provisorio}\n` : ""))
  ok(`docs de design system ${origem.rotulo} em docs/design-system/ (${motivoDS})`)
  if (anterior && anterior !== origem.rotulo) info(`  o projeto trocou de ${anterior} para ${origem.rotulo}`)
  if (nGuardados) warn(`  ${nGuardados} doc(s) antigo(s) e diferente(s) guardado(s) em ${relative(TARGET, backup)}/ antes da troca`)
  if (origem.provisorio) warn("  cópia provisória: a fonte ainda não publicou esta versão (ver docs/design-system/ORIGEM.md)")
}

// 2b. Hook de sessão → <target>/.claude/hooks/ + SessionStart no settings.json
// Avisa o UX quando as skills estão atrás, o sandbox não tem procedência ou falta
// o CIT_REGISTRY_TOKEN, ou se a pasta está no DS antigo. O hook é o que faz o aviso chegar sem ninguém precisar lembrar
// de rodar o instalador.
const hooksDest = join(TARGET, ".claude", "hooks")
mkdirSync(hooksDest, { recursive: true })
// copyFileSync sobrescreve o hook existente; o cpSync antigo lançava exceção não
// tratada na segunda instalação (cpSyncOverrideFile) e abortava o instalador aqui.
copyFileSync(join(PKG, "assets", "hooks", "check-versao.mjs"), join(hooksDest, "check-versao.mjs"))

const settingsPath = join(TARGET, ".claude", "settings.json")
const CMD = "node .claude/hooks/check-versao.mjs"
let settings = {}
let settingsOk = true
if (existsSync(settingsPath)) {
  try {
    settings = JSON.parse(readFileSync(settingsPath, "utf8"))
  } catch {
    // settings.json malformado: NÃO sobrescrever. Um settings quebrado desliga todas
    // as configurações daquele arquivo, e clobberar apagaria trabalho do time.
    settingsOk = false
    warn(".claude/settings.json existe mas não é JSON válido — hook não instalado")
    warn("  corrija o arquivo e rode o instalador de novo")
  }
}
if (settingsOk) {
  settings.hooks ||= {}
  settings.hooks.SessionStart ||= []
  const jaTem = settings.hooks.SessionStart.some((g) =>
    (g?.hooks || []).some((h) => h?.command === CMD),
  )
  if (!jaTem) {
    settings.hooks.SessionStart.push({
      hooks: [{ type: "command", command: CMD, timeout: 10 }],
    })
    writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n")
    ok("hook de sessão em .claude/hooks/ (avisa quando as skills ficam atrás)")
  } else {
    ok("hook de sessão atualizado em .claude/hooks/")
  }
}

// 3. Protocolo → <target>/docs/px-protocol.md
// Cópia sem edição (o hash bate com uma versão que já publicamos) é atualizada. Cópia
// editada pelo time é mantida: o texto novo não pode apagar trabalho de ninguém.
const semCR = (t) => t.replace(/\r\n/g, "\n")
const hash = (t) => createHash("sha256").update(semCR(t)).digest("hex")
const protoDest = join(TARGET, "docs", "px-protocol.md")
const protoSrc = join(PKG, "assets", "px-protocol.md")
const protoNovo = readFileSync(protoSrc, "utf8")
if (!existsSync(protoDest)) {
  mkdirSync(dirname(protoDest), { recursive: true })
  copyFileSync(protoSrc, protoDest)
  ok("protocolo em docs/px-protocol.md")
} else {
  const atual = hash(readFileSync(protoDest, "utf8"))
  const publicadas = JSON.parse(readFileSync(join(PKG, "assets", "px-protocol-versoes.json"), "utf8"))
  if (atual === hash(protoNovo)) info("docs/px-protocol.md já está na versão atual")
  else if (publicadas.includes(atual)) {
    copyFileSync(protoSrc, protoDest)
    ok("docs/px-protocol.md atualizado")
  } else warn("docs/px-protocol.md tem edição do time: mantido (compare com o do px-skills para atualizar)")
}

// 4. CLAUDE.md: ponteiro para o protocolo + bloco do design system
// O bloco vive entre marcadores e só ele é reescrito a cada instalação. Fora dele,
// nada do arquivo muda.
const claudeMd = join(TARGET, "CLAUDE.md")
const pointer = "\n## Protocolo PX/UX\n\nAs skills PX seguem o **Protocolo de Interação UX** e as **Skill Prompting Conventions** em [`docs/px-protocol.md`](docs/px-protocol.md). Leia antes de qualquer trabalho de UI.\n"
const INI = "<!-- px-skills:ds:inicio (gerado pelo instalador; edite fora dos marcadores) -->"
const FIM = "<!-- px-skills:ds:fim -->"
const bloco = `${INI}\n${semCR(readFileSync(join(PKG, "assets", "claude-md-ds.md"), "utf8")).trim()}\n${FIM}`
const claudeExistia = existsSync(claudeMd)
const claudeCru = claudeExistia ? readFileSync(claudeMd, "utf8") : "# CLAUDE.md\n"
const crlf = claudeCru.includes("\r\n")
let claudeTxt = semCR(claudeCru)
if (!claudeTxt.includes("docs/px-protocol.md")) claudeTxt = claudeTxt.trimEnd() + "\n" + pointer
const conta = (re) => (claudeTxt.match(re) || []).length
const nIni = conta(/<!-- px-skills:ds:inicio/g), nFim = conta(/<!-- px-skills:ds:fim -->/g)
const parDoBloco = /<!-- px-skills:ds:inicio[^\n]*-->[\s\S]*?<!-- px-skills:ds:fim -->/
if (nIni === 0 && nFim === 0) claudeTxt = claudeTxt.trimEnd() + "\n\n" + bloco + "\n"
else if (nIni === 1 && nFim === 1 && parDoBloco.test(claudeTxt)) claudeTxt = claudeTxt.replace(parDoBloco, () => bloco)
else warn("CLAUDE.md: marcadores do bloco px-skills:ds incompletos ou repetidos, bloco não atualizado")
const claudeFinal = crlf ? claudeTxt.replace(/\n/g, "\r\n") : claudeTxt
if (claudeFinal === claudeCru && claudeExistia) info("CLAUDE.md já está em dia")
else {
  writeFileSync(claudeMd, claudeFinal)
  ok(claudeExistia ? "CLAUDE.md atualizado (protocolo e regra do design system)" : "CLAUDE.md criado (protocolo e regra do design system)")
}

log(`\n${c.g}Pronto.${c.x} Abra o Claude Code neste repo e as skills aparecem no menu \`/\`:`)
log(`${c.d}  /px-setup · /px-start · /px-audit · /px-intake · /px-draw · /px-kickoff · /px-epic${c.x}`)
log(`${c.d}  /px-request · /px-change · /px-proto · /px-story · /px-handoff · /px-preview · /px-sync${c.x}`)
log(`${c.d}  /pm-context${c.x} ${c.y}(entrada das 22 skills de produto, pm-*)${c.x}`)
log(`${c.d}  /px-migrar-ds · /styleguide-de-produto${c.x} ${c.y}(produto de outra área: DS @cit + identidade)${c.x}`)
log(`${c.d}  /ark-produto${c.x} ${c.y}(conteúdo comercial do produto no ARK)${c.x}`)
log(`${c.d}  /ux-flows · /ux-persona${c.x} ${c.y}(execução — rodam sobre o produto ao vivo)${c.x}`)
log(`\n${c.y}Pré-requisito de UI:${c.x} a biblioteca de componentes (src/components/ui + tokens) precisa`)
log(`${c.d}  estar no repo — ela vem no bundle do design system, não neste pacote de skills.${c.x}`)
// 5. Resumo do que veio — só as versões que este repo ainda não tinha.
// Ao publicar uma versão nova: acrescente a chave aqui, 1 a 3 linhas de ~74 colunas.
// Isto é o resumo de leitura rápida; a íntegra vive no CHANGELOG.md.
const HIGHLIGHTS = {
  "1.40.0": [
    "A regra do design system vem no CLAUDE.md, num bloco que se atualiza sozinho.",
    "Lembrete das fichas ao abrir a sessao, inclusive em worktree.",
    "Protocolo sem edicao do time passa a ser atualizado na instalacao.",
    "Ficha nova: Code Editor, para script e codigo (@cit 65abd4c).",
  ],
  "1.39.0": [
    "Sheet com botao de expandir: a skill pergunta uma vez e vale para o produto todo.",
    "Menu do avatar: tour fora da Ajuda, e-mail, privacidade e termos.",
    "Mais em dois formatos e mascara de duracao (@cit f052ee3).",
  ],
  "1.38.8": [
    "PM no lugar de PO nas skills e no protocolo.",
    "px-tour sai da cadeia no protocolo: segue suspensa.",
  ],
  "1.38.7": [
    "@cit b756617: porcentagem da pilula e fundo da celula de acoes.",
  ],
  "1.38.6": [
    "@cit 377c4a3: bandeira do idioma com 18 x 12px, sem faixa branca.",
  ],
  "1.38.5": [
    "@cit 050c371: bandeira do idioma a esquerda, no lugar do icone.",
  ],
  "1.38.4": [
    "@cit 03a2536: Cabecalho global com o Mais do ITSM e idioma com bandeiras.",
    "Acoes de um item: CTA, secundaria e menu; Alert Dialog pequeno ate 448px.",
  ],
  "1.38.3": [
    "@cit 72e3606: cabecalho Acoes da Table com o fundo dos outros; botoes 32px.",
  ],
  "1.38.2": [
    "@cit 406cbbb: Table com a coluna Acoes do ITSM (CTA + menu).",
    "Mais acoes passa a usar os tres pontos na vertical.",
  ],
  "1.38.1": [
    "@cit bb93fa1: Toggle Group em pilulas para filtros rapidos.",
    "Batch Toast com os botoes abaixo da barra; Switch 20 x 32.",
  ],
  "1.38.0": [
    "@cit 1.8.0: Casca de pagina e Skip Link stable.",
    "No celular, o Tab do rodape empilhado passa primeiro pelo botao principal.",
  ],
  "1.37.1": [
    "@cit 1.7.1: check visivel no Multi-select e hover do Combobox corrigido.",
  ],
  "1.37.0": [
    "@cit 1.7.0: 95 componentes stable, guia de escrita e formatos e o",
    "  verificador. Somente leitura sem borda, Table em cartoes, --primary-ink.",
  ],
  "1.36.10": [
    "Correcao: os contratos dos blocos (.schema.json) chegam ao projeto.",
  ],
  "1.36.9": [
    "Casca de pagina (fundo --page, toasts abaixo do cabecalho) e contrato",
    "  dos espacos dos blocos em JSON Schema.",
  ],
  "1.36.8": [
    "Correcao na ficha do Cabecalho global (texto da Conta e indice).",
  ],
  "1.36.7": [
    "Blocos do @cit: Cabecalho global (com o + e a Ajuda na conta), acesso,",
    "  excecao e IA. O produto so preenche os espacos.",
  ],
  "1.36.6": [
    "Regras de sombra: mapa de elevacao por tipo de elemento no @cit.",
  ],
  "1.36.5": [
    "Fichas do teste 3: Toast, padrao de Endereco, formulario em pagina e",
    "  falha ao salvar pela causa.",
  ],
  "1.36.4": [
    "Fichas sem pontos em aberto: decisoes da UX de 17/12 e a ordem do Tab.",
  ],
  "1.36.3": [
    "Fichas em dia com o @cit 1.5.3 (campos de 40px, Badge 24px, cabecalho 56px).",
  ],
  "1.36.2": [
    "Fichas em dia com o @cit 1.5.2 (navegacao no cabecalho global, Table).",
  ],
  "1.36.1": [
    "Margem lateral do corpo e do cabecalho global: 16px no celular e 24px",
    "  de 768px em diante (@cit 1.5.1).",
  ],
  "1.36.0": [
    "DS como contrato sem stack (@cit 1.5.0, decisao 22). px-proto explora no",
    "  canvas antes de construir; stack indefinida nao trava a descoberta.",
  ],
  "1.35.0": [
    "Fundamentos do DS em dia com o @cit 1.4.0: tipografia em tokens, cores de",
    "  grafico no escuro, regra de movimento e a ficha Telas de IA (decisao 21).",
  ],
  "1.34.0": [
    "Fichas do DS em dia com o @cit 1.3.0, o DS oficial da empresa (decisao 20):",
    "  mascaras BR, dados, telas de acesso, navegacao e acessibilidade (82 fichas).",
  ],
  "1.33.2": [
    "Fichas do DS em dia com o @cit 1.2.0: balao com tres variantes e erro e",
    "  resposta interrompida prontos nas telas de IA (decisao 19).",
  ],
  "1.33.1": [
    "Fichas do DS em dia com o @cit 1.1.0: estados, foco e toque (decisao 18),",
    "  telas de excecao, estado vazio, esqueletos e carregamentos (51 fichas).",
  ],
  "1.33.0": [
    "Menos perguntas: as skills propoem o que ja esta escrito (epico, fichas,",
    "  decisoes travadas) e perguntam so as lacunas, numa rodada, com um eco no fim.",
    "px-request ganha modo enxuto para tela simples e herda a semente do epico.",
  ],
  "1.32.1": [
    "Fichas do DS atualizadas com os lotes 4 a 6 do @cit (formularios,",
    "  sobreposicoes e exibicao): o que ja foi aplicado saiu de cada ficha.",
  ],
  "1.32.0": [
    "Fichas de uso do DS chegam ao projeto (docs/design-system/fichas/, guias e",
    "  decisoes). px-proto le a ficha de cada componente; px-handoff lista",
    "  na spec a ficha que vale para cada componente da tela.",
  ],
  "1.31.5": [
    "px-proto: telas de IA com os 8 blocos do @cit (prancha 05), e Drawer,",
    "  Toast, Spinner e Native Select viram Sheet, Sonner, Loading e Select.",
  ],
  "1.31.4": [
    "px-handoff pergunta se a tela ja existe: so DS ou ajuste visual entra sem",
    "  historia nova; mudanca de comportamento atualiza a historia existente.",
  ],
  "1.31.2": [
    "px-handoff: lacuna tem tipo. Regra, dado, comportamento e texto travam e",
    "  o dev chama o PX, que decide; visual do @cit e montagem seguem e anotam.",
  ],
  "1.31.0": [
    "ark-produto: apoio comercial no ARK. Matriz de ofertas junto de Planos,",
    "  Posicionamento e pitch e Argumentos de venda (do Guia, obrigatorios ou",
    "  Em preparacao); PM, PX, status e versao na Visao geral.",
  ],
  "1.30.0": [
    "Nova: ark-produto leva o produto para o ARK no formato do Hyper Agents",
    "  (paginas markdown, demo e calculadora em HTML, check-in, preco restrito)",
    "  e traz os banners prontos dos 7 produtos do ecossistema CITSmart AI.",
  ],
  "1.29.0": [
    "px-handoff sem stack: spec por tela e componente, tokens como delta do",
    "  @cit, medidas e imagens geradas do preview; codigo so como consulta.",
    "  A UX diz o que, a engenharia decide o como. Tronco vira branch de UX.",
  ],
  "1.28.0": [
    "Novas: px-migrar-ds leva um produto de outra area para o @cit sem",
    "  redesenhar (baseline das telas, plano e passos com ok do UX) e chama a",
    "  styleguide-de-produto (logo, marcas, cores, fonte, icones, banners).",
    "Instalador mostra sempre as novidades das 2 ultimas versoes, no minimo.",
  ],
  "1.27.0": [
    "Um design system so: @cit. O boilerplate-cit foi descontinuado; pasta",
    "  no registry @centralit recebe aviso para montar sandbox novo. Token do",
    "  registry e o compartilhado ds-registry-readonly (CIT_REGISTRY_TOKEN).",
  ],
  "1.26.0": [
    "px-draw com dois formatos: HTML unico (problema, proposta e painel de",
    "  testes) ou canvas de propostas no Artifacts, com linhas lado a lado,",
    "  telas com PLAY e post-its. Usa o DS do projeto quando ja definido.",
  ],
  "1.25.0": [
    "px-setup pergunta o design system antes de clonar: @cit (padrao para",
    "  sistema novo, GitLab centralit/shadcn, CIT_REGISTRY_TOKEN) ou",
    "  boilerplate-cit. px-start confere o DS de sandbox que ja existe.",
  ],
  "1.24.0": [
    "Docs de design system do DS que o projeto usa: @cit ou boilerplate-cit,",
    "  pelo registry do components.json (ou --ds=cit|boilerplate). A pasta",
    "  docs/design-system/ passa a ser gerada e atualizada a cada instalacao,",
    "  com ORIGEM.md; copia antiga a mao vai para .anterior-<data>/.",
    "px-tour SUSPENSA: o componente Onboarding Guiado se perdeu (a 0.4.0 do",
    "  boilerplate nunca foi publicada). A spec esta no boilerplate, em",
    "  docs/propostas/onboarding-guiado.md.",
  ],
  "1.23.0": [
    "px-handoff oferece dois modelos: Tradicional (branch orfa) e Novo (tronco",
    "  ux/ui). Antes de recomendar, analisa o repo do dev: branches ux/*, padrao",
    "  da pasta e sinais de custo. Migrar custoso: Tradicional. Senao: Novo, com",
    "  o Diogo (lider de UX) acompanhando a criacao do tronco e a 1a entrega.",
  ],
  "1.22.1": [
    "A UI deixa de ser 'copiar sem editar': o dev copia e edita so a",
    "  integracao (eventos, tipos, dados, imports, carregamento e erro do back)",
    "  e corrige o que ja existe, avisando o PX. Criar ou mudar o que o usuario",
    "  ve passa pelo PX. Entregas seguintes por diff entre tags com --3way.",
  ],
  "1.22.0": [
    "px-handoff deixa a branch orfa: a entrega vai pelo tronco ux/ui. O tronco",
    "  nasce uma vez; cada entrega e uma branch ux/entrega-<label> tirada do",
    "  ultimo merge, com MR de volta e tag anotada. Pasta handoff-ux/ estavel,",
    "  CHANGELOG.md acumulativo, commits por assunto e historias versionadas.",
    "  O diff entre entregas passa a mostrar so o que mudou.",
  ],
  "1.21.0": [
    "px-request vira a porta unica de mudanca de UI: o Passo 0 classifica o",
    "  pedido e manda ajuste em tela que ja existe para a px-change, sem a",
    "  entrevista de 12 blocos. Se o ajuste cresce, a px-request herda as",
    "  respostas da px-change e recomeca no B2, sem perguntar de novo.",
    "px-proto ganha o Passo 7a: validacao de interacao estado por estado",
    "  (cliques, teclado, Escape, clique fora, viewport, overflow, console,",
    "  copy x comportamento). A aprovacao passa a depender dele.",
  ],
  "1.18.0": [
    "Nova skill px-tour: onboarding guiado por fluxo logico, sobre o",
    "  componente Onboarding Guiado do DS. Um flow, um tour; o global junta",
    "  todos. Passo por evidencia, permissao filtrada em runtime.",
  ],
  "1.17.1": [
    "Instalador: em pasta com acento no caminho (Windows, Node 24) as skills iam",
    "  parar numa pasta irma com nome corrompido e o terminal dizia 'instaladas'.",
    "  Copia reescrita, cada skill conferida no destino, e reinstalar nao aborta.",
  ],
  "1.17.0": [
    "O pacote do dev passa a levar personas/: quem julgou a tela e com que",
    "  regua. Criterio de usabilidade sem a persona vira preferencia de quem",
    "  escreveu, e cai na primeira refatoracao que simplifica a tela.",
    "Junto vai flows/: a jornada que a persona percorreu e que o Playwright",
    "  do dev automatiza. Persona e a regua, flow e a travessia; vao em par.",
    "Cada persona viaja com a customizacao de contexto declarada. Relatorio",
    "  do walkthrough fica interno. Nenhuma rodou? A ausencia e declarada.",
    "Persona cetica ganha o eixo privacidade: por que pedem este dado, quem",
    "  enxerga o que eu preenchi, da pra seguir sem entregar.",
  ],
  "1.16.0": [
    "Divergencia do design system agora e declarada ou e defeito: bloco novo no",
    "  px-request (11c) e no px-proto (4b). O gate ja existia so para o legado.",
    "px-proto le o COMPONENTE, nao so a doc: o inventario lista props e decisoes",
    "  do .tsx, e 17 dos 53 componentes nao tem entrada no ds-components_v4.md.",
    "Ambiguidade deixa de ser auto-declarada — a varredura conta os candidatos.",
    "  Auditoria numerada, e o request da veredito item a item. Nada some calado.",
  ],
  "1.15.0": [
    "Hook de sessao: ao abrir o Claude Code, o repo avisa se as skills estao",
    "  atras, se o sandbox perdeu a procedencia ou se falta CENTRALIT_TOKEN.",
    "Silencio quando esta tudo certo — aviso todo dia vira ruido e e ignorado.",
    "  O instalador planta o hook sozinho; nao ha nada para configurar.",
  ],
  "1.14.0": [
    "Componente instala SEMPRE via registry: npx shadcn add @centralit/<nome>.",
    "  A forma sem prefixo baixa o shadcn publico e nao da erro — virou proibida.",
    "Portao de procedencia no px-proto: base auditavel, idade da base e token do",
    "  registry conferidos antes de codar. Falha fechado, nao segue 'por enquanto'.",
    "px-setup nao corta mais o git do sandbox, e o px-handoff exige procedencia.md",
    "  no pacote: commit da base, registry e versao das skills. Sem ele, nao sai.",
  ],
  "1.13.0": [
    "Teto de tamanho: a história fecha com no máximo 13 CA e 13 cenários BDD,",
    "  ou justifica por escrito. Pega a tela funda que o teste de rota não pegava.",
    "Aba conta como item: tela com 3+ abas independentes entra no backlog já",
    "  quebrada, uma história por aba. Tamanho G virou estado proibido.",
    "ID de regra de negócio unificado: RN-<SIGLA>-<DOMINIO>-<NN>, global por",
    "  iniciativa, num único regras-negocio.md. RN por tela/fluxo é proibida.",
  ],
  "1.12.0": [
    "Uma história = uma TELA. Fluxo e público são agrupamento, não recorte.",
    "ID da história por tela: <PROD>-<FLUXO>-<TELA>, nunca por fluxo.",
  ],
  "1.11.1": [
    "O portão de ordem dos critérios de aceite voltou a rodar (estava quebrado).",
  ],
  "1.11.0": [
    "mapa-de-telas.md carrega ordem de implementação e ID estável por tela.",
  ],
}

const cmp = (a, b) => {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number)
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0)
  return 0
}
const rule = (title) => title + " " + "─".repeat(Math.max(4, 64 - title.length))

// Sempre mostra pelo menos as 2 versões mais recentes (até a instalada), mais o delta
// que este repo ainda não tinha. Downgrade não mostra nada.
const MINIMO_DE_VERSOES = 2
const ultimas = Object.keys(HIGHLIGHTS)
  .filter((v) => cmp(v, VERSION) <= 0)
  .sort((a, b) => cmp(b, a))
  .slice(0, MINIMO_DE_VERSOES)
const comAsUltimas = (lista) => [...new Set([...lista, ...ultimas])].sort((a, b) => cmp(b, a))

let titulo, versoes
if (!prev) {
  titulo = `── px-skills ${VERSION}`
  versoes = comAsUltimas([])
} else if (cmp(prev, VERSION) === 0) {
  titulo = `── px-skills ${VERSION} — já era a versão deste repo`
  versoes = comAsUltimas([])
} else if (cmp(prev, VERSION) > 0) {
  titulo = `── px-skills ${prev} → ${VERSION} (downgrade)`
  versoes = []
} else {
  titulo = `── px-skills ${prev} → ${VERSION}`
  versoes = comAsUltimas(
    Object.keys(HIGHLIGHTS).filter((v) => cmp(v, prev) > 0 && cmp(v, VERSION) <= 0),
  )
}

log(`\n${c.b}${rule(titulo)}${c.x}`)
for (const v of versoes) {
  log(`${c.g}${v}${c.x}`)
  for (const linha of HIGHLIGHTS[v]) log(`${c.d}  ${linha}${c.x}`)
}
if (!versoes.length && prev && cmp(prev, VERSION) < 0) {
  log(`${c.d}  Sem resumo registrado para esta versão — ver CHANGELOG.md.${c.x}`)
}

if (versoes.length) log(`\n${c.d}Íntegra: CHANGELOG.md${c.x}`)
log(`${c.b}────────────────────────────────────────────────────────────────${c.x}\n`)
