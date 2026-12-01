#!/usr/bin/env node
// Gera as referências do handoff a partir do PREVIEW da versão aprovada (nunca de página avulsa).
//
//   node referencias.mjs capturar estados.json <pasta referencia/> [--so nome1,nome2]
//   node referencias.mjs dados    estados.json <pasta dados/>       respostas da API, como o preview as mostra
//   node referencias.mjs medir    medidas.json <arquivo .md>        medidas reais, com o token de cada valor
//   node referencias.mjs conferir <pasta referencia/> <pasta do dev>  % de diferença por imagem
//   node referencias.mjs icones   estados.json <pasta assets/icones/>   ícones Lucide de cada estado, em SVG
//   node referencias.mjs textos   estados.json <pasta textos/>          textos e nomes acessíveis de cada estado
//
// Rodar de um projeto que tenha o pacote `playwright` (o sandbox do protótipo tem). `conferir` usa
// `pngjs` e `pixelmatch`.
//
// estados.json:
// {
//   "base": "file:///caminho/preview/proto.html",          // ou http://localhost:5173
//   "esconder": ".barra-preview",                           // CSS da barra da demo a ocultar
//   "storage": { "vitrine-tema": "light" },                 // localStorage padrão
//   "substituir": { "Ionara Lima": "Pessoa PM Exemplo",     // texto real → texto de exemplo, aplicado na
//                   "ionara.lima@centralit.com.br": "pm@exemplo.com" },  // página E nos dados exportados
//   "dados": [ { "arquivo": "produtos.json", "fixture": "src/proto/dados/produtos.json" },  // o que `dados` exporta:
//              { "arquivo": "me.json", "url": "/api/me" } ],   // o arquivo que o preview usa, ou um fetch na página
//   "estados": [
//     { "nome": "default", "caminho": "#/vitrine", "confirmar": "heading:Catálogo de Produtos" },
//     { "nome": "dark", "caminho": "#/vitrine", "tema": "dark", "storage": { "vitrine-tema": "dark" } },
//     { "nome": "mobile", "caminho": "#/vitrine", "largura": 375 },
//     { "nome": "loading", "caminho": "?sim=lento#/vitrine", "esperar": 600, "confirmar": "texto:Carregando" },
//     { "nome": "card-hover", "caminho": "#/vitrine", "antes": [{ "passar": "button:Agility" }],
//       "recorte": "button:Agility", "subir": "cartao" },
//     { "nome": "categoria-aberta", "caminho": "#/vitrine", "antes": [{ "clicar": "combobox:Categoria" }],
//       "confirmar": "option:Todas as categorias" }
//   ]
// }
//
// SELETORES: descrevem o que o usuário vê, para a mesma lista servir à conferência na stack do dev.
//   papel:nome      pelo papel e nome acessível   ("button:Novo Produto", "tab:Escopo", "combobox:Status")
//   texto:...       pelo texto visível            ("texto:Nenhum produto encontrado")
//   rotulo:...      pelo rótulo do campo          ("rotulo:Buscar produto")
//   tag CSS simples sem classe, id ou data-*      ("main", "header", "input[type=search]")
// Classe, id e data-* são do código do protótipo e não existem na stack do dev: são recusados.
// "subir": N sobe N ancestrais a partir do alvo; "subir": "cartao" sobe até o card, painel ou diálogo que o contém.
//
// Ações em "antes": clicar, passar, focar, preencher [seletor, texto], tecla, esperar (ms).
// "confirmar": seletor que precisa estar visível antes da captura; se não estiver, o estado falha.
// Com ações, a captura é da janela (o rolar da página inteira fecha menus e move cabeçalhos fixos);
// "paginaInteira": true força a página inteira.
//
// medidas.json: { "base", "caminho", "tema"?, "largura"?, "storage"?, "substituir"?, "antes"?,
//                 "cit": "<repo do @cit>/registry/cit/theme/brands.css", "brand"?: "centralit",
//                 "aceitos": { "<valor exato>": "<dono e motivo>" },
//                 "larguras": [375, 768, 1024, 1280, 1440],   // tabela extra: tamanho de cada peça por largura
//                 "pecas": [{ "nome", "seletor", "subir"?, "colunas"?: true }] }   // colunas: conta as colunas da grade
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"

