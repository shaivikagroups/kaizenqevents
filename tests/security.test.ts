import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function listSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', '.vercel'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listSourceFiles(full));
    } else if (/\.(ts|tsx|js|json|toml|html)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe('Security Testing: Static Hardening, Secrets & Headers', () => {
  it('no Cashfree or Razorpay secret keys are hardcoded in the repository', () => {
    const files = listSourceFiles(ROOT);
    const forbiddenPatterns = [
      /cfsk_ma_prod_[a-zA-Z0-9_]+/,
      /cfsk_ma_test_[a-zA-Z0-9_]+/,
      /QI5fkpqv95GcC6w6ikLWIJ5Z/,
    ];
    for (const file of files) {
      if (file.endsWith('security.test.ts')) continue;
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of forbiddenPatterns) {
        assert.ok(!pattern.test(content), `Forbidden secret pattern ${pattern} found in ${file}`);
      }
    }
  });

  it('auth.ts does not transmit plaintext passwords to Google Sheets', () => {
    const authSrc = fs.readFileSync(path.join(ROOT, 'src/services/auth.ts'), 'utf8');
    const sheetsCallMatch = authSrc.match(/logActionToSheets\(\{[\s\S]*?\}\)/g) || [];
    assert.ok(sheetsCallMatch.length > 0);
    for (const block of sheetsCallMatch) {
      assert.ok(!block.includes('password:'), 'logActionToSheets must never log plaintext password');
      assert.ok(!block.includes('confirmPassword:'), 'logActionToSheets must never log confirmPassword');
    }
  });

  it('google_apps_script.js reads secrets via PropertiesService, escapes HTML, and enforces HTTPS return_url', () => {
    const gas = fs.readFileSync(path.join(ROOT, 'google_apps_script.js'), 'utf8');
    assert.ok(gas.includes('PropertiesService.getScriptProperties()'));
    assert.ok(gas.includes('escapeHtml('));
    assert.ok(gas.includes('sanitizeSheetCell('));
    assert.ok(gas.includes('indexOf("https://") === 0'));
  });

  it('vercel.json and netlify.toml configure security and immutable asset caching headers', () => {
    const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
    const headerKeys = new Set<string>();
    for (const rule of vercel.headers || []) {
      for (const h of rule.headers || []) {
        headerKeys.add(h.key);
      }
    }
    for (const required of [
      'Cache-Control',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
      'Strict-Transport-Security',
    ]) {
      assert.ok(headerKeys.has(required), `vercel.json missing header: ${required}`);
    }

    const netlify = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
    assert.ok(netlify.includes('X-Content-Type-Options = "nosniff"'));
    assert.ok(netlify.includes('X-Frame-Options = "DENY"'));
    assert.ok(netlify.includes('Strict-Transport-Security'));
  });
});
