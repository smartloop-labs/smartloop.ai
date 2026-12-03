import { type ReactNode } from 'react';
import Head from '@docusaurus/Head';
import { Redirect } from '@docusaurus/router';

/**
 * The site no longer has a pricing page: Docent and Docent Studio are free,
 * paid cloud-model plans are sold in the app, and teams talk to us. Kept as a
 * redirect to /contact so existing inbound links (and anything already
 * indexed) keep working.
 */
export default function Pricing(): ReactNode {
  return (
    <>
      <Head>
        <title>Contact | Smartloop</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://smartloop.ai/contact/" />
        <meta httpEquiv="refresh" content="0; url=/contact/" />
      </Head>
      <Redirect to="/contact/" />
    </>
  );
}