// Os pacotes vêm do projeto onde o comando roda (o sandbox), não da pasta da skill.
const doProjeto = async m => { const x = await import(pathToFileURL(createRequire(join(process.cwd(), "x.js")).resolve(m)).href); return x.default && typeof x.default === "object" ? { ...x.default, ...x } : x }

const argv = process.argv.slice(2)
const lerJson = arq => { try { return JSON.parse(readFileSync(arq, "utf8")) } catch (e) { console.error(`✖ ${arq}: ${e.code === "ENOENT" ? "arquivo não existe" : "JSON inválido: " + e.message}`); process.exit(2) } }
const so = (() => { const i = argv.indexOf("--so"); if (i < 0) return null; const v = argv[i + 1]; argv.splice(i, 2); return new Set(v.split(",")) })()
const [cmd, ...args] = argv

async function navegador() {
  try { return (await doProjeto("playwright")).chromium } catch {
    console.error("Falta o pacote playwright. Rode de dentro do sandbox do protótipo."); process.exit(2)
  }
}

const INTERNO = /\[data-|\.[A-Za-z_][\w-]*|#[A-Za-z]/
function checaSeletor(s, onde) {
  if (/^(texto|rotulo):/.test(s) || /^[a-z]+:/.test(s)) return
  if (INTERNO.test(s)) throw new Error(`${onde}: seletor "${s}" usa classe, id ou data-* do protótipo. Descreva pelo que o usuário vê (papel:nome, texto:, rotulo:)`)
}
// Papel ARIA escrito sem dois-pontos ("banner", "tablist") vale como "banner:".
const PAPEIS = new Set("alert alertdialog banner button checkbox combobox complementary contentinfo dialog grid heading img link list listbox listitem main menu menuitem navigation option progressbar radio region row search searchbox separator slider status switch tab table tablist tabpanel textbox toolbar tooltip tree".split(" "))
function alvo(p, s, subir = 0) {
  let l
  if (PAPEIS.has(s)) s = `${s}:`
  const m = s.match(/^([a-z]+):(.*)$/)
  if (m && m[1] === "texto") l = p.getByText(m[2], { exact: false })
  else if (m && m[1] === "rotulo") l = p.getByLabel(m[2])
  else if (m) l = m[2] ? p.getByRole(m[1], { name: m[2] }) : p.getByRole(m[1])
  else l = p.locator(s)
  l = l.first()
  for (let i = 0; i < (typeof subir === "number" ? subir : 0); i++) l = l.locator("xpath=..")
  return l
}
// "subir": "cartao" sobe até o primeiro ancestral com borda e canto arredondado (o card, o painel, o diálogo).
async function alvoSubindo(p, s, subir) {
  if (subir !== "cartao") return alvo(p, s, subir ?? 0)
  const base = alvo(p, s)
  const n = await base.evaluate(el => {
    for (let i = 0, e = el; e && e !== document.body; i++, e = e.parentElement) {
      const c = getComputedStyle(e)
      if (parseFloat(c.borderTopLeftRadius) > 0 && (parseFloat(c.borderTopWidth) > 0 || c.boxShadow !== "none") && e.getBoundingClientRect().height > 40) return i
    }
    return 0
  }, null, { timeout: 8000 })
  return alvo(p, s, n)
}

async function substitui(page, mapa) {
  if (!mapa || !Object.keys(mapa).length) return
  await page.evaluate(m => {
    const pares = Object.entries(m)
    const troca = t => pares.reduce((a, [de, para]) => a.split(de).join(para), t)
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let n; (n = w.nextNode());) { const t = troca(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t }
    for (const el of document.querySelectorAll("[title],[alt],[aria-label],[href],input,textarea")) {
      for (const a of ["title", "alt", "aria-label", "href"]) if (el.hasAttribute(a)) el.setAttribute(a, troca(el.getAttribute(a)))
      if ("value" in el && el.value) el.value = troca(el.value)
    }
  }, mapa)
}

async function abrir(browser, cfg, e) {
  const ctx = await browser.newContext({ viewport: { width: e.largura ?? 1440, height: e.altura ?? 900 }, colorScheme: e.tema ?? "light", reducedMotion: "reduce" })
  const page = await ctx.newPage()
  const storage = { ...(cfg.storage || {}), ...(e.storage || {}) }
  await page.addInitScript(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v) }, storage)
  await page.goto(cfg.base + (e.caminho ?? ""), { waitUntil: "load" })
  await page.waitForTimeout(e.esperar ?? 1200)
  await page.addStyleTag({ content: `${cfg.esconder ? cfg.esconder + "{display:none!important}" : ""} *,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}` })
  await substitui(page, cfg.substituir)
  for (const a of e.antes || []) {
    if (a.clicar) await alvo(page, a.clicar).click({ timeout: 8000 })
    if (a.passar) await alvo(page, a.passar).hover({ timeout: 8000 })
    if (a.focar) await alvo(page, a.focar).focus({ timeout: 8000 })
    if (a.preencher) await alvo(page, a.preencher[0]).fill(a.preencher[1], { timeout: 8000 })
    if (a.tecla) await page.keyboard.press(a.tecla)
    if (a.esperar) await page.waitForTimeout(a.esperar)
  }
  await page.waitForTimeout(300)
  await substitui(page, cfg.substituir)
  return { ctx, page }
}

