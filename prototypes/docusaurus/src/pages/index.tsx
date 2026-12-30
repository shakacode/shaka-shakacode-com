import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLatestVersion} from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {AgentStrip, Install, ReviewDesk, Swell, Workflow} from '../components/HomeDemo';
import LiveShakaActivity from '../components/LiveShakaActivity';
import PrExamples from '../components/PrExamples';

import styles from './index.module.css';

const impactExamples = [
  {
    audience: 'Customers',
    problem: 'Checkout charges tax twice when a customer uses a coupon.',
    check: 'Does the test check the amount charged or just the total on screen?',
  },
  {
    audience: 'Admin staff',
    problem: 'The sales report subtracts refunds twice. Customer charges are correct.',
    check: 'Does the corrected report match the payment records?',
  },
  {
    audience: 'Tests only',
    problem: 'A test still expects the old tax rate. The calculation in production is correct.',
    check: 'Does the diff change only the test, and is the new expected total right?',
  },
];

export default function Home(): ReactNode {
  // The site can build against an older Shaka checkout while the guide ships.
  const t3Guide = useLatestVersion(undefined).docs.find(doc => doc.id === 't3-code')?.path
    ?? '/docs/coding-agents#t3-code';

  return (
    <Layout
      title="Give your coding agent a task. Get a PR that makes the intent and evidence easy to review."
      description="Shaka guides coding agents through your repository’s checks, independent review, and a clear GitHub handoff. Open source, for developers and growing projects.">
      <header className={styles.hero}>
        <div className={clsx('container', styles.heroGrid)}>
          <div>
            <Swell />
            <p className={styles.eyebrow}>Open source coding agent skill</p>
            <h1 className={styles.heroTitle}>Your agent’s PR.<br /><span>Your call.</span></h1>
            <p className={styles.heroLead}>
              Shaka shows why a change was needed, who it affects, and what’s still
              unverified. Decide whether to merge or dig deeper.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primary} to="#start">Get started →</Link>
              <Link href="https://www.youtube.com/watch?v=T6Fstx2fGJI">▷ Watch the 52-second demo</Link>
            </div>
          </div>
          <ReviewDesk />
        </div>
      </header>

      <main>
        <AgentStrip />
        <section className={clsx('container', styles.section)} id="pr-answers">
          <span id="verification" className={styles.verificationAnchor} />
          <p className={styles.eyebrow}>How to read a Shaka PR</p>
          <h2>“Fix order totals” could mean three different things.</h2>
          <p className={styles.sectionLead}>
            Start with <strong>Intent</strong>. Find out who’s affected and why the change is needed. Then check
            <strong>Verification</strong> for the evidence that matters.
          </p>
          <div className={styles.grid}>
            {impactExamples.map(({audience, problem, check}) => (
              <div key={audience} className={styles.card}>
                <h3>{audience}</h3>
                <p>{problem}</p>
                <strong>{check}</strong>
              </div>
            ))}
          </div>
          <p className={styles.sectionNote}>
            Check the risk level and open findings. If the evidence falls short, ask for another
            test or a <Link to="/docs/pr-verification#walk-through-the-code-together">code walkthrough</Link>.
          </p>
        </section>
        <section className={clsx(styles.section, styles.alt)}>
          <div className="container"><Workflow /></div>
        </section>
        <section className={styles.section} aria-labelledby="t3-code">
          <div className={clsx('container', styles.split)}>
            <div>
              <p className={styles.eyebrow}>Shaka in T3 Code</p>
              <Heading as="h2" id="t3-code">Which PR needs you next?</Heading>
              <p className={styles.sectionLead}>
                When you have a dozen chats running across several machines in T3 Code,
                scan each PR for Shaka’s recommendation, the risk, and what went
                untested.
              </p>
              <p>
                If all checks passed but nobody tested checkout on mobile, ask for that test
                in the original chat before you merge.
              </p>
              <Link className="button button--primary" to={t3Guide}>Try Shaka in T3 Code →</Link>
            </div>
            <div className={styles.card}>
              <h3>Get a second opinion with Review Council</h3>
              <p>
                Add <code>with council</code> when you start a task. On eligible projects,
                reviewers from different AI providers check the same commit with your consent.
              </p>
              <Link to="/docs/t3-review-council#what-you-give-up">Check eligibility and reviewer access →</Link>
            </div>
          </div>
        </section>

        <section className={clsx(styles.section, styles.alt)} aria-labelledby="pr-examples">
          <div className="container">
            <Heading as="h2" id="pr-examples">Real pull requests</Heading>
            <p className={styles.sectionLead}>
              Verification names the checks that ran and links to evidence such as annotated
              screenshots. By default, you decide when to merge. You can also{' '}
              <Link to="/docs/working-with-shaka#choose-a-merge-policy">allow automatic merges</Link>{' '}
              for low-risk PRs within limits you set.
            </p>
            <PrExamples />
            <p>
              <Link to="/examples#navigation-lab">See a before-and-after UI change →</Link>
            </p>
          </div>
        </section>

        <section className={clsx(styles.section, styles.story)} id="evidence">
          <div className={clsx('container', styles.split)}>
            <article>
              <p className={styles.eyebrow}>Case study</p>
              <h2>An AI reviewer found two bugs. <em>A developer merged anyway.</em></h2>
              <p>
                Two useful review comments went unanswered among 83 conversation items. See how
                clearer summaries and follow-up can help a developer act on what matters.
              </p>
              <div className={styles.evidenceLinks}>
                <Link to="/case-studies/30-ai-assisted-commits">Read the case study →</Link>
                <Link to="/case-studies">All case studies →</Link>
              </div>
            </article>
            <figure>
              <div className={styles.dots} aria-hidden="true">
                {Array.from({length: 83}, (_, i) => i === 18 || i === 64 ? <b key={i}>!</b> : <i key={i}/>)}
              </div>
              <figcaption>83 conversation items · 2 unanswered findings</figcaption>
            </figure>
          </div>
        </section>

        <section className={clsx(styles.section, styles.alt)} aria-labelledby="start">
          <div className={clsx('container', styles.split)}>
            <div>
              <Heading as="h2" id="start">Try Shaka on a small task</Heading>
              <p className={styles.sectionLead}>
                You need Ruby 3.4 or later, Git, an authenticated GitHub CLI, and a coding agent that
                can load skills and run commands.
              </p>
              <div className={styles.heroActions}>
                <Link className="button button--primary button--lg" to="/docs/getting-started">
                  Get started
                </Link>
                <Link className="button button--secondary button--lg" href="https://github.com/shakacode/shaka">
                  View on GitHub
                </Link>
              </div>
              <p className={styles.sectionNote}>
                Rolling this out to a team?{' '}
                <Link href="https://www.shakacode.com/contact/">Talk with ShakaCode →</Link>
              </p>
            </div>
            <Install />
          </div>
        </section>

        <section className={clsx('container', styles.section)}>
          <p className={styles.eyebrow}>Live on GitHub</p>
          <h2>Watch Shaka build Shaka.</h2>
          <LiveShakaActivity compact />
          <div className={styles.evidenceLinks}>
            <Link to="/examples#live">Browse live Shaka PRs →</Link>
            <Link to="/docs/pr-verification#improve-the-process-over-time">Use PRs to improve future work →</Link>
          </div>
          <p className={styles.sectionNote}>
            In regular retrospectives, review completed PRs, token use, and timing to improve future work.
          </p>
        </section>
      </main>
    </Layout>
  );
}
