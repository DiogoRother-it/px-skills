#!/usr/bin/env node
// Cruza o que a spec ESCRITA À MÃO afirma com o que foi GERADO do preview (textos, ícones, tokens,
// referências), para o dev não receber um pacote que se contradiz.
//
// Uso: node coerencia.mjs <pasta handoff-ux> [--estados planning/.../estados.json] [--papel <chave>]
//                         [--cit <repo do @cit>/registry/cit/theme/brands.css]
//
//   --estados + --papel  liga a checagem "Quem vê o quê": a chave do localStorage que guarda o papel
//                        (ex.: preview-papel), para saber qual estado mostra qual papel.
//   --cit                liga a checagem de tokens citados (senão, só os do styleguide do produto).
//
// O que confere (cada item vira ✖ com o arquivo e a linha):
//   1. texto entre aspas duplas nas specs existe em algum textos/*.yml (é o que a tela mostra)
//   2. "não aparece" / "desabilitado" na spec contra o que os textos do mesmo estado mostram
//   3. ícone citado (`nome` em linha que fala de ícone) existe em assets/icones/
//   4. número afirmado no handoff.md e no COMECE-AQUI (tokens, referências, ícones, textos) bate com os arquivos
//   5. token citado (`--x`) existe no @cit ou no styleguide
//   6. travessão nos textos gerados (o protótipo viola a regra de copy: corrigir ou dizer na spec o texto certo)
// Texto entre aspas que não é da tela (exemplo, nome de arquivo) vai entre «» ou em `código`.
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { basename, join } from "node:path"

const argv = process.argv.slice(2)
const opt = n => { const i = argv.indexOf(`--${n}`); return i >= 0 ? argv[i + 1] : null }
const raiz = argv.find((a, i) => !a.startsWith("--") && !argv[i - 1]?.startsWith("--"))
if (!raiz || !existsSync(raiz)) { console.error("node coerencia.mjs <pasta handoff-ux> [--estados estados.json --papel <chave>] [--cit brands.css]"); process.exit(2) }

const ler = f => readFileSync(f, "utf8")
const lista = (d, ext) => existsSync(join(raiz, d)) ? readdirSync(join(raiz, d)).filter(f => f.endsWith(ext)) : []
const norm = t => t.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase()
const problemas = []
const tokensCitados = []
const erro = (onde, msg) => problemas.push(`✖ ${onde}: ${msg}`)

