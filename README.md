# Starboard Only

Your boat can’t turn left. Sail past the reefs and find another way into the lighthouse harbor.

[Open Starboard Only](https://winterlabs.srv1165436.hstgr.cloud/starboard-only/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/starboard-only/watch.html) · [Read the project notes](projects/starboard-only/README.md)

[![Starboard Only film poster](projects/starboard-only/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/starboard-only/watch.html)

Built for [One Thing Missing](https://itch.io/jam/one-thing-missing). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/starboard-only/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/starboard-only/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py starboard-only
```

To test the hosted app and film playback, run `python test/flows.py starboard-only --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/starboard-only/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/23170d21b46780867218f58ed6c1c3749831cf4a/projects/starboard-only/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/23170d21b46780867218f58ed6c1c3749831cf4a/motion/starboard-only) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/starboard-only.mp4). The film’s SHA-256 digest is `84de70d2a4b00ff9da39efbadc3f99ec4953bdb5a4e59482b28cde1a0dccc8d0`.
