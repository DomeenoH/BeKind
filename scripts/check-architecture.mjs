import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import ts from 'typescript';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = join(root, 'src');
const guardedLayers = ['data', 'lib'];
const errors = [];

function sourceFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return extname(path) === '.ts' && !path.endsWith('.test.ts') ? [path] : [];
  });
}

function layerOf(path) {
  const parts = relative(sourceRoot, path).split(sep);
  return guardedLayers.includes(parts[0]) ? parts[0] : undefined;
}

function inspectSpecifier(file, specifier) {
  const sourceLayer = layerOf(file);
  if (!sourceLayer) return;

  if (!specifier.startsWith('.')) {
    const allowedExternal = sourceLayer === 'lib' && specifier === 'qrcode';
    if (!allowedExternal) {
      errors.push(`${relative(root, file)}: ${sourceLayer} may not depend on external module ${specifier}`);
    }
    return;
  }

  const target = resolve(dirname(file), specifier);
  const targetLayer = relative(sourceRoot, target).split(sep)[0];
  const allowedLayers = sourceLayer === 'data' ? ['data'] : ['data', 'lib'];

  if (!allowedLayers.includes(targetLayer)) {
    errors.push(`${relative(root, file)}: ${sourceLayer} may only depend on ${allowedLayers.join('/')}, found ${specifier}`);
  }
}

for (const file of [...sourceFiles(join(sourceRoot, 'data')), ...sourceFiles(join(sourceRoot, 'lib'))]) {
  const source = readFileSync(file, 'utf8');
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      inspectSpecifier(file, node.moduleSpecifier.text);
    }

    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const argument = node.arguments[0];
      if (argument && ts.isStringLiteral(argument)) inspectSpecifier(file, argument.text);
    }

    ts.forEachChild(node, visit);
  }

  visit(ast);
}

if (errors.length > 0) {
  console.error(`Architecture boundary violations (${errors.length}):\n${errors.map((error) => `- ${error}`).join('\n')}`);
  process.exitCode = 1;
} else {
  console.log('Architecture boundaries passed: data → data; lib → data/lib.');
}
