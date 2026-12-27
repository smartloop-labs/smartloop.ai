import { type ReactNode } from 'react';
import Head from '@docusaurus/Head';
import { Redirect } from '@docusaurus/router';

/** Each product has its own changelog; this one leads to Docent Studio's. */
export default function ChangelogIndex(): ReactNode {
  return (
    <>
      <Head>
        <title>Changelog | Smartloop</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://smartloop.ai/changelog/studio/" />
        <meta httpEquiv="refresh" content="0; url=/changelog/studio/" />
      </Head>
      <Redirect to="/changelog/studio/" />
    </>
  );
}