function validaEstados(cfg) {
  const erros = []
  for (const e of cfg.estados) {
    const sels = [e.recorte, e.confirmar, ...(e.antes || []).flatMap(a => [a.clicar, a.passar, a.focar, a.preencher?.[0]])].filter(Boolean)
    for (const s of sels) try { checaSeletor(s, e.nome) } catch (err) { erros.push(err.message) }
  }
  if (erros.length) { console.error(erros.map(x => "✖ " + x).join("\n")); process.exit(1) }
}

async function capturar(arq, pasta) {
  const cfg = lerJson(arq), chromium = await navegador()
  validaEstados(cfg)
  mkdirSync(pasta, { recursive: true })
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {})
  const estados = cfg.estados.filter(e => !so || so.has(e.nome))
  let falhas = 0
  for (const e of estados) {
    let ctx
    try {
      const r = await abrir(browser, cfg, e); ctx = r.ctx
      if (e.confirmar && !(await alvo(r.page, e.confirmar).isVisible())) throw new Error(`estado não confirmado: "${e.confirmar}" não está visível`)
      const destino = join(pasta, `${e.nome}.png`)
      if (e.recorte) {
        const caixa = await alvoSubindo(r.page, e.recorte, e.subir)
        await caixa.scrollIntoViewIfNeeded({ timeout: 8000 })
        const bb = await caixa.boundingBox({ timeout: 8000 })
        if (!bb) throw new Error(`recorte "${e.recorte}" sem área visível`)
        const m = e.margem ?? 24
        await r.page.screenshot({ path: destino, clip: { x: Math.max(0, bb.x - m), y: Math.max(0, bb.y - m), width: bb.width + 2 * m, height: bb.height + 2 * m + (e.extraAbaixo ?? 0) } })
      } else await r.page.screenshot({ path: destino, fullPage: e.paginaInteira ?? !(e.antes?.length) })
      console.log(`✔ ${e.nome}`)
    } catch (err) { falhas++; console.log(`✖ ${e.nome}: ${err.message.split("\n")[0]}`) }
    await ctx?.close()
  }
  await browser.close()
  console.log(`${estados.length - falhas}/${estados.length} referência(s) em ${pasta}`)
  process.exit(falhas ? 1 : 0)
}