// Fontes geradas
const textos = Object.fromEntries(lista("textos", ".yml").map(f => [basename(f, ".yml"), ler(join(raiz, "textos", f))]))
const todosTextos = norm(Object.values(textos).join("\n"))
const icones = new Set(lista("assets/icones", ".svg").map(f => basename(f, ".svg")))
const refs = new Set(lista("referencia", ".png").map(f => basename(f, ".png")))
// Nomes que existem no Lucide (para não tomar "button" ou "input" por ícone): do lucide-react ao lado do @cit.
const dirLucide = opt("lucide") || (opt("cit") ? join(opt("cit"), "../../../../node_modules/lucide-react/dist/esm/icons") : null)
const lucide = dirLucide && existsSync(dirLucide) ? new Set(readdirSync(dirLucide).filter(f => f.endsWith(".mjs")).map(f => f.slice(0, -4))) : null
// Títulos das seções do próprio pacote ("Por largura") não são texto da tela.
const titulos = new Set()
const varre = d => { for (const e of readdirSync(d, { withFileTypes: true })) { const c = join(d, e.name)
  if (e.isDirectory()) varre(c); else if (e.name.endsWith(".md")) for (const [, t] of ler(c).matchAll(/^#+\s+(.+)$/gm)) titulos.add(norm(t)) } }
varre(raiz)

// Specs escritas à mão
const specs = [
  ...lista("telas", ".md").map(f => join("telas", f)),
  ...lista("componentes", ".md").map(f => join("componentes", f)),
  ...(existsSync(join(raiz, "interacoes.md")) ? ["interacoes.md"] : []),
]

// Papéis por estado (para "Quem vê o quê")
let papelDoEstado = {}
if (opt("estados") && opt("papel")) {
  const cfg = JSON.parse(ler(opt("estados")))
  for (const e of cfg.estados) papelDoEstado[e.nome] = norm(String({ ...(cfg.storage || {}), ...(e.storage || {}) }[opt("papel")] ?? ""))
}

const NEGA_APARECE = /n[ãa]o aparece|oculto|escondid|n[ãa]o (é )?mostrad|n[ãa]o mostra/i
const NEGA_HABILITA = /desabilitad|inativ[oa] nesta|sem a[çc][ãa]o/i
// Texto citado como o que SAIU ou NÃO existe ("no lugar de", "em vez de", "sem") não precisa estar na tela.
const CONTRA = /(no lugar de|em vez de|ao inv[ée]s de|sem|n[ãa]o h[áa]|n[ãa]o tem|n[ãa]o existe|antig[oa]s?|era)\s*$/i
const aspas = (linha, todas = false) => [...linha.matchAll(/"([^"`\n]{2,80})"/g)]
  .filter(m => todas || !CONTRA.test(linha.slice(Math.max(0, m.index - 25), m.index)))
  .map(m => m[1]).filter(t => !/[/\\]|\.(md|png|json|yml|svg)$/.test(t) && !titulos.has(norm(t)))
// "Mostrando X a Y de Z produtos", "Copiar e-mail: <e-mail>": X, Y, Z, N, M, <...> e {...} são variáveis.
const padrao = t => new RegExp(norm(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{[^}]*\\\}|<[^>]*>|\b[xyznm]\b/g, ".+?"))
const estaNoYml = (yml, t) => padrao(t).test(norm(yml))
const desabilitadoNoYml = (yml, t) => {
  const l = yml.split("\n").find(x => norm(x).includes(`"${norm(t)}"`))
  return l ? /\[disabled\]/.test(l) : null
}

for (const arq of specs) {
  const linhas = ler(join(raiz, arq)).split("\n")
  // estados desta spec: as referências que ela cita
  const estadosDaSpec = [...new Set(linhas.join("\n").match(/[a-z0-9-]+(?=\.png)/g) || [])].filter(n => textos[n])
  let cabecalho = null, naTabelaQuemVe = false, noHistorico = false
  linhas.forEach((l, i) => {
    const onde = `${arq}:${i + 1}`
    if (/^#+ /.test(l)) { naTabelaQuemVe = /quem v[êe]/i.test(l); noHistorico = /hist[óo]rico|vers[õo]es/i.test(l); cabecalho = null }
    if (noHistorico) return   // o histórico cita o que mudou, inclusive textos que saíram
    const celulas = l.startsWith("|") ? l.split("|").slice(1, -1).map(c => c.trim()) : null
    if (celulas && !cabecalho && !/^-+$/.test(celulas[0])) { cabecalho = celulas; return }
    if (celulas && /^-+$/.test(celulas[0])) return

    // 1. texto citado existe nos textos gerados
    for (const t of aspas(l)) if (Object.keys(textos).length && !padrao(t).test(todosTextos)) {
      const parecido = [norm(t).replace(/\.\.\./g, "…"), norm(t).replace(/…/g, "...")].find(x => x !== norm(t) && todosTextos.includes(x))
      erro(onde, parecido ? `"${t}" está escrito diferente da tela, que mostra "${parecido}"` :
        `"${t}" não aparece em nenhum textos/*.yml. Gere o estado que o mostra, corrija o texto ou use «» se não for texto da tela`)
    }

    // 1b. nome acessível citado precisa ser exatamente o nome de um controle nos textos ("botão \"X\"")
    if (/nome acess[ií]vel|aria-label|r[óo]tulo acess[ií]vel/i.test(l)) {
      const nomes = new Set([...Object.values(textos).join("\n").matchAll(/- [a-z]+ "([^"]+)"/g)].map(m => norm(m[1])))
      const citados = [...l.matchAll(/(?:nome acess[ií]vel|aria-label|r[óo]tulo acess[ií]vel)[^"|]{0,15}"([^"]+)"/gi)].map(m => m[1])
      for (const t of citados) if (nomes.size && !nomes.has(norm(t)) && !/[<{]|\b[XYZNM]\b/.test(t)) {
        const perto = [...nomes].find(n => n.includes(norm(t)) || norm(t).includes(n))
        erro(onde, `nome acessível "${t}" não é o nome de nenhum controle nos textos${perto ? ` (o mais parecido é "${perto}")` : ""}`)
      }
    }

    // 1c. texto visível citado de um controle cujo nome acessível é outro, sem a spec dizer o nome
    for (const t of aspas(l)) {
      const m = Object.values(textos).join("\n").match(new RegExp(`- [a-z]+ "([^"]+)": ${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m"))
      if (m && norm(m[1]) !== norm(t) && !norm(l).includes(norm(m[1])))
        erro(onde, `"${t}" é o texto visível de um controle cujo nome acessível é "${m[1]}": a spec precisa dizer o nome`)
    }

    // 2a. "Quem vê o quê": coluna de papel com "não aparece"
    if (naTabelaQuemVe && celulas && cabecalho && Object.keys(papelDoEstado).length) {
      const itens = aspas(celulas[0]).length ? aspas(celulas[0]) : [celulas[0].replace(/\*|\(.*?\)/g, "").trim()]
      celulas.slice(1).forEach((c, j) => {
        if (!NEGA_APARECE.test(c)) return
        const papeis = norm(cabecalho[j + 1]).split(/[\s/,e]+/).filter(p => p.length > 3)
        for (const est of estadosDaSpec) {
          if (!papeis.some(p => papelDoEstado[est]?.startsWith(p.slice(0, 5)))) continue
          for (const it of itens) if (estaNoYml(textos[est], it))
            erro(onde, `a spec diz que "${it}" não aparece para ${cabecalho[j + 1]}, mas textos/${est}.yml (esse papel) mostra`)
        }
      })
    }
    // 2b. fora da tabela: "não aparece" / "desabilitado" contra os estados da spec
    else if ((NEGA_APARECE.test(l) || NEGA_HABILITA.test(l)) && !(celulas && /^estado/i.test(cabecalho?.[0] || ""))) {
      const itens = celulas && !naTabelaQuemVe ? (aspas(celulas[0]).length ? aspas(celulas[0]) : celulas[0].split(/\s*\/\s*/).map(x => x.replace(/\*|\(.*?\)|^(bot[ãa]o|link|aba|campo)\s+/gi, "").trim()).filter(x => x.length > 2)) : aspas(l)
      for (const t of itens) for (const est of estadosDaSpec) {
        if (NEGA_HABILITA.test(l) && desabilitadoNoYml(textos[est], t) === false)
          erro(onde, `a spec diz que "${t}" fica desabilitado, mas em textos/${est}.yml ele está habilitado (e a referência mostra assim)`)
        else if (NEGA_APARECE.test(l) && !NEGA_HABILITA.test(l) && estaNoYml(textos[est], t) && !/n[ãa]o aparece (para|quando|abaixo|acima|no celular|em telas)/i.test(l))
          erro(onde, `a spec diz que "${t}" não aparece, mas textos/${est}.yml e a referência mostram. Se é decisão desta entrega, gere uma referência sem ele ou descreva a exceção sem contradizer a imagem`)
      }
    }

    // 3. ícones citados existem
    if (/[íi]cone/i.test(l) || (cabecalho && cabecalho.some(c => /[íi]cone/i.test(c))))
      for (const [, n] of l.matchAll(/`([a-z][a-z0-9]*(?:-[a-z0-9]+)*)`/g))
        if ((lucide ? lucide.has(n) : n.length > 2 && !/^(fixo|nenhum|sim|n[ãa]o)$/.test(n)) && icones.size && !icones.has(n))
          erro(onde, `ícone \`${n}\` não está em assets/icones/`)

    // 5. tokens citados
    for (const [, t] of l.matchAll(/`(--[a-z0-9-]+)`/g)) tokensCitados.push([t, onde])
  })
}

