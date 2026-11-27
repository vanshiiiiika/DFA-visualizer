# DFAStudio — DFA Construction & String Processing Visualizer

An interactive Theory of Computation workbench for constructing Deterministic Finite Automata (DFA), compiling Regular Expressions via Thompson's Construction + Subset Construction, and animating string computation paths step by step.

## Features

- **Interactive DFA Graph Constructor**: Add, drag, rename, and delete states; designate start states and accepting states; draw self-loops, bidirectional curved transitions, and multi-symbol edges.
- **Formal Completeness Validator**: Inspects the formal 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$ and provides a one-click **Complete with Trap State** action.
- **Animated String Processing Visualizer**: Step forward, step backward, play/pause, scrub along the extended transition trace $\hat{\delta}$, adjust playback speed, and watch animated tokens travel across state transition paths.
- **Clear Acceptance & Rejection Feedback**: Dual-coded verdict banners (icon + label + formal halting explanation) for both accepted and rejected strings, including the empty string $\varepsilon$.
- **Regex-to-DFA Compiler**: Converts regular expressions (supporting `|`, `*`, `+`, `?`, concatenation, and parentheses) into a DFA using Thompson's NFA construction and Subset Construction, complete with a step-by-step subset table.
- **Interactive Transition Matrix ($\delta$)**: Edit transitions directly in tabular form with live synchronization to the graph.
- **Batch String Verification**: Test multiple strings at once and jump into animating any individual trace.

## Running Locally in VS Code

1. **Unzip** the downloaded project folder and open it in **VS Code** (`File -> Open Folder...`).
2. Open the integrated terminal in VS Code (`Ctrl + \`` or `Terminal -> New Terminal`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
```

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Lucide Icons** & **JSZip**