async function dados(arq, pasta) {
  const cfg = lerJson(arq), chromium = await navegador()
  if (!cfg.dados?.length) { console.error('estados.json sem a lista "dados"'); process.exit(2) }
  mkdirSync(pasta, { recursive: true })
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {})
  const { page } = await abrir(browser, cfg, cfg.estados[0])
  let falhas = 0
  for (const d of cfg.dados) {
    let r
    if (d.fixture) r = existsSync(d.fixture) ? { ok: true, txt: readFileSync(d.fixture, "utf8") } : { ok: false, status: `arquivo ${d.fixture} não existe` }
    // fetch de dentro da página: passa pelo mock do preview quando ele intercepta fetch
    else r = await page.evaluate(async u => { try { const x = await fetch(u); return { ok: x.ok, status: x.status, txt: await x.text() } } catch (e) { return { ok: false, status: String(e), txt: "" } } }, d.url)
    if (r.ok && d.url && !/^\s*[[{]/.test(r.txt)) r = { ok: false, status: "resposta não é JSON (o mock do preview não usa fetch? use \"fixture\")" }
    if (!r.ok) { falhas++; console.log(`✖ ${d.arquivo}: ${d.fixture || d.url}: ${r.status}`); continue }
    let txt = r.txt
    for (const [de, para] of Object.entries(cfg.substituir || {})) txt = txt.split(de).join(para)
    let corpo, obj; try { obj = JSON.parse(txt); corpo = JSON.stringify(obj, null, 2) } catch { corpo = txt }
    // "Um campo, um valor": o mesmo campo com valores diferentes dentro do mesmo item confunde o dev.
    const conflitos = []
    for (const [i, item] of (Array.isArray(obj) ? obj : obj ? [obj] : []).entries()) {
      const vistos = {}
      const anda = (o, cam) => { if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) {
        if (Array.isArray(o)) return   // itens de lista não se comparam entre si
        if (v && typeof v === "object") anda(v, `${cam}.${k}`)
        else { const ch = k.toLowerCase(); (vistos[ch] ??= new Map()).set(String(v), `${cam}.${k}`) } } }
      anda(item, "")
      for (const [k, m] of Object.entries(vistos)) if (m.size > 1 && !/^(id|key|nome|name|titulo|title|descricao|ordem|tipo|url|label)$/.test(k))
        conflitos.push(`item ${item?.nome ?? item?.id ?? i}: ${[...m].map(([v, c]) => `${c.slice(1)}=${v}`).slice(0, 3).join(" × ")}`)
    }
    writeFileSync(join(pasta, d.arquivo), corpo + "\n")
    const emails = (txt.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []).filter(x => !/exemplo/.test(x))
    // Nome de pessoa em campo de responsável ("po", "pm", "ux", "responsavel", "autor", "contato"...)
    const pessoas = [...new Set([...txt.matchAll(/"(?:po|pm|px|ux|po[A-Z]\w*|pm[A-Z]\w*|responsavel\w*|autor\w*|contato\w*|criadoPor|atualizadoPor|dono)"\s*:\s*"([A-ZÁÉÍÓÚÂÊÔÃÕ][a-záéíóúâêôãõç]+(?: [A-ZÁÉÍÓÚÂÊÔÃÕ][a-záéíóúâêôãõç]+)*)"/g)].map(m => m[1]))].filter(x => !/exemplo/i.test(x))
    if (conflitos.length) console.log(`  ⚠ ${d.arquivo}: ${conflitos.length} campo(s) com valores diferentes no mesmo item. Reconcilie no fixture (um campo, um valor) ou diga na spec qual vale:\n    ${conflitos.slice(0, 6).join("\n    ")}`)
    if (pessoas.length) console.log(`  ⚠ ${d.arquivo}: nome que parece de pessoa real em campo de responsável: ${pessoas.slice(0, 5).join(", ")} (acrescente em "substituir")`)
    console.log(`✔ ${d.arquivo}${emails.length ? `  ⚠ e-mail que parece real: ${[...new Set(emails)].slice(0, 3).join(", ")} (acrescente em "substituir")` : ""}`)
  }
  await browser.close()
  process.exit(falhas ? 1 : 0)
}

