# TokenFlash UI

[Fanttec](https://www.fanttec.com/) · Fast Inference. Tokens at Scale.

## Installation

1. [Node.js](https://nodejs.org/en) 22 (see `.nvmrc`, includes NPM)

If you're on Mac

```
brew install node
```

2. [pnpm](https://pnpm.io/installation#using-npm)

```
npm install -g pnpm@9.3.0
```

3. Set `TOKENFLASH_UI_REPOSITORY` to the Git URL of this repository.

```
git clone --branch new-ui "$TOKENFLASH_UI_REPOSITORY" tokenflash-ui
```

4. Install dependencies

```
cd tokenflash-ui
pnpm install --frozen-lockfile
```

## Usage

1. Run development server (at http://localhost:9000)

```
npm run dev
```

2. build release

```
pnpm build
```

## Testing

Run all Node.js tests, or select files and directories relative to the project root:

```sh
pnpm test
pnpm test src/pages/llmodels
pnpm test src/pages/llmodels/forms/__tests__/pd-backend-change.test.mts
```

Tests named `*.test.ts`, `*.test.tsx`, `*.test.mts`, or `*.test.mjs` under `src/` and `scripts/` are discovered automatically. Adding a test does not require changing `package.json`. PR CI runs the full suite across three parallel jobs alongside the build, regardless of which modules changed. To reproduce the first shard locally, run `pnpm test -- --test-shard=1/3`. Each shard selects files from both the standard and ESM groups.

UI interaction tests in this suite use React and JSDOM, with mocked dependencies and APIs. They run inside Node.js without starting a browser, frontend server, or live backend.

The runner enables import conditions and module mocking only for `*.test.mts`, so ordinary tests keep their default dependency resolution. Any failing test or unmatched input path causes a nonzero exit code.

## Integrate with the server

Build the **new-ui** branch with `pnpm build`. Set `TOKENFLASH_UI_DIST` to the absolute path of the resulting `dist` directory, then run `make build` in the **tokenflash** backend checkout. The server packages the exact assets from that directory. Use the application's `/help/` route for local documentation.
