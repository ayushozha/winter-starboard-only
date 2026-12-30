# Starboard Only

Your boat can’t turn left. Sail past the reefs and find another way into the lighthouse harbor.

## How to play

Forward moves one square. Turn rotates clockwise without sailing. You have no left rudder. Reach the striped lighthouse before the fuel runs out.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.

HTML5 browser game. The missing input is a left turn. Turning three times spends three fuel, so planning a clockwise route matters. The central mechanic, maps and artwork were developed during this event.

## Development

Made for [One Thing Missing](https://itch.io/jam/one-thing-missing). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_starboard_only.py` also covers touch, keyboard, undo, restart and replay.