async function medir(arq, saida) {
  const cfg = lerJson(arq), chromium = await navegador()
  for (const p of cfg.pecas) checaSeletor(p.seletor, p.nome)
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {})
  const { page } = await abrir(browser, cfg, cfg)
  // Mapa valor resolvido → token, montado uma vez na página.
  await page.evaluate(() => {
    const nomes = new Set()
    for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules } catch { continue }
      const varre = l => { for (const r of l) { if (r.style) for (const p of r.style) if (p.startsWith("--")) nomes.add(p); if (r.cssRules) varre(r.cssRules) } }
      varre(rs) }
    const pai = document.createElement("div"); pai.style.color = "rgb(1, 2, 3)"   // sentinela: var() inválido cai nela
    const sonda = document.createElement("div"); pai.appendChild(sonda); document.body.appendChild(pai)
    const uteis = [...nomes].filter(n => !/^--tw-/.test(n))
    const porCor = {}, porSombra = {}
    const limpa = v => v.split(/,(?![^(]*\))/).map(x => x.trim()).filter(x => !/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px$/.test(x)).join(", ") || "none"
    const anota = (m, k, n) => { if (k) (m[k] ??= []).push(n) }
    for (const n of uteis) {
      if (!getComputedStyle(document.documentElement).getPropertyValue(n).trim()) continue
      for (const expr of [`var(${n})`, `rgb(var(${n}))`]) {
        sonda.style.color = ""; sonda.style.color = expr
        const c = sonda.style.color && getComputedStyle(sonda).color
        if (c && c !== "rgb(1, 2, 3)") { anota(porCor, c.replace(/^rgba\((\d+), (\d+), (\d+), 1\)$/, "rgb($1, $2, $3)"), n); break }
      }
      sonda.style.boxShadow = ""; sonda.style.boxShadow = `var(${n})`
      const sh = sonda.style.boxShadow && getComputedStyle(sonda).boxShadow
      if (sh && sh !== "none") anota(porSombra, limpa(sh), n)
    }
    pai.remove()
    window.__tokens = { porCor, porSombra, anota, limpa }
  })
  if (cfg.cit) {
    // Tokens do @cit que o preview não declara (ex.: sombra igual à --sh-flat): sonda num bloco próprio.
    const css = readFileSync(cfg.cit, "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
    const brand = (cfg.brand || "centralit").replace(/-/g, "\\-")
    const bloco = css.match(new RegExp(`html\\[data-brand="${brand}"\\]${cfg.tema === "dark" ? "\\.dark" : ""}\\s*\\{([^}]*)\\}`))
    if (!bloco) { console.error(`brands.css sem o bloco da marca ${cfg.brand || "centralit"}`); process.exit(2) }
    await page.evaluate(corpo => {
      const { porCor, porSombra, anota, limpa } = window.__tokens
      const st = document.createElement("style"); st.textContent = `#__cit{${corpo}}`; document.head.appendChild(st)
      const caixa = document.createElement("div"); caixa.id = "__cit"; caixa.style.color = "rgb(1, 2, 3)"
      const sonda = document.createElement("div"); caixa.appendChild(sonda); document.body.appendChild(caixa)
      for (const [, n] of corpo.matchAll(/(--[a-z0-9-]+)\s*:/g)) {
        sonda.style.color = ""; sonda.style.color = `var(${n})`
        const c = sonda.style.color && getComputedStyle(sonda).color
        if (c && c !== "rgb(1, 2, 3)" && !porCor[c]?.length) anota(porCor, c, `${n} (@cit)`)
        sonda.style.boxShadow = ""; sonda.style.boxShadow = `var(${n})`
        const sh = sonda.style.boxShadow && getComputedStyle(sonda).boxShadow
        if (sh && sh !== "none" && !porSombra[limpa(sh)]?.length) anota(porSombra, limpa(sh), `${n} (@cit)`)
      }
      caixa.remove(); st.remove()
    }, bloco[1])
  }
  const linhas = []
  let faltou = 0
  for (const p of cfg.pecas) {
    const base = alvo(page, p.seletor)
    if (!(await base.count())) { faltou++; linhas.push(`| ${p.nome} | ✖ não encontrado: \`${p.seletor}\` | | | | | | |`); continue }
    const el = await alvoSubindo(page, p.seletor, p.subir)
    if (!(await el.count())) { faltou++; linhas.push(`| ${p.nome} | ✖ não encontrado: \`${p.seletor}\` | | | | | | |`); continue }
    linhas.push(await el.evaluate((el, { nome, aceitos }) => {
      const { porCor, porSombra } = window.__tokens
      const peso = n => (/^--(background|foreground|card|popover|primary|secondary|muted|accent|destructive|success|warning|info|border|input|ring|sidebar|sh-|radius|ia)/.test(n) ? 0 : 1) * 100 + n.length
      const melhor = l => (l || []).sort((a, b) => peso(a) - peso(b)).slice(0, 2).join(" ou ")
      const limpa = v => v.split(/,(?![^(]*\))/).map(x => x.trim()).filter(x => !/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px$/.test(x)).join(", ") || "none"
      const semToken = v => aceitos[v] ? `${v} ⚠ aceito: ${aceitos[v]}` : `${v} ⚠ sem token`
      const cor = v => {
        if (v === "rgba(0, 0, 0, 0)") return "transparente"
        if (porCor[v]) return `\`${melhor(porCor[v])}\``
        const a = v.match(/^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/)   // token com opacidade: "--success a 15%"
        if (a && porCor[`rgb(${a[1]}, ${a[2]}, ${a[3]})`]) return `\`${melhor(porCor[`rgb(${a[1]}, ${a[2]}, ${a[3]})`])}\` a ${Math.round(+a[4] * 100)}%`
        return semToken(v)
      }
      const px = v => v.split(" ").map(x => x.replace("px", "")).join(" ")
      const s = getComputedStyle(el), r = el.getBoundingClientRect()
      const sh = limpa(s.boxShadow), sombra = sh === "none" ? "nenhuma" : (porSombra[sh] ? `\`${melhor(porSombra[sh])}\`` : semToken(sh))
      const lados = ["Top", "Right", "Bottom", "Left"].map(l => s[`border${l}Width`] === "0px" ? null : `${px(s[`border${l}Width`])} ${s[`border${l}Style`]} ${cor(s[`border${l}Color`])}`)
      const nomesLado = ["cima", "direita", "baixo", "esquerda"]
      const borda = lados.every(l => !l) ? "nenhuma" : new Set(lados).size === 1 ? lados[0] : lados.map((l, i) => l && `${nomesLado[i]} ${l}`).filter(Boolean).join(", ")
      const quem = `${el.tagName.toLowerCase()}${el.getAttribute("role") ? "[" + el.getAttribute("role") + "]" : ""} "${(el.innerText || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 28)}"`
      return `| ${nome} | ${quem} | ${Math.round(r.width)}×${Math.round(r.height)} | ${px(s.padding)} | ${px(s.borderRadius)} | ${s.fontSize.replace("px", "")} / ${s.fontWeight} / ${s.lineHeight.replace("px", "")} | texto ${cor(s.color)}, fundo ${cor(s.backgroundColor)} | ${borda}; sombra ${sombra}${s.gap !== "normal" ? `; gap ${px(s.gap)}` : ""} |`
    }, { nome: p.nome, aceitos: cfg.aceitos || {} }))
  }
  // Por largura: o tamanho (e as colunas das grades) de cada peça nos pontos de quebra.
  let porLargura = ""
  if (cfg.larguras?.length) {
    const cols = {}
    for (const w of cfg.larguras) {
      const { ctx, page: pg } = await abrir(browser, cfg, { ...cfg, largura: w })
      for (const p of cfg.pecas) {
        const base = alvo(pg, p.seletor)
        let v = "não aparece"
        if (await base.count() && await base.isVisible()) {
          const el = await alvoSubindo(pg, p.seletor, p.subir)
          v = await el.evaluate((el, contar) => {
            const r = el.getBoundingClientRect()
            let t = `${Math.round(r.width)}×${Math.round(r.height)}`
            if (contar) { const xs = new Set([...el.children].filter(c => c.getBoundingClientRect().width > 0).map(c => Math.round(c.getBoundingClientRect().left))); t += `, ${xs.size} col.` }
            return t
          }, !!p.colunas)
        }
        ;(cols[p.nome] ??= []).push(v)
      }
      await ctx.close()
    }
    porLargura = `\n## Por largura\n\n| Peça | ${cfg.larguras.join(" | ")} |\n|---|${cfg.larguras.map(() => "---").join("|")}|\n` +
      Object.entries(cols).map(([n, v]) => `| ${n} | ${v.join(" | ")} |`).join("\n") + "\n"
  }
  await browser.close()
  const md = `<!-- Gerado por referencias.mjs medir a partir do preview. Não editar à mão: rode de novo. -->\n` +
    `Largura ${cfg.largura ?? 1440}, tema ${cfg.tema ?? "light"}. Medidas em px. "⚠ aceito" é valor sem token aprovado, com dono.\n\n` +
    `| Peça | Elemento medido (confira) | Largura×altura | Padding | Raio | Fonte (tamanho / peso / linha) | Cores | Borda, sombra, gap |\n|---|---|---|---|---|---|---|---|\n` + linhas.join("\n") + "\n" + porLargura
  mkdirSync(dirname(saida), { recursive: true }); writeFileSync(saida, md)
  const sem = (md.match(/⚠ sem token/g) || []).length, ac = (md.match(/⚠ aceito:/g) || []).length
  console.log(`${cfg.pecas.length - faltou}/${cfg.pecas.length} peça(s) medidas em ${saida}` +
    (sem ? ` · ${sem} valor(es) sem token: corrija no protótipo ou aceite com dono em "aceitos"` : "") + (ac ? ` · ${ac} aceito(s)` : ""))
  process.exit(faltou || sem ? 1 : 0)
}

