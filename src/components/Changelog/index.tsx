import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';

import Header from '../Header';
import Footer from '../Footer';
// Newest first. A release adds its own entry (.github/workflows/changelog.yml).
import docent from '../../data/changelog/docent.json';
import studio from '../../data/changelog/studio.json';
import styles from '../../pages/index.module.css';
import c from './styles.module.css';

export type Product = 'docent' | 'studio';

const PRODUCTS = {
  docent: { name: 'Docent', releases: docent, download: '/download#coding' },
  studio: { name: 'Docent Studio', releases: studio, download: '/download#studio' },
};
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

export default function Changelog({ product }: { product: Product }): ReactNode {
  const { name, releases, download } = PRODUCTS[product];
  const title = `${name} changelog | Smartloop`;
  const description = `What is new, improved and fixed in each version of ${name}.`;

  return (
    <div id="app" className="body">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <link rel="canonical" href={`https://smartloop.ai/changelog/${product}/`} />
      </Head>
      <div className="wrapper">
        <Header />
        <main className={styles.page}>
          <section className="px-6 pt-28 md:pt-36 pb-10 max-w-5xl mx-auto w-full">
            <h1 className={styles.legalTitle}>Changelog</h1>
            <p className={styles.legalLead}>
              What changed in each version of {name}. <Link to={download} className={c.download}>Get the latest version</Link>.
            </p>
            <nav className={c.products} aria-label="Product">
              {(Object.keys(PRODUCTS) as Product[]).map((id) => (
                <Link
                  key={id}
                  to={`/changelog/${id}`}
                  className={`${c.product} ${id === product ? c.productCurrent : ''}`}
                  aria-current={id === product ? 'page' : undefined}
                >
                  {PRODUCTS[id].name}
                </Link>
              ))}
            </nav>
          </section>

          <section className="px-6 pb-20 max-w-5xl mx-auto w-full">
            {releases.map((release) => (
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
