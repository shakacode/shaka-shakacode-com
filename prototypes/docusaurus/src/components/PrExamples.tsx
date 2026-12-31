import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './PrExamples.module.css';

const number = 1788;
const url = `https://github.com/shakacode/shaka/pull/${number}`;
export const samplePR = {
  number,
  revision: '3009c31',
  description: `${url}#issue-7371066494`,
  review: `${url}#issuecomment-8202019769`,
  checkpoint: `${url}#issuecomment-8202280349`,
};

const examples = [
  {
    id: 'description',
    label: 'Description',
    title: 'What could a reviewer miss?',
    source: samplePR.description,
    height: 1238,
    alt: `Shaka PR #${number} explains why a rebase hid earlier findings, recommends merging at medium risk and names the gap in verification at ${samplePR.revision}.`,
    annotations: [
      {top: '5%', title: 'Start with the decision', text: 'Shaka suggests merging at medium risk. The links beside it take you straight to the review and checkpoint.'},
      {top: '22%', title: 'Find out who’s affected', text: 'Maintainers could see a clean review after a rebase and miss an open finding. The PR now flags earlier findings and missing Council reports.'},
      {top: '96%', title: 'Check the limits of the tests', text: 'Local validation passed. The tests used simulated Council reports, so the live workflow still needs a check.'},
    ],
  },
  {
    id: 'review',
    label: 'Code review',
    title: 'What did the reviewers find?',
    source: samplePR.review,
    height: 979,
    alt: `Claude and Codex reviewed seven commits through ${samplePR.revision}. The review lists coverage limits, findings by commit and no open findings.`,
    annotations: [
      {top: '13%', title: 'Match the commit', text: `No findings remain open at ${samplePR.revision}. Compare that revision with the one you’re about to merge.`},
      {top: '26%', title: 'Check reviewer access', text: 'Both reviewers could read source files. Neither could run tests. The report doesn’t establish which files they inspected.'},
      {top: '55%', title: 'Trace the fixes', text: 'Across seven rounds, the team fixed 13 defects or risks and dismissed three. Open the reports on GitHub to see why.'},
    ],
  },
  {
    id: 'checkpoint',
    label: 'Checkpoint',
    title: 'Why recommend merging?',
    source: samplePR.checkpoint,
    height: 668,
    alt: `Checkpoint for ${samplePR.revision} recommends merging, identifies a live Council check still to run and explains the medium risk.`,
    annotations: [
      {top: '22%', title: 'Look for proof of the fix', text: 'Replaying archived comments recovered both review rounds. Even when the report hit its size limit, open findings stayed visible.'},
      {top: '53%', title: 'Know what to check next', text: 'On the next live Council PR, refresh the description. Does it still show the Council type, reviewed commit and missing reports?'},
      {top: '70%', title: 'Understand the risk', text: 'A misleading summary could sway a maintainer’s decision. The rules for merging stay the same.'},
    ],
  },
];

function PrExample({example}: {example: (typeof examples)[number]}): ReactNode {
  const imageUrl = useBaseUrl(`/img/pr-examples/${samplePR.number}-${example.id}.webp`);

  return (
    <figure className={styles.example}>
      <div className={styles.capture}>
        <a href={imageUrl}>
          <img src={imageUrl} alt={example.alt} width={814} height={example.height}
            loading="lazy" decoding="async" />
        </a>
        {example.annotations.map((annotation, index) => (
          <span key={annotation.title} className={styles.marker}
            style={{top: annotation.top}} aria-hidden="true">{index + 1}</span>
        ))}
      </div>
      <figcaption className={styles.notes}>
        <p className={styles.source}>shakacode/shaka · PR #{samplePR.number}</p>
        <h3>{example.title}</h3>
        <ol className={styles.annotations}>
          {example.annotations.map((annotation, index) => (
            <li key={annotation.title}>
              <span className={styles.number} aria-hidden="true">{index + 1}</span>
              <div><strong>{annotation.title}</strong><p>{annotation.text}</p></div>
            </li>
          ))}
        </ol>
        <div className={styles.links}>
          <Link href={example.source}>Read this section in PR #{samplePR.number} →</Link>
        </div>
      </figcaption>
    </figure>
  );
}

export default function PrExamples(): ReactNode {
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.examples}>
      <div className={styles.views} role="group" aria-label="Choose an annotated example">
        {examples.map(({label}, index) => (
          <button key={label} type="button" aria-pressed={selected === index}
            onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      {/* The key gives a new capture its own height at once, not after it loads. */}
      <PrExample key={selected} example={examples[selected]} />
      <p className={styles.archiveNote}>
        Captured from PR #{samplePR.number} at {samplePR.revision} on December 29, 2026 (Hawaii time).
        The recommendation applies only to that revision.
      </p>
    </div>
  );
}