async function conferir(ref, dev) {
  let PNG, pixelmatch
  try { ({ PNG } = await doProjeto("pngjs")); const pm = await doProjeto("pixelmatch"); pixelmatch = typeof pm.default === "function" ? pm.default : pm.default.default } catch {
    console.error("conferir precisa de pngjs e pixelmatch instalados."); process.exit(2) }
  let faltam = 0
  for (const f of readdirSync(ref).filter(f => f.endsWith(".png")).sort()) {
    if (!existsSync(join(dev, f))) { faltam++; console.log(`    –   ${f}: sem captura do dev`); continue }
    const a = PNG.sync.read(readFileSync(join(ref, f))), b = PNG.sync.read(readFileSync(join(dev, f)))
    const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height)
    const corta = img => { const o = new PNG({ width: w, height: h }); PNG.bitblt(img, o, 0, 0, w, h, 0, 0); return o }
    const n = pixelmatch(corta(a).data, corta(b).data, null, w, h, { threshold: 0.1 })
    const tam = a.width === b.width && a.height === b.height ? "" : ` (tamanho difere: ${a.width}×${a.height} × ${b.width}×${b.height})`
    console.log(`${(100 * n / (w * h)).toFixed(1).padStart(5)}%  ${f}${tam}`)
  }
  if (faltam) console.log(`${faltam} estado(s) sem captura do dev`)
}

