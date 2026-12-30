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

const prAnswers = [
  {
    question: 'Is this the right change?',
    answer: 'Intent explains why the change is needed, what it covers, and why it is safe. A risk level says how carefully to review and which code to read first. Ask the agent for a code walkthrough when you want the explanation linked to the code.',
  },
  {
    question: 'What was proved, and what wasn’t?',
    answer: 'Verification links to check results or names the commands that ran. It shows what remains unverified. UI changes include annotated screenshots and video when timing matters.',
  },
  {
    question: 'What needs my decision?',
    answer: 'Open review findings and decisions are visible in the PR. By default, you merge. You can also let the agent merge low-risk PRs within limits you set.',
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
          <div className={styles.pitch}>
            <Swell />
            <p className={styles.eyebrow}>Open source coding agent skill</p>
            <h1 className={styles.heroTitle}>Your agent’s PR.<br /><span>Your call.</span></h1>
            <p className={styles.heroLead}>
              Give your coding agent a task. In one pull request, Shaka shows you why the change matters, which checks ran,
              and what still needs your attention.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primary} to="#start">Get started →</Link>
              <Link href="https://www.youtube.com/watch?v=T6Fstx2fGJI">▷ Watch the 52-second demo</Link>
            </div>
            <Link className={styles.t3} to="#t3-code">Use Shaka in T3 Code ↓</Link>
          </div>
          <ReviewDesk />
        </div>
      </header>

      <main>
        <AgentStrip />
        <section className={clsx('container', styles.section)}>
          <Workflow />
        </section>
        <section className={clsx(styles.section, styles.alt)} aria-labelledby="t3-code">
          <div className={clsx('container', styles.split)}>
            <div>
              <p className={styles.eyebrow}>Shaka in T3 Code</p>
              <Heading as="h2" id="t3-code">Merge or dig deeper?</Heading>
              <p className={styles.sectionLead}>
                With a dozen chats running across several machines in T3 Code, which PRs need a
                closer look? Shaka shows you the recommendation, the risk, and what went
                untested in each PR.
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

        <section className={styles.section} id="pr-answers">
          <div className="container">
            {/* Keep legacy Agent Workflows verification links useful after the domain redirect. */}
            <span id="verification" className={styles.verificationAnchor} />
            <h2>What’s in a Shaka PR?</h2>
            <p className={styles.sectionLead}>
              Assess the work without reconstructing an agent’s conversation.
            </p>
            <div className={styles.grid}>
              {prAnswers.map((item) => (
                <div key={item.question} className={styles.card}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={clsx(styles.section, styles.alt)} aria-labelledby="pr-examples">
          <div className="container">
            <Heading as="h2" id="pr-examples">Real pull requests</Heading>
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
