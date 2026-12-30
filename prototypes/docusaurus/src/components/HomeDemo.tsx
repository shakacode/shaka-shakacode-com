import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Codex from '@lobehub/icons-static-svg/icons/codex.svg';
import Claude from '@lobehub/icons-static-svg/icons/claude.svg';
import Cursor from '@lobehub/icons-static-svg/icons/cursor.svg';
import Antigravity from '@lobehub/icons-static-svg/icons/antigravity.svg';
import {SAMPLE_PR_URL} from './PrExamples';
import styles from '../pages/index.module.css';

const agents = [
  {name: 'Codex', Icon: Codex},
  {name: 'Claude Code', Icon: Claude},
  {name: 'Cursor', Icon: Cursor},
  {name: 'Antigravity', Icon: Antigravity},
];

export function AgentStrip(): ReactNode {
  return (
    <div className={styles.agents}>
      <span className={styles.eyebrow}>Works with</span>
      <Link className={styles.t3} to="#t3-code">T3 Code</Link>
      {agents.map(({name, Icon}) => <span key={name}><Icon aria-hidden="true" />{name}</span>)}
      <Link to="/docs/coding-agents">All agents →</Link>
    </div>
  );
}

const destinations = [
  ...['Codex', 'Claude Code'].map(agent => ({label: `T3 Code · ${agent}`, agent, inT3: true})),
  ...agents.map(({name}) => ({label: name, agent: name, inT3: false})),
];

export function Install(): ReactNode {
  const [destination, setDestination] = useState(destinations[0]);
  const {agent, label, inT3} = destination;
  const [status, setStatus] = useState('');
  const prompt = `Install Shaka from https://github.com/shakacode/shaka for ${agent}${inT3 ? ' in T3 Code' : ''}.
Use the latest stable release (1.0.0 or later). If none is published, install from source.`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus(`Copied for ${label}`);
    } catch {
      setStatus('Select the prompt above and copy it manually.');
    }
  }

  return (
    <div className={styles.install}>
      <label>Paste into{' '}
        <select value={label} onChange={event => {
          setDestination(destinations[event.target.selectedIndex]);
          setStatus('');
        }}>
          {destinations.map(({label}) => <option key={label}>{label}</option>)}
        </select>
      </label>
      <code>{prompt}</code>
      <div className={styles.heroActions}>
        <button type="button" className="button button--primary" onClick={copy}>Copy prompt</button>
        <span role="status">{status}</span>
      </div>
      After installation, open a new {inT3 ? `T3 Code thread with ${agent}` : 'chat'} and run{' '}
      <strong>{agent === 'Codex' ? '$shaka' : '/shaka'} doctor</strong>.
      {inT3 && <p className={styles.sectionNote}>
        <Link to="/docs/coding-agents#t3-code">Other T3 Code providers →</Link>
      </p>}
    </div>
  );
}

const panels = {
  Intent: [
    ['Problem', 'Reviewers had to scroll between screenshots to see what moved.'],
    ['Change', 'Pair the images and keep both originals in the PR.'],
  ],
  Verification: [
    ['Validation passed', 'Local review completed at 480bc69.'],
    ['Not verified', 'The new guidance hadn’t been tried on a fresh UI change.'],
  ],
  Review: [
    ['Three commits reviewed', 'No open findings remained at 480bc69.'],
    ['Coverage limit', 'Neither reviewer could run the tests.'],
  ],
};

export function ReviewDesk(): ReactNode {
  const [panel, setPanel] = useState<keyof typeof panels>('Verification');
  return (
    <article className={styles.desk} aria-label="Historical PR summary">
      <div className={styles.repo}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="4" cy="4" r="2"/><circle cx="4" cy="16" r="2"/><circle cx="16" cy="16" r="2"/>
          <path d="M4 6v8m12 0V8q0-4-4-4H9m3-3L9 4l3 3"/>
        </svg>
        shakacode/shaka
        <Link href={SAMPLE_PR_URL}>PR #1149 ↗</Link>
      </div>
      <h2>Show before and after in one annotated image</h2>
      <div className={styles.risk}><span>✓ Merge suggested</span><span>◉ Medium risk</span></div>
      <div className={styles.switcher} role="group" aria-label="Explore the PR">
        {Object.keys(panels).map(name => (
          <button key={name} type="button" aria-pressed={panel === name}
            onClick={() => setPanel(name as keyof typeof panels)}>{name}</button>
        ))}
      </div>
      <div className={styles.answers} aria-live="polite">
        {panels[panel].map(([title, text]) => (
          <div key={title}><strong>{title}</strong>{text}</div>
        ))}
      </div>
      <Link className={styles.details} to="#pr-examples">See real PR examples ↓</Link>
    </article>
  );
}

export function Workflow(): ReactNode {
  const [run, setRun] = useState(0);
  return (
    <div className={styles.workflow}>
      <div className={styles.eyebrow}>Example workflow · T3 Code with Codex</div>
      <h2>From a task to a pull request</h2>
      <ol key={run} className={run ? styles.playing : undefined}>
        <li>
          <strong>Start on desktop</strong>
          Use an issue number, URL, or a sentence in a T3 Code thread.
          <code>$shaka Fix search for O’Brien</code>
          In Claude Code, use <kbd>/shaka</kbd> instead.
        </li>
        <li>
          <strong>Review on your phone</strong>
          Shaka guides the agent through checks and independent review of substantial changes.
          Open the linked PR to see why the change matters, what passed, and what’s missing.
          <code>Tests passed · Only checked for a crash</code>
        </li>
        <li>
          <strong>Ask for a better test</strong>
          Reply in the same thread.
          <code>Show me a test that finds O’Brien and excludes other customers.</code>
          Check the updated PR. By default, you decide when to merge.
        </li>
      </ol>
      <button type="button" className="button button--secondary" onClick={() => setRun(run + 1)}>
        {run ? '↻ Replay workflow' : '▷ Play workflow'}
      </button>
    </div>
  );
}

// Each line follows the same swell, spreading out near the crest like branches in a commit graph.
export function Swell(): ReactNode {
  return (
    <svg className={styles.wave} viewBox="0 0 1440 620" preserveAspectRatio="none" aria-hidden="true">
      <circle cx="1270" cy="221" r="124" fill="#f6b957"/>
      {Array.from({length: 37}, (_, i) => (
        <path key={i} fill="none" stroke={i % 6 ? '#42cfac' : '#91ffdc'} strokeWidth={i % 6 ? 1 : 2}
          d={`M-10 ${540 + i * 5} C350 ${655 + i * 3} 570 ${470 + i * 5} 780 ${525 + i * 5}
          S1080 ${555 + i * 4} 1200 ${365 + i * 6} Q1330 ${134 + i * 8} 1460 ${230 + i * 6}`}/>
      ))}
      {[0, 12, 24].map(i => <circle key={i} cx="1200" cy={365 + i * 6} r="6" stroke="#92ffdd" strokeWidth="2" fill="#07352f"/>)}
    </svg>
  );
}