async function textos(arq, pasta) {
  const cfg = lerJson(arq), chromium = await navegador()
  validaEstados(cfg)
  mkdirSync(pasta, { recursive: true })
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {})
  let falhas = 0
  for (const e of cfg.estados.filter(e => !so || so.has(e.nome))) {
    let ctx
    try {
      const r = await abrir(browser, cfg, e); ctx = r.ctx
      if (cfg.esconder) await r.page.evaluate(sel => document.querySelectorAll(sel).forEach(n => n.remove()), cfg.esconder)
      // Árvore de acessibilidade: o texto visível e o papel e nome de cada controle, como o leitor de tela vê.
      // Sem o endereço dos links: rota é decisão da engenharia; o texto do link basta.
      const arvore = (await r.page.locator("body").ariaSnapshot()).split("\n").filter(l => !/^\s*- \/url:/.test(l))
        .map((l, i, ls) => /:$/.test(l) && !((ls[i + 1] || "").search(/\S/) > l.search(/\S/)) ? l.slice(0, -1) : l).join("\n")
      // Tooltip nativo (atributo title): a árvore de acessibilidade não mostra, mas é texto que o usuário vê.
      const titulos = await r.page.evaluate(() => [...new Set([...document.querySelectorAll("[title]")].filter(el => el.offsetParent !== null && el.title.trim())
        .map(el => `- title "${el.title.trim()}" em ${el.getAttribute("role") || el.tagName.toLowerCase()} "${(el.innerText || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40)}"`))])
      const extra = titulos.length ? `\n# tooltips nativos (atributo title)\n${titulos.join("\n")}\n` : ""
      writeFileSync(join(pasta, `${e.nome}.yml`), `# ${e.nome} · gerado por referencias.mjs textos a partir do preview. Textos e nomes exatos.\n${arvore}\n${extra}`)
      console.log(`✔ ${e.nome}`)
    } catch (err) { falhas++; console.log(`✖ ${e.nome}: ${err.message.split("\n")[0]}`) }
    await ctx?.close()
  }
  await browser.close()
  process.exit(falhas ? 1 : 0)
}

