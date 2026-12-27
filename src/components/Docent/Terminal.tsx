import { useEffect, useRef, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DocentInstall, { installCommands, useInstallShell } from '../DocentInstall';
import { LANTERN } from '../DocentMark';
import styles from '../../pages/home.module.css';
import t from './terminal.module.css';

// smartloop.ai/docent: the page to link from posts and launches, so docent
// traffic shows up as its own page in analytics (with any utm_* tags on the
// link) instead of blending into the homepage.

const DESCRIPTION =
  'docent is your local AI coding agent: open source, on open models. It writes code as diffs, checks it against your language servers and build, fixes its own errors, and runs the commands once you say so.';

// icon, title, detail
const points: [IconName, string, string][] = [
  ['diff', 'Writes code as diffs', 'New files whole, changes as small edits, each shown as a numbered diff while it streams.'],
  ['check', 'Checks its own work', 'Runs your language servers and build, and hands errors back to the model until the check passes.'],
  ['terminal', 'Runs the work', 'Commits, installs and tests come back as shell commands. They run once you say so.'],
  ['chip', 'Open models, your pick', 'No vendor lock-in: choose the model, and run it locally so your code stays private.'],
];

// What you type at each step, then what docent does with it.
const steps: { title: string; code: string; desc: string }[] = [
  {
    title: 'Install',
    code: installCommands.unix, // swapped for the visitor's shell below
    desc: 'One line puts docent on your PATH. macOS, Linux and Windows.',
  },
  {
    title: 'Open a project',
    code: 'cd my-app && docent',
    desc: 'The first run fetches what it needs. Type /models to pick a local model; the one for your system is marked.',
  },
  {
    title: 'Ask for a change',
    code: '> add a CLI that asks for a name and greets it',
    desc: 'docent writes the diff, builds it, fixes what breaks, and asks before it runs anything.',
  },
];

// What the recording shows, for screen readers and under the frame.
const DEMO_LABEL = 'A Docent session in a small Rust project. Asked for a --json flag with a unit test, Docent edits src/main.rs, runs the tests, sees one fail, fixes it and runs them again until they pass. The new flag then prints JSON.';
const DEMO_CAPTION = 'docent adds a flag, writes the test, sees it fail and fixes it. It codes with local models too; this session used a cloud one. Edited for pace.';

// ── Long-form content: the detail people (and search engines) look for.
// Every claim here comes from the docent README and the coding docs.

// What happens on each prompt, in order.
const loop: [string, string][] = [
  ['It reads the project.', 'The file tree, the files your prompt is about and the git state (branch, remotes, what changed), plus your OS, shell, package managers and toolchains, so it answers from your code and uses brew on a Mac and apt-get on Ubuntu.'],
  ['You see diffs as they stream.', 'Each file shows as numbered hunks, additions in green and removals in red, and is written into the folder as soon as it is done, so git shows you exactly what changed.'],
  ['It checks the build and fixes it.', 'A fast check for the kind of project runs after every change. Errors go back to the model, round after round, until the check passes.'],
  ['Commands wait for your OK.', 'Commits, installs and test runs come back as shell commands. Enter runs them, Tab approves the rest of the session, Esc skips. Their output goes back to the agent, so a failing test gets fixed next.'],
  ['Long runs go to the background.', 'Dev servers and watchers keep running under the prompt while you keep chatting. /tasks shows them, and x stops one.'],
];

// Language → the language server and the build check docent uses.
const stack: [string, string, string][] = [
  ['Rust', 'rust-analyzer', 'cargo check'],
  ['Go', 'gopls', 'go build'],
  ['TypeScript · JavaScript', 'typescript-language-server', 'tsc --noEmit'],
  ['Python', 'pyright', 'py_compile'],
  ['C · C++', 'clangd', 'your build'],
  ['Shell scripts', '—', 'bash -n'],
];

const beyond: [IconName, string, string][] = [
  ['file', 'Chat with your files', 'Drop a PDF, Office file, CSV, text file or image on the terminal and ask about it. Documents are indexed on your machine.'],
  ['globe', 'Web search', 'Sign in with /login for AI search, so answers can cite current docs and library APIs, with their sources.'],
  ['plug', 'MCP servers', 'Connect tools with /mcp add <url> and docent can call them while it works.'],
  ['key', 'Over SSH', 'Run docent on a remote machine: sign in with a code you confirm in any browser.'],
];

const faqs: { q: string; a: string }[] = [
  {
    q: 'What is docent?',
    a: 'docent is your local AI coding agent: open source and made by Smartloop. Open it in a project, ask for a change, and it writes the code as diffs, checks it with your language servers and build, fixes its own errors, and runs commands like commits and tests once you approve them. It also answers questions about your documents and the web.',
  },
  {
    q: 'Is docent free and open source?',
    a: 'Yes. docent is licensed under the Business Source License 1.1, with the source on GitHub, and it is free to use with no account. Signing in is optional: it unlocks AI web search and the cloud models, which draw on a monthly allowance.',
  },
  {
    q: 'Which models does docent use?',
    a: 'Open models. Small ones such as Qwen, Gemma and Ministral run on your own machine, and larger open models such as MiniMax M3, GLM and the bigger Qwen models are available in the cloud when you sign in. Pick and switch models with /models; the one that suits your machine is marked.',
  },
  {
    q: 'Does my code leave my machine?',
    a: 'Not with local models: docent runs the model and its agent on your computer, with GPU acceleration through Metal on macOS and Vulkan on Linux and Windows. Cloud models are marked in /models, and web search sends only the search query, never your files.',
  },
  {
    q: 'Which languages does docent support?',
    a: 'Any language it can read, with built-in checks for Rust (cargo check), Go (go build), TypeScript and JavaScript (tsc --noEmit), Python (py_compile) and shell scripts (bash -n). It also uses your language servers, such as rust-analyzer, gopls, typescript-language-server, pyright and clangd, to catch errors.',
  },
  {
    q: 'Which platforms does it run on?',
    a: 'macOS on Apple Silicon (signed and notarized), Linux on x86_64 and arm64, and Windows on x86_64 (signed). Install with one command: curl -fsSL https://smartloop.ai/install | sh on macOS and Linux, or irm https://smartloop.ai/install.ps1 | iex in PowerShell.',
  },
  {
    q: 'Will it run commands without asking?',
    a: 'No. Every shell command the agent proposes (a commit, an install, a test run) waits for you to press Enter. Press Tab to approve the rest of a session, or Esc to skip. File edits are written into the folder as they finish, shown as diffs, and the project’s own quick build check runs after them.',
  },
];

const ICONS = {
  diff: <><path d="M12 4v8M8 8h8M8 18h8" /><rect x="3" y="1.5" width="18" height="21" rx="2" /></>,
  check: <><circle cx="12" cy="12" r="9.5" /><path d="m8 12.5 2.8 2.8L16.2 9.5" /></>,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m6.5 9 3 3-3 3M12.5 15h5" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="1.5" /><path d="M10 10h4v4h-4zM9 6V2.5M15 6V2.5M9 21.5V18M15 21.5V18M6 9H2.5M6 15H2.5M21.5 9H18M21.5 15H18" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  globe: <><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c5 5.5 5 13.5 0 19M12 2.5c-5 5.5-5 13.5 0 19" /></>,
  plug: <><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5" /></>,
  key: <><circle cx="7.5" cy="15.5" r="5" /><path d="m11 12 9.5-9.5M16 7l3 3" /></>,
};
type IconName = keyof typeof ICONS;

function Icon({ name }: { name: IconName }): ReactNode {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function Label({ children }: { children: ReactNode }): ReactNode {
  return <p className={t.label}>{children}</p>;
}

// The lantern again, large, for the closing card: ink pixels, lighter
// in the dark theme, with the fire lit.
function BigLantern(): ReactNode {
  return (
    <svg className={t.lantern} viewBox={`0 0 ${LANTERN[0].length} ${LANTERN.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {LANTERN.flatMap((row, y) => [...row].map((c, x) => (
        c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className={c === 'o' ? t.fire : t.frame} />
      )))}
    </svg>
  );
}

export default function DocentTerminal(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const shell = useInstallShell();
  const video = useRef<HTMLVideoElement>(null);

  // The recording is silent and loops by itself, unless the visitor asked
  // for less motion; then it waits on its poster for a press of play.
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.current?.play().catch(() => { /* autoplay blocked: the controls are there */ });
    }
  }, []);

  // Latest Docent CLI version, baked in at build time (docusaurus.config.ts).
  const docentVersion = siteConfig.customFields?.docentVersion as string | null | undefined;

  // Keep campaign tags for the session, as the homepage does.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((key) => {
      const value = params.get(key);
      if (value) sessionStorage.setItem(key, value);
    });
  }, []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'docent',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'macOS, Linux, Windows',
    description: DESCRIPTION,
    url: 'https://smartloop.ai/docent',
    license: 'https://mariadb.com/bsl11/',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: 'Smartloop Inc.', url: 'https://smartloop.ai' },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  return (
    <>
      <Head>
        <title>docent | Your local AI coding agent, open source</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content="docent | Your local AI coding agent, open source" />
        <meta property="og:description" content={DESCRIPTION} />
        <link rel="canonical" href="https://smartloop.ai/docent" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Head>
      <section className={t.hero}>
        <div className={t.shell}>
          <p className={t.eyebrow}>
            {docentVersion ? <>docent <Link to="/changelog/docent">v{docentVersion}</Link> · open source · BSL 1.1</> : <>open source · BSL 1.1</>}
          </p>
          <h1 className={t.title}>
            Your local AI coding agent. <span className={t.fade}>On open models.</span>
          </h1>
          <p className={t.lede}>
            Ask for a change and get a build that passes. docent writes the diff, checks it, fixes its own errors, and runs the commands once you say so.
          </p>
          <DocentInstall location="docent_page" variant="prompt" />
          <div className={t.actions}>
            <a href="#start" className={t.button}>Start coding <span aria-hidden="true">→</span></a>
            <Link to="/studio" className={t.buttonAlt}>Not coding? Docent Studio</Link>
          </div>
          <p className={t.note}>
            Free, no account needed.
          </p>
        </div>
      </section>

      {/* ── A real session, run into the panel that explains it ── */}
      <section className={t.shell}>
        <figure className={t.stage}>
          <video
            ref={video}
            src={require('../../../docs/docent-session.mp4').default}
            poster="/img/docent-session-poster.jpg"
            className={t.video}
            aria-label={DEMO_LABEL}
            controls
            loop
            muted
            preload="metadata"
            playsInline
          />
          <figcaption className={t.caption}>{DEMO_CAPTION}</figcaption>
        </figure>

        <div className={t.panel}>
          <Label>What it does</Label>
          <h2 className={t.h2}>Ask for a change. Get a build that passes.</h2>
          <ul className={t.points}>
            {points.map(([icon, title, desc]) => (
              <li key={title}>
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ul>

          <Label>How it works</Label>
          <ol className={t.rows}>
            {loop.map(([title, desc], i) => (
              <li key={title}>
                <span className={t.num}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Get started ───────────────────────────────── */}
      <section id="start" className={`${t.shell} ${t.gap} ${t.anchor}`}>
        <Label>Get started</Label>
        <h2 className={t.h2}>Three things to type.</h2>
        <ol className={t.steps}>
          {steps.map(({ title, code, desc }, i) => (
            <li key={title}>
              <span className={t.num}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <code>{i === 0 ? installCommands[shell] : code}</code>
            </li>
          ))}
        </ol>
        <p className={t.note}>
          Next: the <Link to="/docs/coding" className={styles.textLink}>coding guide</Link> and the <Link to="/docs/command-line-tool" className={styles.textLink}>command reference</Link>.
        </p>
      </section>

      {/* ── Models ─────────────────── */}
      <section className={`${t.shell} ${t.gap}`}>
        <div className={t.models}>
          <div className={t.modelsHead}>
            <Label>Open models</Label>
            <h2 className={t.h2}>Runs on a local model. Bigger ones when you need them.</h2>
          </div>
          <ul className={t.modelsGrid}>
            <li>
              <Icon name="chip" />
              <h3>Local, on your GPU</h3>
              <p>Small open models such as Qwen, Gemma and Ministral run on your computer, through Metal on macOS and Vulkan on Linux and Windows. Your code stays on the machine.</p>
            </li>
            <li>
              <Icon name="globe" />
              <h3>Bigger, when you need it</h3>
              <p>Sign in to add larger open models such as Qwen4 Max, MiniMax M3 and GLM. Switch any time with <code>/models</code>.</p>
            </li>
            <li>
              <Icon name="terminal" />
              <h3>macOS, Linux, Windows</h3>
              <p>Signed builds for Apple Silicon Macs, Linux on x86_64 and arm64, and Windows on x86_64. One command installs it.</p>
            </li>
            <li>
              <Icon name="key" />
              <h3>Over SSH</h3>
              <p>{beyond[3][2]}</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ── Languages ─────────────────────────────────── */}
      <section className={`${t.shell} ${t.gap}`}>
        <div className={t.split}>
          <div>
            <Label>Works with your stack</Label>
            <h2 className={t.h2}>Checked by the tools you already use.</h2>
            <p className={t.sub}>
              docent reads code in any language. For these it also knows the language server and the build check, so errors are caught and fixed before you see them.
            </p>
          </div>
          <table className={t.table}>
            <thead>
              <tr><th scope="col">Language</th><th scope="col">Language server</th><th scope="col">Build check</th></tr>
            </thead>
            <tbody>
              {stack.map(([lang, lsp, check]) => (
                <tr key={lang}><th scope="row">{lang}</th><td>{lsp}</td><td>{check}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Beyond code ───────────────────────────────── */}
      <section className={`${t.shell} ${t.gap}`}>
        <div className={t.split}>
          <div>
            <Label>More than code</Label>
            <h2 className={t.h2}>An agent, not an autocomplete.</h2>
            <p className={t.sub}>
              See <Link to="/docs/documents" className={styles.textLink}>documents</Link> and <Link to="/docs/mcp-servers" className={styles.textLink}>MCP servers</Link> in the docs.
            </p>
          </div>
          <ul className={t.iconRows}>
            {beyond.slice(0, 3).map(([icon, title, desc]) => (
              <li key={title}>
                <Icon name={icon} />
                <div><h3>{title}</h3><p>{desc}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────── */}
      <section className={`${t.shell} ${t.gap}`}>
        <div className={t.split}>
          <div>
            <Label>FAQ</Label>
            <h2 className={t.h2}>Questions, answered.</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map(({ q, a }) => (
              <details key={q} className={styles.faqItem}>
                <summary className={styles.faqQ}>{q}</summary>
                <p className={styles.faqA}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Close ─────────────────────────────────────── */}
      <section className={`${t.shell} ${t.gap} ${t.last}`}>
        <div className={t.close}>
          <BigLantern />
          <div className={t.closeText}>
            <h2 className={t.h2}>Open a project and ask.</h2>
            <DocentInstall location="docent_page_close" />
            <p className={t.closeNote}>
              Working with documents instead? <Link to="/studio" className={styles.textLink}>Get Docent Studio</Link>, the desktop app.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
