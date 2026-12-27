import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';

import Header from '../components/Header';
import Footer from '../components/Footer';
// Written by the release (.github/workflows/changelog.yml), newest first.
import changelog from '../data/changelog.json';
import styles from './index.module.css';
import c from './changelog.module.css';

const DESCRIPTION = 'What is new, improved and fixed in each version of Docent Studio.';
const LABELS: Record<string, string> = { new: 'New', improved: 'Improved', fixed: 'Fixed' };

/** The date as written, in no visitor's time zone, so it never slips a day. */
function longDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function Changelog(): ReactNode {
  return (
    <div id="app" className="body">
      <Head>
        <title>Changelog | Smartloop</title>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:title" content="Changelog | Smartloop" />
        <meta property="og:description" content={DESCRIPTION} />
        <link rel="canonical" href="https://smartloop.ai/changelog/" />
      </Head>
      <div className="wrapper">
        <Header />
        <main className={styles.page}>
          <section className="px-6 pt-28 md:pt-36 pb-10 max-w-5xl mx-auto w-full">
            <h1 className={styles.legalTitle}>Changelog</h1>
            <p className={styles.legalLead}>
              What changed in each version of Docent Studio. <Link to="/download" className={c.download}>Get the latest version</Link>.
            </p>
          </section>

          <section className="px-6 pb-20 max-w-5xl mx-auto w-full">
            {changelog.map((release) => (
              <article key={release.version} id={release.version} className={c.release}>
                <div>
                  <h2 className={c.version}>
                    <a href={`#${release.version}`}>{release.version}</a>
                  </h2>
                  <time className={c.date} dateTime={release.date}>{longDate(release.date)}</time>
                </div>
                <div>
                  <p className={c.summary}>{release.summary}</p>
                  <ul className={c.changes}>
                    {release.changes.map((change) => (
                      <li key={change.text} className={c.change}>
                        <span className={`${c.type} ${change.type === 'new' ? c.typeNew : ''}`}>
                          {LABELS[change.type]}
                        </span>
                        <span>{change.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
