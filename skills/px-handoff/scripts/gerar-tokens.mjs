#!/usr/bin/env node
// Gera o styleguide do produto como DELTA sobre o @cit: só o que muda em relação ao DS.
//
// Uso: node gerar-tokens.mjs <brands.css do @cit> <css de tokens do protótipo> <pasta de saída> \
//        --produto <slug> [--brand centralit]
//
// Entrada do protótipo: o CSS onde ficam :root e .dark (ex.: src/index.css). Aceita valor em hex,
// rgb()/hsl()/oklch() e o formato "R G B" (usado com rgb(var(--x))), que vira hex.
// Saída: <slug>.tokens.json (W3C Design Tokens, fonte) e <slug>.css (derivado, carregar DEPOIS do @cit).
// Pula tokens de shell legado (cor-*, *-rgb). Fonte e raio vão no seletor base (não mudam com o tema).
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d }
const [citPath, protoPath, out] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"))
const produto = opt("produto"), brand = opt("brand", "centralit")
if (!citPath || !protoPath || !out || !produto) {
  console.error("node gerar-tokens.mjs <brands.css> <tokens do proto> <saída> --produto <slug> [--brand centralit]")
  process.exit(2)
}

const hex = v => { const m = v.match(/^(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})$/); return m ? "#" + m.slice(1).map(n => (+n).toString(16).padStart(2, "0")).join("") : v }
const bloco = (css, re) => {
  const o = {}; css = css.replace(/\/\*[\s\S]*?\*\//g, "")
  for (const m of css.matchAll(new RegExp(re.source, "g")))
    for (const [, k, v] of m[1].matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) o[k] = hex(v.trim().replace(/\s+/g, " "))
  return o
}
const esc = brand.replace(/[-]/g, "\\-")
const cit = fs.readFileSync(citPath, "utf8"), proto = fs.readFileSync(protoPath, "utf8")
const temas = {
  light: { cit: bloco(cit, new RegExp(`html\\[data-brand="${esc}"\\]\\s*\\{([^}]*)\\}`)), proto: bloco(proto, /(?:^|\n)\s*:root\s*\{([^}]*)\}/) },
  dark: { cit: bloco(cit, new RegExp(`html\\[data-brand="${esc}"\\]\\.dark\\s*\\{([^}]*)\\}`)), proto: bloco(proto, /(?:^|\n)\s*\.dark\s*\{([^}]*)\}/) },
}
if (!Object.keys(temas.light.cit).length) { console.error(`brands.css sem o bloco html[data-brand="${brand}"]`); process.exit(1) }
if (!Object.keys(temas.light.proto).length) { console.error("CSS do protótipo sem bloco :root"); process.exit(1) }

const norm = v => v.toLowerCase().replace(/\s+/g, "")
const raiz = `html[data-brand="${brand}"][data-produto="${produto}"]`
const json = { $description: `Styleguide ${produto}: só o que difere do @cit (brand ${brand}). Gerado por gerar-tokens.mjs, não editar à mão.` }
let css = `/* Styleguide ${produto}. Carregar DEPOIS do CSS do @cit. Gerado de ${produto}.tokens.json. */\n`
let total = 0
const novos = new Set()
for (const [tema, { cit: c, proto: p }] of Object.entries(temas)) {
  json[tema] = {}; const linhas = []
  for (const [k, v] of Object.entries(p)) {
    if (/^cor-|-rgb$/.test(k)) continue
    if (c[k] !== undefined && norm(c[k]) === norm(v)) continue
    if (c[k] === undefined) novos.add(k)
    json[tema][k] = { $value: v, $description: c[k] === undefined ? "token novo (não existe no @cit)" : `@cit: ${c[k]}` }
    linhas.push(`  --${k}: ${v};`)
  }
  total += linhas.length
  if (!linhas.length) { json[tema] = "igual ao @cit"; continue }
  const base = linhas.filter(l => /--(font|radius)/.test(l)), resto = linhas.filter(l => !/--(font|radius)/.test(l))
  if (base.length && tema === "light") css += `\n${raiz} {\n${base.join("\n")}\n}\n`
  if (resto.length) css += `\n${raiz}${tema === "light" ? ":not(.dark)" : ".dark"} {\n${resto.join("\n")}\n}\n`
}
fs.mkdirSync(out, { recursive: true })
fs.writeFileSync(path.join(out, `${produto}.tokens.json`), JSON.stringify(json, null, 2) + "\n")
fs.writeFileSync(path.join(out, `${produto}.css`), css)
const nomes = new Set(Object.values(json).flatMap(t => typeof t === "object" ? Object.keys(t) : []))
console.log(`${total} valor(es) em ${nomes.size} token(s) diferem do @cit (contando os dois temas) → ${out}/${produto}.css e ${produto}.tokens.json. Ao citar no handoff, use "${total} valores em ${nomes.size} tokens".`)
if (novos.size) console.log(`${novos.size} token(s) NOVO(S), que não existem no @cit (confirme que são intencionais): ${[...novos].map(n => "--" + n).join(", ")}`)
