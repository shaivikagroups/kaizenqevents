import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const cache = new Map<string, unknown>();

/**
 * Loads a TypeScript module from src/ using TypeScript's CommonJS transpiler
 * so extensionless relative imports (e.g. './organizers') resolve under Node.
 */
export function loadTsModule<T = Record<string, unknown>>(relPath: string): T {
  const absPath = path.resolve(process.cwd(), relPath);
  if (cache.has(absPath)) {
    return cache.get(absPath) as T;
  }

  const source = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: absPath,
  });

  const mod = { exports: {} as Record<string, unknown> };
  const localRequire = (specifier: string) => {
    if (specifier.startsWith('.')) {
      const base = path.resolve(path.dirname(absPath), specifier);
      const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return loadTsModule(path.relative(process.cwd(), candidate));
        }
      }
    }
    return require(specifier);
  };

  const fn = new Function('require', 'module', 'exports', '__filename', '__dirname', transpiled.outputText);
  fn(localRequire, mod, mod.exports, absPath, path.dirname(absPath));
  cache.set(absPath, mod.exports);
  return mod.exports as T;
}
