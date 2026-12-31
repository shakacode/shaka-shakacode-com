import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Codex from '@lobehub/icons-static-svg/icons/codex.svg';
import Claude from '@lobehub/icons-static-svg/icons/claude.svg';
import Cursor from '@lobehub/icons-static-svg/icons/cursor.svg';
import Antigravity from '@lobehub/icons-static-svg/icons/antigravity.svg';
import {samplePR} from './PrExamples';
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
      <Link className={styles.t3Link} to="#t3-code">T3 Code ↓</Link>
      {agents.map(({name, Icon}) => <span key={name}><Icon aria-hidden="true" />{name}</span>)}
      <Link to="/docs/coding-agents">All agents →</Link>
    </div>
  );
}

export function Install(): ReactNode {
  const [agent, setAgent] = useState('Codex');
  const [status, setStatus] = useState('');
  const prompt = `Install Shaka from https://github.com/shakacode/shaka for ${agent}.
Use the latest stable release (1.0.0 or later). If none is published, install from source.`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus(`Copied for ${agent}`);
    } catch {
      setStatus('Select the prompt above and copy it manually.');
    }
  }

  return (
    <div className={styles.install}>
      <label>Paste into{' '}
        <select value={agent} onChange={event => {setAgent(event.target.value); setStatus('');}}>
          {agents.map(({name}) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <code>{prompt}</code>
      <div className={styles.heroActions}>
        <button type="button" className="button button--primary" onClick={copy}>Copy prompt</button>
        <span role="status">{status}</span>
      </div>
      After installation, start a new chat and run <strong>{agent === 'Codex' ? '$shaka' : '/shaka'} doctor</strong>.
    </div>
  );
}

const panels = {
  Intent: [
    ['Why', 'A clean review after a rebase could hide earlier findings.'],
    ['Who’s affected', 'Maintainers can now see unresolved issues and missing Council reports.'],
  ],
  Verification: [
    ['Review history', 'Replaying archived comments brought both review rounds back.'],
    ['Council summary', 'A trial with simulated GitHub comments passed 50 assertions.'],
  ],
  Review: [
    ['Claude and Codex · 7 rounds', 'Of 16 defects and risks, the team fixed 13 and dismissed 3.'],
    ['Coverage limit', 'Both reviewers could read the code. Neither could run tests.'],
  ],
};

// A sizer reserves the height of a panel that isn't showing.
function Answers({rows, sizer}: {rows: string[][]; sizer?: boolean}): ReactNode {
  return (
    <div aria-hidden={sizer}>
      {rows.map(([title, text]) => <div key={title}><strong>{title}</strong>{text}</div>)}
    </div>
  );
}

export function ReviewDesk(): ReactNode {
  const [panel, setPanel] = useState<keyof typeof panels>('Intent');
  return (
    <article className={styles.desk} aria-label="Historical PR summary">
      <div className={styles.repo}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="4" cy="4" r="2"/><circle cx="4" cy="16" r="2"/><circle cx="16" cy="16" r="2"/>
          <path d="M4 6v8m12 0V8q0-4-4-4H9m3-3L9 4l3 3"/>
        </svg>
        shakacode/shaka · {samplePR.revision}
        <Link href={samplePR.description}>PR #{samplePR.number} ↗</Link>
      </div>
      <h2>Preserve review history</h2>
      <div className={styles.scope}>10 files changed · +386 / −59 lines</div>
      <div className={styles.switcher} role="group" aria-label="Explore the PR">
        {Object.keys(panels).map(name => (
          <button key={name} type="button" aria-pressed={panel === name}
            onClick={() => setPanel(name as keyof typeof panels)}>{name}</button>
        ))}
      </div>
      <div className={styles.answers} aria-live="polite">
        <Answers rows={panels[panel]} />
        {Object.entries(panels).map(([name, rows]) => name !== panel && <Answers key={name} rows={rows} sizer />)}
      </div>
      <div className={styles.proof}>
        <span>50 assertions passed</span>
        <Link href={samplePR.review}>0 open findings ↗</Link>
      </div>
      <div className={styles.gap}>
        <strong>Not verified</strong> — The tests used simulated Council reports. No live Council ran.
      </div>
      <div className={styles.risk}><span>Medium risk · PR summaries</span><strong>Merge suggested</strong></div>
      <Link className={styles.details} to="#pr-examples">See annotated PR #{samplePR.number} ↓</Link>
    </article>
  );
}

export function Workflow(): ReactNode {
  const [run, setRun] = useState(0);
  return (
    <div className={styles.workflow}>
      <div className={styles.eyebrow}>Example workflow</div>
      <h2>From a task to a pull request</h2>
      <ol key={run} className={run ? styles.playing : undefined}>
        <li>
          <strong>Give a task</strong>
          <code>/shaka 482</code>
          Use an issue number, URL, or a sentence like
          <code>/shaka Add CSV export to the orders page.</code>
        </li>
        <li>
          <strong>Build, verify, review</strong>
          The agent keeps going through checks and independent review of substantial changes without repeated reminders.
          <code>✓ Tests passed · ✓ Review complete</code>
        </li>
        <li>
          <strong>Decide whether to merge</strong>
          Check the evidence and any open questions. Merge, or send it back.
          <code>Pull request opened</code>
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
    <div className={styles.wave} aria-hidden="true">
      <span className={styles.sun} />
      <svg viewBox="0 0 1440 620" preserveAspectRatio="none">
        {Array.from({length: 37}, (_, i) => (
          <path key={i} fill="none" stroke={i % 6 ? '#42cfac' : '#91ffdc'} strokeWidth={i % 6 ? 1 : 2}
            d={`M-10 ${540 + i * 5} C350 ${655 + i * 3} 570 ${470 + i * 5} 780 ${525 + i * 5}
            S1080 ${555 + i * 4} 1200 ${365 + i * 6} Q1330 ${134 + i * 8} 1460 ${230 + i * 6}`}/>
        ))}
        {[0, 12, 24].map(i => <circle key={i} cx="1200" cy={365 + i * 6} r="6" stroke="#92ffdd" strokeWidth="2" fill="#07352f"/>)}
      </svg>
    </div>
  );
}
