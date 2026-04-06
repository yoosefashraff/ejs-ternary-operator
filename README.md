# EJS Ternary Operator (demo)

Minimal Express + EJS example: conditional output from `sorted[i].isGist` using a ternary and an equivalent `if/else`.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

## Run

```bash
npm install
node server.js
```

Then open **http://localhost:3000** in a browser. The console should log: `Server running at http://localhost:3000`.

## How to test

1. **Happy path:** With the default `sorted` data in `server.js`, the page should list three rows. Items with `isGist: true` show “This is a Gist”; `false` shows “This is a Repo.”
2. **Ternary vs if/else:** Under **Ternary Version** and **if/else Version**, the lines should be **identical** for the same data.
3. **Edits:** Change or add objects in the `sorted` array in `server.js`, save, restart the server, and reload the page to confirm labels follow `isGist`.

Optional checks: set `sorted` to `[]` (both sections empty), or add `{ name: 'edge', isGist: undefined }` (undefined is falsy, so expect “Repo” unless you add explicit handling).
