# PatternGraph DSA Trainer

A small web app prototype for learning DSA patterns through graph-guided micro-drills.

The app models each DSA concept as a memory node. Weak nodes drive daily questions, including fill-in-the-blank code snippets, bug detection, and pattern recognition prompts.

## App flow

1. Pick the weakest graph node.
2. Generate a small drill around that weakness.
3. Reveal the answer and explanation.
4. Update graph strength over time.
5. Repeat daily until the pattern feels automatic.

## File structure

```text
dsa-pattern-graph-app/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    └── styles.css
```

## Run locally

```bash
npm install
npm run dev
```

## Next features

- Save attempts to local storage.
- Add a real spaced repetition scheduler.
- Add AI-generated controlled question variations.
- Add a code runner for small Python/JavaScript snippets.
- Expand the DSA pattern library.
