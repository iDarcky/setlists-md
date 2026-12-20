// iOS/iPadOS 26-27: an installed app with `black-translucent` draws under the
// status bar, and the system lays a frosted blur band over the top of the page
// that no CSS can switch off. Owner, 20 Dec 2026, iPad: "i cannot see the top
// of the page because of the new ipados update". `default` starts the app below
// the bar instead, and iOS paints the bar in `theme-color`.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');

describe('installed app status bar', () => {
  it('uses the opaque default bar, not black-translucent', () => {
    expect(html).toMatch(/name="apple-mobile-web-app-status-bar-style" content="default"/);
    expect(html).not.toMatch(/content="black-translucent"/);
  });

  it('keeps a theme-color for light and dark, which colours the bar', () => {
    expect(html).toMatch(/theme-color" media="\(prefers-color-scheme: light\)"/);
    expect(html).toMatch(/theme-color" media="\(prefers-color-scheme: dark\)"/);
  });
});
