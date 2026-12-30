// O que o instalador faz com os arquivos que já existem no projeto. Roda com
// `node --test scripts/*.test.mjs`. Cada caso instala numa pasta temporária.
import { test } from "node:test"
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { tmpdir } from "node:os"
import { fileURLToPath } from "node:url"

const PKG = join(dirname(fileURLToPath(import.meta.url)), "..")
const ler = (...p) => readFileSync(join(...p), "utf8")
const instalar = (dir) => execFileSync("node", [join(PKG, "install.mjs")], { cwd: dir, encoding: "utf8" })
const conta = (txt, trecho) => txt.split(trecho).length - 1
const TITULO = "## O Design System é obrigatório em toda UI"
const INI = "<!-- px-skills:ds:inicio"
const FIM = "<!-- px-skills:ds:fim -->"

function pasta(t, arquivos = {}) {
  const dir = mkdtempSync(join(tmpdir(), "px-inst-"))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  for (const [nome, texto] of Object.entries(arquivos)) {
    mkdirSync(dirname(join(dir, nome)), { recursive: true })
    writeFileSync(join(dir, nome), texto)
  }
  return dir
}
function hook(dir) {
  // Cache recente com versão antiga: o hook não vai à rede no teste.
  mkdirSync(join(dir, ".claude", "skills"), { recursive: true })
  writeFileSync(join(dir, ".claude", "skills", ".px-skills-check"), JSON.stringify({ ts: Date.now(), latest: "0.0.1" }))
  const env = { ...process.env, CIT_REGISTRY_TOKEN: "teste" }
  return execFileSync("node", [".claude/hooks/check-versao.mjs"], { cwd: dir, encoding: "utf8", env })
}

test("projeto novo recebe o ponteiro, o bloco e o lembrete; reinstalar não muda nada", (t) => {
  const dir = pasta(t)
  instalar(dir)
  const um = ler(dir, "CLAUDE.md")
  assert.ok(um.startsWith("# CLAUDE.md"))
  assert.equal(conta(um, TITULO), 1)
  assert.equal(conta(um, "## Protocolo PX/UX"), 1)
  instalar(dir)
  assert.equal(ler(dir, "CLAUDE.md"), um)
  const saida = JSON.parse(hook(dir))
  assert.equal(saida.systemMessage, undefined)
  assert.match(saida.hookSpecificOutput.additionalContext, /design-system\/fichas/)
})

test("projeto que já tem o ponteiro ganha o bloco, sem perder nem repetir texto", (t) => {
  const antes = "# Produto\n\nLeia `docs/px-protocol.md`.\n\n## Regras do time\n\nNão mexer em $& nem em $1.\n"
  const dir = pasta(t, { "CLAUDE.md": antes })
  instalar(dir)
  const txt = ler(dir, "CLAUDE.md")
  assert.ok(txt.startsWith(antes.trimEnd()))
  assert.equal(conta(txt, "## Protocolo PX/UX"), 0)
  assert.equal(conta(txt, TITULO), 1)
})

test("bloco antigo é trocado no lugar, e o texto em volta fica igual", (t) => {
  const antes = `# P\n\ndocs/px-protocol.md\n\n${INI} (velho) -->\ntexto velho\n${FIM}\n\n## Depois\n\nfica\n`
  const dir = pasta(t, { "CLAUDE.md": antes })
  instalar(dir)
  const txt = ler(dir, "CLAUDE.md")
  assert.equal(conta(txt, "texto velho"), 0)
  assert.equal(conta(txt, INI), 1)
  assert.ok(txt.startsWith("# P\n\ndocs/px-protocol.md\n\n" + INI))
  assert.ok(txt.endsWith(`${FIM}\n\n## Depois\n\nfica\n`))
})

test("marcador incompleto não é tocado", (t) => {
  const antes = `# P\n\ndocs/px-protocol.md\n\n${INI} -->\nsem fim\n`
  const dir = pasta(t, { "CLAUDE.md": antes })
  const saida = instalar(dir)
  assert.equal(ler(dir, "CLAUDE.md"), antes)
  assert.match(saida, /marcadores do bloco/)
})

test("arquivo com quebra de linha do Windows continua com ela", (t) => {
  const dir = pasta(t, { "CLAUDE.md": "# P\r\n\r\ndocs/px-protocol.md\r\n" })
  instalar(dir)
  const txt = ler(dir, "CLAUDE.md")
  assert.equal(conta(txt, "\n"), conta(txt, "\r\n"))
  instalar(dir)
  assert.equal(ler(dir, "CLAUDE.md"), txt)
})

test("protocolo sem edição é atualizado; com edição do time é mantido", (t) => {
  const novo = ler(PKG, "assets", "px-protocol.md")
  const antigo = execFileSync("git", ["show", "be05208:assets/px-protocol.md"], { cwd: PKG, encoding: "utf8" })
  assert.notEqual(antigo, novo)
  const limpo = pasta(t, { "docs/px-protocol.md": antigo })
  instalar(limpo)
  assert.equal(ler(limpo, "docs", "px-protocol.md"), novo)
  const editado = pasta(t, { "docs/px-protocol.md": antigo + "\nregra do time\n" })
  instalar(editado)
  assert.equal(ler(editado, "docs", "px-protocol.md"), antigo + "\nregra do time\n")
})

test("o hash do protocolo atual está na lista de versões publicadas", () => {
  const h = createHash("sha256").update(ler(PKG, "assets", "px-protocol.md").replace(/\r\n/g, "\n")).digest("hex")
  assert.ok(JSON.parse(ler(PKG, "assets", "px-protocol-versoes.json")).includes(h), `acrescente ${h}`)
})

test("o lembrete também sai numa worktree", (t) => {
  const dir = pasta(t)
  const git = (...a) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...a], { cwd: dir, stdio: "pipe" })
  instalar(dir)
  git("init", "-q")
  git("add", "-A")
  git("commit", "-qm", "x")
  git("worktree", "add", "-q", "wt")
  assert.match(hook(join(dir, "wt")), /design-system\/fichas/)
})

test("projeto sem as fichas não recebe o lembrete", (t) => {
  const dir = pasta(t)
  mkdirSync(join(dir, ".claude", "hooks"), { recursive: true })
  cpSync(join(PKG, "assets", "hooks", "check-versao.mjs"), join(dir, ".claude", "hooks", "check-versao.mjs"))
  assert.equal(hook(dir), "")
  assert.ok(!existsSync(join(dir, "docs")))
})
