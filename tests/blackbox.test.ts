import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadTsModule } from './loadTs.ts';
import type { Event } from '../src/types/index.ts';

const { events } = loadTsModule<{ events: Event[] }>('src/data/events.ts');

const ROOT = process.cwd();

describe('Black-Box Testing: Business Rules, Registration & SEO Contracts', () => {
  it('Agentic AI Workshop has expected title, dates, price, status, and organizers', () => {
    const agentic = events.find((e) => e.id === 'AGENTIC_AI');
    assert.ok(agentic, 'AGENTIC_AI event must exist');
    assert.equal(agentic.title, 'Agentic AI Workshop');
    assert.equal(agentic.status, 'Open');
    assert.equal(agentic.date, '2027-01-04');
    assert.equal(agentic.endDate, '2027-01-09');
    assert.equal(agentic.price, 299);
    assert.equal(agentic.isPaid, true);
    assert.ok(
      !agentic.organizers.some((o) => o.name === 'Reddy Prasanna Maddipatla'),
      'Reddy Prasanna Maddipatla must not be in Agentic AI Workshop organizers'
    );
  });

  it('Past bootcamps (GITHUB, PYTHON, JAVA, GENERATIVE AI) are marked Closed', () => {
    for (const id of ['GITHUB', 'PYTHON', 'JAVA', 'GENERATIVE AI']) {
      const evt = events.find((e) => e.id === id);
      assert.ok(evt, `${id} must exist`);
      assert.equal(evt.status, 'Closed', `${id} must have status Closed`);
    }
  });

  it('EventRegisterPage enforces KQEAG2K27 coupon and closes past bootcamps', () => {
    const registerPage = fs.readFileSync(path.join(ROOT, 'src/pages/EventRegisterPage.tsx'), 'utf8');
    assert.ok(registerPage.includes("'KQEAG2K27'"), 'Coupon KQEAG2K27 must be active');
    assert.ok(!registerPage.includes("'KQEAG2K26'"), 'Old coupon KQEAG2K26 must be removed');
    assert.ok(
      registerPage.includes("['GITHUB', 'JAVA', 'PYTHON', 'GENERATIVE AI']"),
      'Closed registration form list must include GENERATIVE AI'
    );
  });

  it('SEO files (robots.txt, sitemap.xml, index.html) expose public routes and block admin', () => {
    const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
    const sitemap = fs.readFileSync(path.join(ROOT, 'public/sitemap.xml'), 'utf8');
    const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

    assert.ok(robots.includes('Disallow: /admin'));
    assert.ok(robots.includes('Sitemap: https://kaizenqevents.click/sitemap.xml'));
    assert.ok(sitemap.includes('https://kaizenqevents.click/events/AGENTIC_AI'));
    assert.ok(indexHtml.includes('<link rel="canonical" href="https://kaizenqevents.click/" />'));
    assert.ok(indexHtml.includes('https://sdk.cashfree.com/js/v3/cashfree.js'));
  });
});