// 4. números afirmados
const qtdTokens = lista("tokens", ".css").reduce((n, f) => n + (ler(join(raiz, "tokens", f)).match(/^\s*--[a-z0-9-]+\s*:/gm) || []).length, 0)
const nomesTokens = new Set(lista("tokens", ".css").flatMap(f => [...ler(join(raiz, "tokens", f)).matchAll(/^\s*(--[a-z0-9-]+)\s*:/gm)].map(m => m[1]))).size
const contagens = [
  [/(\d+)\s+(?:diferen[çc]as?|valores?)\b/gi, qtdTokens, "valores no styleguide (tokens/*.css, contando os dois temas)"],
  [/(\d+)\s+(?:nomes de token|tokens?)\b/gi, nomesTokens, "tokens distintos no styleguide (tokens/*.css)"],
  [/(\d+)\s+(?:refer[êe]ncias?|imagens?(?: de refer[êe]ncia)?)\b/gi, refs.size, "PNGs em referencia/"],
  [/(\d+)\s+(?:SVGs?|[íi]cones?)\b/gi, icones.size, "SVGs em assets/icones/"],
  [/(\d+)\s+(?:arquivos de texto|textos?)\b/gi, Object.keys(textos).length, "arquivos em textos/"],
]
for (const f of ["handoff.md", "COMECE-AQUI.md", "procedencia.md"].filter(f => existsSync(join(raiz, f)))) {
  ler(join(raiz, f)).split("\n").forEach((l, i) => {
    for (const [re, real, oque] of contagens) for (const m of l.matchAll(re))
      if (+m[1] !== real && +m[1] > 1) erro(`${f}:${i + 1}`, `afirma "${m[0]}", mas há ${real} ${oque}`)
  })
}