async function icones(arq, pasta) {
  const cfg = lerJson(arq), chromium = await navegador()
  // Fonte dos SVGs: o lucide-react do sandbox (ou do repo do @cit, em "lucide": ".../lucide-react/dist/esm/icons").
  let dir = cfg.lucide
  if (!dir) try { dir = join(dirname(createRequire(join(process.cwd(), "x.js")).resolve("lucide-react/package.json")), "dist/esm/icons") } catch {}
  if (!dir || !existsSync(dir)) { console.error('lucide-react não encontrado: informe "lucide" no estados.json (pasta dist/esm/icons)'); process.exit(2) }
  const svg = (nome, visto = new Set()) => {
    let f = join(dir, `${nome}.mjs`)
    if (!existsSync(f)) { const alt = nome.replace(/([a-z])(\d)/g, "$1-$2"); if (alt !== nome) return svg(alt, visto) }
    if (!existsSync(f) || visto.has(nome)) return null
    const t = readFileSync(f, "utf8"), alias = t.match(/export \{ default \} from '\.\/([a-z0-9-]+)\.mjs'/)
    if (alias) return svg(alias[1], visto.add(nome))
    const no = t.match(/const __iconNode = (\[[\s\S]*?\]);\n/); if (!no) return null
    const nodes = Function(`return ${no[1]}`)()
    const filhos = nodes.map(([tag, at]) => `  <${tag} ${Object.entries(at).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ")}/>`).join("\n")
    return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n${filhos}\n</svg>\n`
  }
  mkdirSync(pasta, { recursive: true })
  const browser = await chromium.launch(process.env.PW_EXE ? { executablePath: process.env.PW_EXE } : {})
  const porEstado = {}, todos = new Set()
  for (const e of cfg.estados.filter(e => !so || so.has(e.nome))) {
    let ctx
    try {
      const r = await abrir(browser, cfg, e); ctx = r.ctx
      const nomes = await r.page.evaluate(() => [...new Set([...document.querySelectorAll("svg[class*=lucide-]")].flatMap(s => [...s.classList].filter(c => c.startsWith("lucide-")).map(c => c.slice(7))))])
      porEstado[e.nome] = nomes; nomes.forEach(n => todos.add(n))
    } catch (err) { console.log(`✖ ${e.nome}: ${err.message.split("\n")[0]}`) }
    await ctx?.close()
  }
  await browser.close()
  const faltou = []
  for (const n of todos) { const x = svg(n); if (x) writeFileSync(join(pasta, `${n.replace(/([a-z])(\d)/g, "$1-$2")}.svg`), x); else faltou.push(n) }
  for (const [e, n] of Object.entries(porEstado)) console.log(`${e}: ${n.join(", ") || "nenhum"}`)
  console.log(`${todos.size - faltou.length} SVG(s) em ${pasta}${faltou.length ? ` · sem arquivo no lucide-react: ${faltou.join(", ")}` : ""}`)
  process.exit(faltou.length ? 1 : 0)
}

if (cmd === "capturar" && args.length === 2) await capturar(...args)
else if (cmd === "icones" && args.length === 2) await icones(...args)
else if (cmd === "textos" && args.length === 2) await textos(...args)
else if (cmd === "dados" && args.length === 2) await dados(...args)
else if (cmd === "medir" && args.length === 2) await medir(...args)
else if (cmd === "conferir" && args.length === 2) await conferir(...args)
else { console.log("node referencias.mjs capturar estados.json <pasta> [--so nome1,nome2]\nnode referencias.mjs dados estados.json <pasta dados/>\nnode referencias.mjs medir medidas.json <arquivo.md>\nnode referencias.mjs conferir <referencia> <capturas do dev>\nnode referencias.mjs icones estados.json <pasta assets/icones>\nnode referencias.mjs textos estados.json <pasta textos>"); process.exit(2) }
