// Extrai do @cit só as variáveis CSS, para stacks sem Tailwind/bundler.
// Tira @import (fontsource) e @theme (Tailwind v4), que o navegador não entende.
// Uso: node cit-css-puro.mjs <repo do @cit>/registry/cit/theme/brands.css > cit-tokens.css
// Provisório: o ideal é o próprio @cit publicar este arquivo (pedido feito ao dono do DS).
import fs from "node:fs"
let css = fs.readFileSync(process.argv[2], "utf8")
css = css.replace(/@import[^;]+;\s*/g, "")
let i; while ((i = css.indexOf("@theme")) !== -1) { let d = 0, j = css.indexOf("{", i); for (; j < css.length; j++) { if (css[j] === "{") d++; else if (css[j] === "}" && --d === 0) break } css = css.slice(0, i) + css.slice(j + 1) }
process.stdout.write("/* Gerado de brands.css do @cit: só variáveis. A fonte é a de --font-sans: se o styleguide do produto a sobrescreve, vale a do produto; se for Inter/Geist, carregue o arquivo da fonte por conta própria. */\n" + css.trim() + "\n")
