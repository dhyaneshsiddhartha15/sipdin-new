/**
 * npm run i18n
 *
 * 1. Lists every text written as t("…") or rich("…") that has no Arabic in i18n/ar.
 *    Texts of client components must be in i18n/ar/client (or i18n/ar/builder for the website builder).
 * 2. After `npm run build`, reads the finished Arabic pages and lists English words that are still there.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((x) => (x.isDirectory() ? walk(path.join(dir, x.name)) : [path.join(dir, x.name)]))
    : [];
const short = (file) => path.relative(ROOT, file).replaceAll("\\", "/");
const parse = (file) => ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

/* The Arabic texts */
const NUMBER = /\d+(?:[.,]\d+)*/g;
const bare = (text) => text.replace(NUMBER, "#");
const numbers = (text) => (text.match(NUMBER) ?? []).sort().join(" ");
const holes = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(" ");
const problems = [];

function dictionary(folder) {
  const words = new Set();
  for (const file of walk(path.join(ROOT, "i18n/ar", folder))) {
    const look = (node) => {
      if (ts.isPropertyAssignment(node) && ts.isStringLiteralLike(node.initializer) && (ts.isStringLiteralLike(node.name) || ts.isIdentifier(node.name))) {
        const [from, to] = [node.name.text, node.initializer.text];
        if (words.has(from)) problems.push(`Twice in ${folder}: ${from}`);
        if (holes(from) !== holes(to)) problems.push(`Different {…} in ${short(file)}: ${from}`);
        words.add(from);
        if (numbers(from) && numbers(from) === numbers(to)) words.add(bare(from));
      }
      ts.forEachChild(node, look);
    };
    look(parse(file));
  }
  return { has: (text) => words.has(text) || words.has(bare(text)), size: words.size };
}
const CLIENT = dictionary("client");
const BUILDER = dictionary("builder");
const SERVER = dictionary("server");

/* The code */
const files = ["app", "components", "lib"].flatMap((dir) => walk(path.join(ROOT, dir))).filter((file) => /\.tsx?$/.test(file) && !/\.d\.ts$/.test(file));
const sources = new Map(files.map((file) => [file, parse(file)]));

const find = (from, name) => {
  const base = name.startsWith("@/") ? path.join(ROOT, name.slice(2)) : name.startsWith(".") ? path.resolve(path.dirname(from), name) : undefined;
  return base && ["", ".ts", ".tsx", "/index.ts", "/index.tsx"].map((end) => path.normalize(base + end)).find((file) => sources.has(file));
};
const imports = (file) =>
  sources
    .get(file)
    .statements.filter((x) => (ts.isImportDeclaration(x) && !x.importClause?.isTypeOnly) || (ts.isExportDeclaration(x) && x.moduleSpecifier))
    .map((x) => find(file, x.moduleSpecifier.text))
    .filter(Boolean);
const reach = (starts) => {
  const seen = new Set(starts);
  for (const file of seen) for (const next of imports(file)) seen.add(next);
  return seen;
};
/** Files that are used by a page at all. */
const used = reach(files.filter((file) => /[\\/]app[\\/]/.test(file)));
const isClient = (file) => sources.get(file).statements.some((x) => ts.isExpressionStatement(x) && x.expression.text === "use client");
for (const file of files) {
  // next/dynamic and import() count too
  if (!used.has(file)) continue;
  const look = (node) => {
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteralLike(node.arguments[0])) {
      const next = find(file, node.arguments[0].text);
      if (next) for (const more of reach([next])) used.add(more);
    }
    ts.forEachChild(node, look);
  };
  look(sources.get(file));
}
const inBrowser = reach([...used].filter(isClient));
const ofBuilder = (file) => /^(components\/(builder|ready)|lib\/sites)\//.test(short(file));

const literals = (node) => {
  if (!node) return [];
  if (ts.isStringLiteralLike(node)) return [node.text];
  if (ts.isConditionalExpression(node)) return [...literals(node.whenTrue), ...literals(node.whenFalse)];
  if (ts.isBinaryExpression(node)) return [...literals(node.left), ...literals(node.right)];
  if (ts.isParenthesizedExpression(node)) return literals(node.expression);
  return [];
};
const missing = new Map();
for (const file of used) {
  const look = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && /^(t|rich)$/.test(node.expression.text)) {
      for (const text of literals(node.arguments[0])) {
        if (!/[A-Za-z]{2}/.test(text.replace(/\{\w+\}/g, ""))) continue;
        const known = CLIENT.has(text) || ((!inBrowser.has(file) || ofBuilder(file)) && BUILDER.has(text)) || (!inBrowser.has(file) && SERVER.has(text));
        if (!known) missing.set(text, { file: short(file), client: inBrowser.has(file) });
      }
    }
    ts.forEachChild(node, look);
  };
  look(sources.get(file));
}

/* The finished pages */
const NAMES = new RegExp(fs.readFileSync(path.join(ROOT, "scripts/i18n-names.txt"), "utf8").split(/\r?\n/).map((x) => x.trim()).filter((x) => x && !x.startsWith("#")).sort((a, b) => b.length - a.length).map((x) => `(?<![A-Za-z])${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z])`).join("|"), "g");
const english = new Map();
const pages = [path.join(ROOT, ".next/server/app/ar.html"), ...walk(path.join(ROOT, ".next/server/app/ar")).filter((x) => x.endsWith(".html"))].filter((x) => fs.existsSync(x));
const plain = (text) => text.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">");
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8").replace(/<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<[^>]+ lang="en"[^>]*>[^<]*/g, " ");
  const texts = [
    ...html.replace(/<script[\s\S]*?<\/script>/g, " ").split(/<[^>]*>/),
    ...[...html.matchAll(/ (?:alt|title|placeholder|aria-label|aria-description)="([^"]*)"/g)].map((x) => x[1]),
    ...[...html.matchAll(/<meta (?:name|property)="(?:[^"]*(?:title|description|alt))" content="([^"]*)"/g)].map((x) => x[1]),
  ];
  for (const raw of texts) {
    const text = plain(raw).trim();
    const left = text.replace(/(?<!\w)\.(?:in|com)\b|https?:\S+|[\w.+-]+@[\w.-]+|[\w-]+(?:\.[\w-]+)+(?:\/\S*)?/g, " ").replace(NAMES, " ");
    if (/[A-Za-z]{2}/.test(left)) english.set(text, [...(english.get(text) ?? []), short(page).replace(".next/server/app/", "")]);
  }
}

const show = (title, lines) => lines.length && console.log(`\n${title} (${lines.length})\n${lines.join("\n")}`);
if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ problems, missing: [...missing].map(([text, x]) => ({ text, ...x })), english: [...english].map(([text, x]) => ({ text, pages: x })) }));
} else {
  show("Problems in i18n/ar", problems);
  show("No Arabic yet", [...missing].map(([text, x]) => `${x.file}${x.client ? " (client)" : ""}: ${text}`));
  show("English on Arabic pages", [...english].map(([text, x]) => `${x[0]}${x.length > 1 ? ` and ${x.length - 1} more` : ""}: ${text.slice(0, 160)}`));
  console.log(`\n${CLIENT.size + BUILDER.size + SERVER.size} texts, ${pages.length} Arabic pages read.`);
}
process.exitCode = problems.length || missing.size || english.size ? 1 : 0;