// 5. tokens citados existem (styleguide + @cit)
const declarados = new Set()
for (const f of lista("tokens", ".css")) for (const [, n] of ler(join(raiz, "tokens", f)).matchAll(/(--[a-z0-9-]+)\s*:/g)) declarados.add(n)
if (opt("cit")) for (const [, n] of ler(opt("cit")).matchAll(/(--[a-z0-9-]+)\s*:/g)) declarados.add(n)
if (opt("cit")) for (const [t, onde] of tokensCitados) if (!declarados.has(t)) erro(onde, `token \`${t}\` não existe no @cit nem no styleguide`)

// 6. travessão nos textos gerados
const comTravessao = {}
for (const [est, yml] of Object.entries(textos)) for (const l of yml.split("\n")) if (/[—–]/.test(l)) (comTravessao[l.trim().replace(/^- /, "")] ??= []).push(est)
for (const [l, ests] of Object.entries(comTravessao))
  erro(`textos (${ests.length} estado(s), ex.: ${ests[0]}.yml)`, `o protótipo usa travessão em ${l.slice(0, 70)}: corrija no protótipo ou diga na spec o texto certo, entre aspas`)

// A mesma contradição em vários estados vira uma linha, com os estados listados.
const grupos = new Map()
for (const p of problemas) {
  const m = p.match(/^(✖ [^:]+:\d+: .*?)textos\/([a-z0-9-]+)\.yml(.*)$/)
  const chave = m ? m[1] + "@@" + m[3] : p
  if (!grupos.has(chave)) grupos.set(chave, { base: p, estados: [] })
  if (m) grupos.get(chave).estados.push(m[2])
}
const porEstado = [...grupos.values()].map(g => g.estados.length > 1
  ? g.base.replace(/textos\/[a-z0-9-]+\.yml/, `textos/{${g.estados.join(", ")}}.yml`) : g.base)
// A mesma mensagem em várias linhas vira uma, com o primeiro lugar e a contagem das outras.
const porMsg = new Map()
for (const p of porEstado) { const m = p.match(/^✖ ([^:]+(?::\d+)?): (.*)$/s); const k = m ? m[2] : p
  if (!porMsg.has(k)) porMsg.set(k, { onde: m ? m[1] : "", n: 0, p }); porMsg.get(k).n++ }
const unicos = [...porMsg.entries()].map(([msg, g]) => g.n > 1 ? `✖ ${g.onde} (e mais ${g.n - 1} linha(s)): ${msg}` : g.p)
console.log(unicos.length ? unicos.join("\n") : "✔ coerência: spec, textos, ícones, tokens e números batem")
if (unicos.length) console.log(`\n${unicos.length} incoerência(s). O dev recebe o pacote como contrato: cada uma vira uma lacuna dele.`)
process.exit(unicos.length ? 1 : 0)
