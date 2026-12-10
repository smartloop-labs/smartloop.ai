#!/usr/bin/env node
// Regenerates the model tables in docs/supported-models.md from the local
// Docent agent's /v1/models endpoint — the source of truth for which models
// Smartloop supports. Run `npm run update-models` after a Docent release.
//
// Usage:
//   node scripts/update-supported-models.mjs          # rewrite the tables
//   node scripts/update-supported-models.mjs --check  # exit 1 if out of date
//
// The agent endpoint is read from `docent agent status`; override it with
// DOCENT_AGENT_URL=http://host:port when the agent runs elsewhere.

import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const PAGE = 'docs/supported-models.md';
const CHECK = process.argv.includes('--check');
const CAPABILITIES = ['text', 'reasoning', 'vision', 'tools'];

// Provider by the org prefix of the Hugging Face model_id.
const PROVIDERS = {
  Qwen: 'Alibaba',
  google: 'Google DeepMind',
  mistralai: 'Mistral AI',
  thinkingmachines: 'Thinking Machines',
};
// Cloud-only models have no model_id; map them by name prefix.
const CLOUD_PROVIDERS = { glm: 'Z.ai', minimax: 'MiniMax', qwen: 'Alibaba' };
const CLOUD_NAMES = { 'glm-5.3': 'GLM 5.3', 'minimax-m3': 'MiniMax M3', 'qwen4-max': 'Qwen4 Max' };

function agentEndpoint() {
  if (process.env.DOCENT_AGENT_URL) return process.env.DOCENT_AGENT_URL.replace(/\/+$/, '');
  try {
    const out = execSync('docent agent status', { encoding: 'utf8' });
    const m = out.match(/Endpoint:\s*(\S+)/);
    if (m) return m[1].replace(/\/+$/, '');
  } catch {
    // fall through to the default port
  }
  return 'http://localhost:38540';
}

const num = (v) => String(parseFloat(v));

function params(m) {
  if (m.param_size_b == null) return '—';
  // Gemma "effective" variants (gemma4-e2b, gemma4-e4b).
  if (/-e\d+b$/.test(m.name)) return `${num(m.param_size_b)}B effective`;
  const active = m.active_param_size_b != null ? ` (${num(m.active_param_size_b)}B active)` : '';
  return `${num(m.param_size_b)}B${active}`;
}

function context(m) {
  const n = m.context_length;
  if (n == null) return '—';
  if (n >= 1_000_000) return `${Math.round(n / 1_000_000)}M`;
  return `${Math.round(n / 1024)}K`;
}

function basedOn(m) {
  if (m.model_id) {
    const [org, ...rest] = m.model_id.split('/');
    return `${rest.join('/')} (${PROVIDERS[org] ?? org})`;
  }
  const prefix = m.name.split(/[-.]/)[0];
  const provider = CLOUD_PROVIDERS[prefix] ?? 'Smartloop';
  return `${CLOUD_NAMES[m.name] ?? m.name} (${provider})`;
}

const capCells = (m) => CAPABILITIES.map((c) => (m.capabilities.includes(c) ? '✓' : '—'));
const nameCell = (m) => `\`${m.name}\`${m.recommended ? ' ⭐' : ''}`;

function localTable(models) {
  const rows = models
    .filter((m) => m.access_level !== 'internal' && m.local && !m.cloud)
    .sort((a, b) => (b.param_size_b ?? 0) - (a.param_size_b ?? 0))
    .map((m) => `| ${nameCell(m)} | ${basedOn(m)} | ${params(m)} | ${context(m)} | ${capCells(m).join(' | ')} |`);
  const table = [
    '| Model | Based on | Parameters | Context | Text | Reasoning | Vision | Tools |',
    '|---|---|---|---|---|---|---|---|',
    ...rows,
  ].join('\n');
  return models.some((m) => m.recommended && m.local && !m.cloud)
    ? `${table}\n\n⭐ Recommended.`
    : table;
}

function cloudTable(models) {
  const rows = models
    .filter((m) => m.access_level !== 'internal' && (m.cloud || m.type === 'remote'))
    .map((m) => {
      const plan = m.access_level === 'pro' ? 'Pro' : 'Free';
      return `| ${nameCell(m)} | ${basedOn(m)} | ${params(m)} | ${context(m)} | ${capCells(m).join(' | ')} | ${plan} |`;
    });
  return [
    '| Model | Based on | Parameters | Context | Text | Reasoning | Vision | Tools | Plan |',
    '|---|---|---|---|---|---|---|---|---|',
    ...rows,
  ].join('\n');
}

const blockRe = (key) =>
  new RegExp(`(<!-- models:${key}:start -->)[\\s\\S]*?(<!-- models:${key}:end -->)`);

function extract(src, key) {
  const m = src.match(blockRe(key));
  if (!m) throw new Error(`Marker <!-- models:${key}:start --> not found in ${PAGE}`);
  return m[0].split('\n').slice(1, -1).join('\n').trim();
}

function replace(src, key, content) {
  return src.replace(blockRe(key), `$1\n${content}\n$2`);
}

async function main() {
  const endpoint = agentEndpoint();
  const res = await fetch(`${endpoint}/v1/models`);
  if (!res.ok) throw new Error(`GET ${endpoint}/v1/models returned ${res.status}`);
  const models = await res.json();

  const blocks = { local: localTable(models), cloud: cloudTable(models) };
  let src = readFileSync(PAGE, 'utf8');

  const unchanged = Object.entries(blocks).every(([key, content]) => extract(src, key) === content);
  if (unchanged) {
    console.log(`${PAGE} is up to date (${models.length} models from ${endpoint}).`);
    return;
  }
  if (CHECK) {
    console.error(`${PAGE} is out of date. Run: npm run update-models`);
    process.exit(1);
  }

  for (const [key, content] of Object.entries(blocks)) src = replace(src, key, content);
  const today = new Date().toISOString().slice(0, 10);
  src = replace(src, 'updated', `*Last updated: ${today} — generated from the Docent agent's model list.*`);
  writeFileSync(PAGE, src);
  console.log(`Updated ${PAGE} from ${endpoint} (${models.length} models).`);
}

main().catch((err) => {
  console.error(err.message);
  console.error('Is the agent running? Open Studio or Docent, then retry.');
  process.exit(1);
});
