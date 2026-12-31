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

const navigationPR = 'https://github.com/shakacode/react-on-rails-starter-tanstack/pull/235';

export default function Home(): ReactNode {
  // The site can build against an older Shaka checkout while the guide ships.
  const t3Guide = useLatestVersion(undefined).docs.find(doc => doc.id === 't3-code')?.path
    ?? '/docs/coding-agents#t3-code';

  return (
    <Layout
      title="An evidence packet for your pull request"
      description="See why a change was needed, who it affects, which tests ran and what remains unverified. Explore real Shaka pull requests, screenshots and code reviews.">
      <header className={styles.hero}>
        <div className={clsx('container', styles.heroGrid)}>
          <div>
            <Swell />
            <p className={styles.eyebrow}>Open source coding agent skill</p>
            <h1 className={styles.heroTitle}>Ready to merge?<br /><span>Open the PR.</span></h1>
            <p className={styles.heroLead}>
              Stop scrolling through AI chats. Shaka’s <strong>evidence packet</strong> shows
              what changed, why, and what still needs your decision.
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
        <section className={clsx('container', styles.section, styles.packet)} id="pr-answers">
          <div>
            <p className={styles.eyebrow} id="verification">Inside an evidence packet</p>
            <h2>27 Playwright tests passed.<br />Would you merge?</h2>
            <p>After a project rename, the new Navigation Lab could still show the old name. The fix worked on desktop and mobile.</p>
            <p><strong>Why wait?</strong> A dependency audit failed on both the PR and main. The author asked to merge the dependency fix first.</p>
          </div>
          <div>
            <div className={styles.packetSource}>
              <Link href={navigationPR}>Navigation Lab · PR #235 ↗</Link>
              <code>c1a8b75</code>
            </div>
            <ul>
              <li><Link href={navigationPR}>Tests</Link> The regression test failed before the fix and passed after.</li>
              <li><Link href={`${navigationPR}#issuecomment-5904788065`}>Screenshots</Link> Compare the project name before and after the fix.</li>
              <li><Link href={`${navigationPR}#issuecomment-5904849250`}>Manual checks</Link> 11 of 11 passed on the deployed preview.</li>
              <li><Link href={`${navigationPR}#issuecomment-5904787001`}>Code review</Link> The reviewer saw only the diff. The author explained why two findings didn’t apply.</li>
            </ul>
          </div>
        </section>
        <section className={clsx(styles.section, styles.alt)}>
          <div className="container"><Workflow /></div>
        </section>
        <section className={clsx(styles.section, styles.t3)} aria-labelledby="t3-code">
          <div className={clsx('container', styles.split)}>
            <div>
              <Heading as="h2" id="t3-code">Shaka in <span>T3 Code</span></Heading>
              <p className={styles.sectionLead}>
                A dozen chats across several machines. <strong>Which PR needs you next?</strong>{' '}
                Scan the risk and the gaps in each evidence packet. Ask for a missing test
                right in the original chat.
              </p>
              <h3>Get a second opinion with Review Council</h3>
              <p>
                Add <code>with council</code> when you start a task. On eligible projects,
                reviewers from different AI providers check the same commit with your consent.
              </p>
              <div className={styles.evidenceLinks}>
                <Link className={styles.primary} to={t3Guide}>Try Shaka in T3 Code →</Link>
                <Link to="/docs/t3-review-council#what-you-give-up">Check eligibility and reviewer access →</Link>
              </div>
            </div>
            <div className={styles.thread}>
              <p className={styles.eyebrow}>Example · Customer search</p>
              <h3>Search no longer crashes. Does it find the right customer?</h3>
              <p>The test passed because the search ran without an error. It never checked which names came back.</p>
              <div className={styles.reply}>
                <strong>Your reply in T3 Code</strong>
                Show me a test that finds O'Brien and excludes a different customer.
              </div>
            </div>
          </div>
        </section>

        <section className={clsx(styles.section, styles.alt)} aria-labelledby="pr-examples">
          <div className="container">
            <Heading as="h2" id="pr-examples">Read a Shaka pull request</Heading>
            <p className={styles.sectionLead}>
              Start with Intent. Does the change affect customers, admin staff, or only tests?
              Check that the tests and review cover the commit you’re about to merge.
              Ask for a <Link to="/docs/pr-verification#walk-through-the-code-together">code walkthrough</Link>{' '}
              if you need more context.
            </p>
            <PrExamples />
            <p className={styles.sectionNote}>
              By default, you decide when to merge. You can also{' '}
              <Link to="/docs/working-with-shaka#choose-a-merge-policy">allow automatic merges</Link>{' '}
              for low-risk PRs within limits you set.
            </p>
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
                <Link href="https://www.shakacode.com/contact/">Talk with ShakaCode →</Link>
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
