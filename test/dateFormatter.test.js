// -----------------------------------------------------------------------------
// Date formatters are created once and reused: a new Intl.DateTimeFormat at
// every call keeps native memory, freed too late for a small container.
// -----------------------------------------------------------------------------

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localTime } from '../src/devices.js';
import { shortTime } from '../src/widget.js';

const START = Date.parse('2026-10-14T12:05:00.000Z');
const HOUR = 3_600_000;

/** How many formatters `run` creates over 200 calls, one hour apart. */
function created(run) {
  const Original = Intl.DateTimeFormat;
  let count = 0;
  Intl.DateTimeFormat = class extends Original {
    constructor(...args) {
      super(...args);
      count += 1;
    }
  };
  try {
    for (let i = 0; i < 200; i += 1) run(START + i * HOUR);
  } finally {
    Intl.DateTimeFormat = Original;
  }
  return count;
}

test('the times of the widget', () => {
  const count = created((at) => shortTime(new Date(at).toISOString(), 'America/Denver', 'fr'));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('the times of the texts', () => {
  const count = created((at) => localTime(new Date(at).toISOString(), 'America/Denver'));
  assert.ok(count <= 1, `${count} formatters created`);
});

test('each time zone keeps its own time, an unknown one still falls back', () => {
  const iso = new Date(START).toISOString();
  assert.match(shortTime(iso, 'America/Denver', 'en'), /06:05/);
  assert.match(shortTime(iso, 'America/New_York', 'en'), /08:05/);
  assert.equal(shortTime(iso, 'Not/AZone', 'en'), shortTime(iso, undefined, 'en'));
});
