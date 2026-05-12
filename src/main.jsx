import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Brain, Code2, GitBranch, Sparkles, Target } from 'lucide-react';
import './styles.css';

const graphNodes = [
  {
    id: 'sliding-window',
    label: 'Sliding Window',
    strength: 42,
    type: 'Pattern',
    links: ['contiguous ranges', 'expand right', 'shrink left', 'substring'],
    weakness: 'Variable window shrink condition',
  },
  {
    id: 'two-pointers',
    label: 'Two Pointers',
    strength: 66,
    type: 'Pattern',
    links: ['sorted array', 'pair sum', 'palindrome', 'left/right'],
    weakness: 'Pointer movement rules',
  },
  {
    id: 'bfs',
    label: 'BFS',
    strength: 35,
    type: 'Pattern',
    links: ['shortest path', 'levels', 'queue', 'unweighted graph'],
    weakness: 'Visited timing',
  },
  {
    id: 'dp',
    label: 'Dynamic Programming',
    strength: 24,
    type: 'Pattern',
    links: ['state', 'transition', 'overlap', 'memo'],
    weakness: 'Defining state clearly',
  },
];

const drills = [
  {
    id: 1,
    patternId: 'sliding-window',
    mode: 'Fill blank',
    prompt: 'Complete the shrinking condition for longest substring with at most k distinct characters.',
    code: `while right < len(s):\n    count[s[right]] += 1\n\n    while ______:\n        count[s[left]] -= 1\n        if count[s[left]] == 0:\n            del count[s[left]]\n        left += 1`,
    answer: 'len(count) > k',
    explanation: 'The window becomes invalid when it has more than k distinct characters, so shrink from the left.',
  },
  {
    id: 2,
    patternId: 'two-pointers',
    mode: 'Bug detect',
    prompt: 'Sorted array pair sum is too small. Which pointer should move?',
    code: `if nums[left] + nums[right] < target:\n    ______`,
    answer: 'left += 1',
    explanation: 'In a sorted array, moving left forward increases the sum.',
  },
  {
    id: 3,
    patternId: 'bfs',
    mode: 'Pattern recognition',
    prompt: 'A problem asks for the minimum number of moves in an unweighted maze. Which pattern is the trigger?',
    code: '',
    answer: 'BFS',
    explanation: 'Minimum moves in an unweighted graph maps to shortest path by levels, which is BFS.',
  },
];

function App() {
  const [activeNodeId, setActiveNodeId] = useState('sliding-window');
  const [activeDrillIndex, setActiveDrillIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const activeNode = graphNodes.find((node) => node.id === activeNodeId);
  const activeDrill = drills[activeDrillIndex];
  const weakestNodes = useMemo(() => [...graphNodes].sort((a, b) => a.strength - b.strength).slice(0, 3), []);

  function nextDrill() {
    setShowAnswer(false);
    setActiveDrillIndex((index) => (index + 1) % drills.length);
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow"><Brain size={16} /> PatternGraph DSA Trainer</p>
          <h1>Micro-drills that train your DSA pattern memory over time.</h1>
          <p className="hero-copy">
            A graph-based learning flow where every attempt strengthens or weakens specific nodes like patterns,
            triggers, skeletons, and mistakes.
          </p>
        </div>
        <div className="hero-stats">
          <span>Today</span>
          <strong>5 drills</strong>
          <small>weak-node focused</small>
        </div>
      </section>

      <section className="grid-layout">
        <aside className="panel">
          <h2><GitBranch size={18} /> Pattern graph</h2>
          <div className="node-list">
            {graphNodes.map((node) => (
              <button
                key={node.id}
                className={`node-card ${node.id === activeNodeId ? 'active' : ''}`}
                onClick={() => setActiveNodeId(node.id)}
              >
                <span>{node.label}</span>
                <meter min="0" max="100" value={node.strength} />
                <small>{node.strength}% memory strength</small>
              </button>
            ))}
          </div>
        </aside>

        <section className="panel focus-panel">
          <h2><Target size={18} /> Active memory node</h2>
          <div className="active-node">
            <span className="pill">{activeNode.type}</span>
            <h3>{activeNode.label}</h3>
            <p><strong>Weakness:</strong> {activeNode.weakness}</p>
            <div className="tag-row">
              {activeNode.links.map((link) => <span key={link}>{link}</span>)}
            </div>
          </div>

          <div className="weak-list">
            <h3>Next graphify queue</h3>
            {weakestNodes.map((node, index) => (
              <p key={node.id}><strong>{index + 1}.</strong> {node.label} → {node.weakness}</p>
            ))}
          </div>
        </section>

        <section className="panel drill-panel">
          <h2><Code2 size={18} /> Daily micro-snippet</h2>
          <span className="pill accent">{activeDrill.mode}</span>
          <h3>{activeDrill.prompt}</h3>
          {activeDrill.code && <pre><code>{activeDrill.code}</code></pre>}

          {showAnswer ? (
            <div className="answer-box">
              <strong>Answer:</strong> <code>{activeDrill.answer}</code>
              <p>{activeDrill.explanation}</p>
            </div>
          ) : (
            <button className="primary" onClick={() => setShowAnswer(true)}>Reveal answer</button>
          )}
          <button className="secondary" onClick={nextDrill}>Next drill</button>
        </section>

        <section className="panel ai-panel">
          <h2><Sparkles size={18} /> AI generation rule</h2>
          <p>
            The AI should generate controlled variations from the selected weak graph node, not random hard problems.
          </p>
          <pre><code>{`Generate one fill-in-the-blank drill:\nPattern: ${activeNode.label}\nWeakness: ${activeNode.weakness}\nDifficulty: easy\nReturn answer + explanation.`}</code></pre>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
