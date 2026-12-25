import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

const CANONICAL_HABITS = [
  'Clearly Bounded Role',
  'Embedded in Workflows',
  'Explicit Constraints',
  'Defers Irreversibility',
  'Optimizes for System Outcomes',
  'Progress Through Structure',
  'Visible Accountability',
];

const EXPECTED_ROUTES = [
  '/',
  '/habits/',
  '/habits/habit-1/',
  '/habits/habit-2/',
  '/habits/habit-3/',
  '/habits/habit-4/',
  '/habits/habit-5/',
  '/habits/habit-6/',
  '/habits/habit-7/',
  '/habits/habits-in-practice/',
  '/architecture/',
  '/governance/',
  '/ecosystem/',
  '/self-assessment/',
  '/badge/',
  '/badge/usage/',
  '/resources/',
];

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function walkHtmlFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function assertInOrder(content, labels, fileLabel) {
  let cursor = -1;
  for (const label of labels) {
    const idx = content.indexOf(label, cursor + 1);
    assert.ok(idx !== -1, `Expected "${label}" in order inside ${fileLabel}`);
    cursor = idx;
  }
}

describe('Canonical Habit Contract', () => {
  it('defines all seven canonical habits in order inside src/data/habits.ts', () => {
    const content = readText('src/data/habits.ts');
    assertInOrder(content, CANONICAL_HABITS, 'src/data/habits.ts');
  });

  it('keeps habit markdown pages aligned and free of legacy inline nav links', () => {
    CANONICAL_HABITS.forEach((title, idx) => {
      const rel = `src/pages/habits/habit-${idx + 1}/index.md`;
      const content = readText(rel);
      assert.ok(content.includes(`# Habit ${idx + 1}: ${title}`), `Missing canonical H1 in ${rel}`);
      assert.ok(!content.includes('**[-> Habit'), `Legacy forward link found in ${rel}`);
      assert.ok(!content.includes('<-]('), `Legacy backward link found in ${rel}`);
    });
  });

  it('keeps tools/self-assessment.md, agent protocol, and README aligned with canonical habits', () => {
    for (const rel of [
      'tools/self-assessment.md',
      'tools/agent-self-assessment.md',
      'README.md',
    ]) {
      const content = readText(rel);
      assertInOrder(content, CANONICAL_HABITS, rel);
      assert.ok(!content.includes('//assets/'), `Found double-slash asset URL in ${rel}`);
    }
  });

  it('keeps tools/agent-self-assessment.md byte-for-byte identical to public/agent-self-assessment.md', () => {
    const toolsBuf = fs.readFileSync(path.join(ROOT, 'tools/agent-self-assessment.md'));
    const publicBuf = fs.readFileSync(path.join(ROOT, 'public/agent-self-assessment.md'));
    assert.ok(toolsBuf.equals(publicBuf), 'public/agent-self-assessment.md is out of sync with tools/agent-self-assessment.md');
  });

  it('has no stale "96 criteria" Scorecard references in src/ or tools/', () => {
    const targets = [
      'src/pages/habits/habits-in-practice/index.md',
      'src/pages/governance/index.astro',
      'src/pages/ecosystem/index.astro',
      'src/pages/self-assessment/index.astro',
      'tools/self-assessment.md',
      'tools/agent-self-assessment.md',
    ];
    for (const rel of targets) {
      const content = readText(rel);
      assert.ok(!/\b96\b\s*`?\s*criteria/i.test(content), `Stale 96 criteria count in ${rel}`);
    }
  });
});

describe('Built Site Integrity (dist/)', () => {
  it('contains all expected routes and the public agent protocol file', () => {
    assert.ok(fs.existsSync(DIST), 'dist/ directory missing — run `npm run build` first');
    for (const route of EXPECTED_ROUTES) {
      const filePath = route === '/'
        ? path.join(DIST, 'index.html')
        : path.join(DIST, route.slice(1), 'index.html');
      assert.ok(fs.existsSync(filePath), `Missing built page for route ${route}: ${filePath}`);
    }
    assert.ok(
      fs.existsSync(path.join(DIST, 'agent-self-assessment.md')),
      'Missing dist/agent-self-assessment.md'
    );
  });

  it('enforces baseline HTML semantics and resolves every internal href/src', () => {
    const htmlFiles = walkHtmlFiles(DIST);
    assert.ok(htmlFiles.length >= EXPECTED_ROUTES.length, 'Fewer HTML files built than expected routes');

    const attrPattern = /\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g;

    for (const htmlFile of htmlFiles) {
      const rel = path.relative(DIST, htmlFile);
      const html = fs.readFileSync(htmlFile, 'utf8');

      assert.ok(/<html\b[^>]*\blang="en"/i.test(html), `Missing lang="en" in ${rel}`);
      assert.ok(/<title>[^<]+<\/title>/i.test(html), `Missing or empty <title> in ${rel}`);
      assert.ok(/<meta\b[^>]*\bname="description"[^>]*\bcontent="[^"]+"/i.test(html), `Missing meta description in ${rel}`);

      const h1Matches = html.match(/<h1\b/gi) || [];
      assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1> in ${rel}, found ${h1Matches.length}`);
      assert.ok(html.includes('id="main-content"'), `Missing id="main-content" landmark in ${rel}`);

      let match;
      while ((match = attrPattern.exec(html)) !== null) {
        const refPath = match[1];
        if (refPath.startsWith('//')) continue;

        const cleanPath = refPath.replace(/^\/+/, '');
        const candidates = cleanPath === ''
          ? [path.join(DIST, 'index.html')]
          : [
              path.join(DIST, cleanPath),
              path.join(DIST, cleanPath, 'index.html'),
            ];

        const exists = candidates.some((c) => fs.existsSync(c));
        assert.ok(exists, `Broken internal reference "${refPath}" in ${rel}`);
      }
    }
  });
});

describe('Layout, Component & Stylesheet Contract', () => {
  it('wires Header, Sidebar, and Footer components to single-source navigation data', () => {
    for (const rel of [
      'src/components/Header.astro',
      'src/components/Sidebar.astro',
      'src/components/Footer.astro',
    ]) {
      const content = readText(rel);
      assert.ok(
        content.includes('data/navigation'),
        `Expected ${rel} to import navigation links from src/data/navigation.ts`
      );
    }
  });

  it('keeps accessibility and specification chrome in BaseLayout, ManualLayout, and MarkdownHabitLayout', () => {
    const base = readText('src/layouts/BaseLayout.astro');
    assert.ok(base.includes('class="skip-link"'), 'BaseLayout missing skip link');

    const manual = readText('src/layouts/ManualLayout.astro');
    assert.ok(manual.includes('id="main-content"'), 'ManualLayout missing #main-content landmark');
    assert.ok(manual.includes('class="mobile-toc"'), 'ManualLayout missing collapsible mobile TOC');

    const habit = readText('src/layouts/MarkdownHabitLayout.astro');
    assert.ok(habit.includes('class="habit-spec-box"'), 'MarkdownHabitLayout missing habit-spec-box');
    assert.ok(habit.includes('data/habits'), 'MarkdownHabitLayout must import from src/data/habits.ts');
  });

  it('defines core design tokens, skip-link styles, and print rules in src/styles/global.css', () => {
    const css = readText('src/styles/global.css');
    for (const token of ['--paper', '--ink', '--seal', '.skip-link', '@media print']) {
      assert.ok(css.includes(token), `Missing "${token}" in src/styles/global.css`);
    }
  });
});
