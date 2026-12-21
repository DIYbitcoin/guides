#!/usr/bin/env node
/* Compares signers/boards.json with what each project publishes today and
   prints what differs. It reads only, and never edits the file.

     node signers/check.mjs          what differs, nothing when up to date
     node signers/check.mjs --seen   what each watch finds now, as JSON
     node signers/check.mjs --local  check the file itself, no network
     node signers/check.mjs --plain  what differs, with no repo names or
                                     numbers, for the monthly issue

   A watch reads one of five things:
     dir      file names in a repo folder
     file     matches of a pattern in one repo file
     url      matches of a pattern in one web file
     release  the newest release whose tag fits a pattern, and its files
     pr       the state of one pull request
   The names it finds are compared with the watch's "seen" list.
   Exit code: 0 nothing differs, 1 something differs, 2 a read failed. */
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const file = fileURLToPath(new URL('./boards.json', import.meta.url));
const mode = process.argv[2] || '';
let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); }
catch (e) { console.log('boards.json does not parse: ' + e.message); process.exit(2); }

/* The file itself: every board a signer lists exists, every board is used,
   and a port names a signer that exists. */
const problems = [];
const used = new Set();
const ids = new Set(data.signers.map(s => s.id));
if (ids.size !== data.signers.length) problems.push('two signers share an id');
data.signers.forEach(s => {
  if (s.portOf && !ids.has(s.portOf)) problems.push(`${s.id}: portOf names no signer`);
  s.boards.forEach(r => { used.add(r.b); if (!data.boards[r.b]) problems.push(`${s.id}: board "${r.b}" is not in boards`); });
});
Object.entries(data.boards).forEach(([id, b]) => {
  if (!used.has(id)) problems.push(`board "${id}" is used by no signer`);
  if (!data.chips.includes((data.groupOf || {})[b.chip] || b.chip)) problems.push(`board "${id}" has no known chip`);
});
if (problems.length) { problems.forEach(p => console.log(p)); process.exit(2); }
if (mode === '--local') process.exit(0);

let token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';
if (!token) try { token = execFileSync('gh', ['auth', 'token'], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim(); } catch (e) {}

async function get(url, raw) {
  const gh = url.startsWith('https://api.github.com/');
  const headers = {'User-Agent': 'boards-check'};
  if (gh) { headers.Accept = raw ? 'application/vnd.github.raw' : 'application/vnd.github+json'; if (token) headers.Authorization = 'Bearer ' + token; }
  const r = await fetch(url, {headers});
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return raw ? r.text() : r.json();
}
const api = p => 'https://api.github.com/repos/' + p;
/* Every match of a pattern, as its captured parts joined. */
function matches(text, re) {
  const out = new Set();
  for (const m of text.matchAll(new RegExp(re, 'gm'))) out.add(m.slice(1).filter(x => x !== undefined).join(': ') || '(base)');
  return out;
}
const HALF_YEAR = 183 * 24 * 3600 * 1000;
const plain = mode === '--plain';
const KIND = {dir: 'build files', file: 'board list', url: 'board list', release: 'releases', pr: 'work in progress'};

async function find(w) {
  if (w.k === 'dir') {
    const list = await get(api(`${w.repo}/contents/${w.path}`) + (w.ref ? `?ref=${encodeURIComponent(w.ref)}` : ''));
    return [...matches(list.map(f => f.name).join('\n'), w.re)];
  }
  if (w.k === 'file') return [...matches(await get(api(`${w.repo}/contents/${w.path}`) + (w.ref ? `?ref=${encodeURIComponent(w.ref)}` : ''), true), w.re)];
  if (w.k === 'url') return [...matches(await get(w.url, true), w.re)];
  if (w.k === 'release') {
    const list = await get(api(`${w.repo}/releases?per_page=30`));
    const rel = list.find(r => !r.draft && new RegExp(w.tag).test(r.tag_name));
    if (!rel) return ['no release'];
    const out = [rel.prerelease ? 'pre-release' : 'release'];
    if (w.re) matches(rel.assets.map(a => a.name).join('\n'), w.re).forEach(x => out.push(x));
    return out;
  }
  if (w.k === 'pr') {
    const pr = await get(api(`${w.repo}/pulls/${w.n}`));
    const state = pr.merged_at ? 'merged' : pr.state;
    const quiet = state === 'open' && Date.now() - Date.parse(pr.updated_at) > HALF_YEAR;
    return [quiet ? 'open, quiet six months' : state];
  }
  throw new Error('unknown watch ' + w.k);
}

let differs = false, failed = false;
const found = {};
for (const s of data.signers) {
  for (const [i, w] of (s.watches || []).entries()) {
    const who = `${s.name}${s.portOf ? ' port' : ''}`;
    const what = plain ? `${who}, ${KIND[w.k]}` : `${who}, ${w.k} ${w.repo || w.url}${w.n ? ' ' + w.n : ''}`;
    let now;
    try { now = (await find(w)).sort(); }
    catch (e) { failed = true; if (plain) console.error(e.message); console.log(`could not read: ${what}` + (plain ? '' : ` (${e.message})`)); continue; }
    (found[s.id] ||= [])[i] = now;
    if (mode === '--seen') continue;
    const seen = new Set(w.seen), cur = new Set(now);
    const added = now.filter(x => !seen.has(x)), gone = w.seen.filter(x => !cur.has(x));
    if (added.length || gone.length) {
      differs = true;
      console.log(what);
      added.forEach(x => console.log('  new: ' + x));
      gone.forEach(x => console.log('  gone: ' + x));
    }
  }
}
if (mode === '--seen') console.log(JSON.stringify(found, null, 1));
process.exit(failed ? 2 : differs ? 1 : 0);
