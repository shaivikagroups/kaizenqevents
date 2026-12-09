import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { cn, formatDateRange, formatShortDate, formatMonthDay } from '../src/utils/index.ts';
import { loadTsModule } from './loadTs.ts';
import type { Event, OrganizerProfile } from '../src/types/index.ts';

const { events } = loadTsModule<{ events: Event[] }>('src/data/events.ts');
const { organizers } = loadTsModule<{ organizers: OrganizerProfile[] }>('src/data/organizers.ts');

const ROOT = process.cwd();

describe('White-Box Testing: Utility & Data Internals', () => {
  it('cn() filters falsy values and joins class names cleanly', () => {
    assert.equal(cn('btn', false, undefined, null, 'btn-primary', ''), 'btn btn-primary');
    assert.equal(cn(), '');
  });

  it('formatDateRange() formats same-month and single-day ranges accurately', () => {
    assert.equal(formatDateRange('2027-01-04', '2027-01-09'), '4 – 9 Jan 2027');
    assert.equal(formatDateRange('2027-01-04', '2027-01-04'), formatShortDate('2027-01-04'));
  });

  it('formatMonthDay() extracts short month and numeric day', () => {
    const md = formatMonthDay('2027-01-04');
    assert.equal(md.day, '4');
    assert.equal(md.month, 'Jan');
  });

  it('every event in events.ts has unique id, valid dates, and non-empty organizers', () => {
    const ids = new Set<string>();
    for (const evt of events) {
      assert.ok(evt.id.length > 0, 'Event id must be non-empty');
      assert.ok(!ids.has(evt.id), `Duplicate event id: ${evt.id}`);
      ids.add(evt.id);
      assert.ok(!Number.isNaN(Date.parse(evt.date)), `Invalid start date for ${evt.id}`);
      assert.ok(evt.organizers.length > 0, `Missing organizers for ${evt.id}`);
    }
    assert.ok(organizers.length > 0);
  });

  it('google_apps_script.js escapeHtml() and sanitizeSheetCell() behave correctly', () => {
    const scriptSource = fs.readFileSync(path.join(ROOT, 'google_apps_script.js'), 'utf8');
    const context: Record<string, unknown> = {};
    vm.createContext(context);
    vm.runInContext(scriptSource, context);

    const escapeHtml = context.escapeHtml as (v: unknown) => string;
    const sanitizeSheetCell = context.sanitizeSheetCell as (v: unknown) => string;

    assert.equal(
      escapeHtml('<script>alert("xss")</script>'),
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
    assert.equal(escapeHtml(null), '');

    assert.equal(sanitizeSheetCell('=CMD|"/C calc"!A0'), "'=CMD|\"/C calc\"!A0");
    assert.equal(sanitizeSheetCell('+1234'), "'+1234");
    assert.equal(sanitizeSheetCell('-1234'), "'-1234");
    assert.equal(sanitizeSheetCell('@SUM(A1:A2)'), "'@SUM(A1:A2)");
    assert.equal(sanitizeSheetCell('Normal Name'), 'Normal Name');
  });
});
