import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

function scan(root: string, files: string[] = []) {
  for (const item of readdirSync(root, { withFileTypes: true })) {
    const file = join(root, item.name);
    if (
      item.isDirectory() &&
      !item.name.startsWith('.') &&
      item.name !== '__tests__'
    )
      scan(file, files);
    if (item.isFile() && item.name.endsWith('.tsx')) files.push(file);
  }
  return files;
}

test('core tables always provide a loading flag or pass through table options', () => {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const missing: string[] = [];
  let tables = 0;
  for (const file of scan(root)) {
    const body = readFileSync(file, 'utf8');
    if (!body.includes('@tokenflash/core-ui') || !body.includes('Table'))
      continue;
    const tree = ts.createSourceFile(file, body, ts.ScriptTarget.Latest, true);
    const names = new Set<string>();
    for (const stmt of tree.statements) {
      if (
        !ts.isImportDeclaration(stmt) ||
        !ts.isStringLiteral(stmt.moduleSpecifier) ||
        stmt.moduleSpecifier.text !== '@tokenflash/core-ui'
      )
        continue;
      const imports = stmt.importClause?.namedBindings;
      if (!imports || !ts.isNamedImports(imports)) continue;
      for (const spec of imports.elements) {
        if ((spec.propertyName || spec.name).text === 'Table')
          names.add(spec.name.text);
      }
    }
    const inspect = (n: ts.Node) => {
      if (
        (ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) &&
        names.has(n.tagName.getText())
      ) {
        ++tables;
        if (
          !n.attributes.properties.some(
            (p) => ts.isJsxSpreadAttribute(p) || p.name.getText() === 'loading'
          )
        ) {
          missing.push(
            relative(root, file) +
              '#' +
              (tree.getLineAndCharacterOfPosition(n.getStart()).line + 1)
          );
        }
      }
      ts.forEachChild(n, inspect);
    };
    inspect(tree);
  }
  assert.ok(tables > 0);
  // A missing value is forwarded to Ant Spin as undefined, leaving rows blocked.
  assert.deepEqual(missing, []);
});
