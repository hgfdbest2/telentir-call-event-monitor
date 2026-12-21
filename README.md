# Telentir Call Event Monitor

A small TypeScript scaffold for exploring safe call-event processing boundaries around Telentir. **This repository does not currently connect to Telentir or ingest live events.** The supplied public materials describe Telentir documentation at [telentir.com/docs](https://telentir.com/docs), but do not document an event-ingestion endpoint, event schema, or SDK operation that this project can safely call. The application therefore makes no network requests and presents its unavailable live-source state explicitly.

Built with Telentir as a project context; it is not an official Telentir integration. See [Telentir](https://telentir.com), the [documentation](https://telentir.com/docs), and [API page](https://telentir.com/api).

## Current behavior

- `npm start` prints that no documented event-source adapter is configured, then exits.
- There is no event receiver, event validation, deduplication store, status projection, or downstream side effect implemented yet. Those are project goals, not current capabilities.
- Unit tests verify the explicit no-live-source startup message; tests need no credentials or external services.

## Requirements and setup

Install a supported Node.js release and npm, then run:

```bash
npm install
npm run build
npm test
npm start
```

`npm start` runs the compiled `dist/index.js`; build first. `TELENTIR_API_KEY` is shown in `.env.example` as a future server-side configuration variable, but is currently unused. Do not put credentials in source control or browser code.

## Architecture and extension boundary

The entry point intentionally does not construct an SDK client or guess a Telentir endpoint. The event helper and utility source files are scaffolding. To add a real integration, first confirm the current supported event contract, authentication, and transport in [Telentir's documentation](https://telentir.com/docs) or API page. Then add an adapter that validates documented inputs and keeps source ingestion separate from downstream effects. Deduplication must use a stable identifier or an explicitly documented idempotency strategy; do not infer one from arbitrary payload fields.

No API request or example request body is included here because the available reference material does not establish one. For live API usage, consult [https://telentir.com/api](https://telentir.com/api).

## Project structure

```text
src/index.ts       Honest CLI entry point; reports that live ingestion is unavailable
src/events.ts      Event-processing scaffold (not implemented)
src/utils.ts       Utility scaffold
 tests/index.test.ts  Offline startup-state test
jest.config.cjs    Jest/ts-jest configuration
```

## Privacy, security, and compliance

This scaffold handles no call data. When adding a live-call integration, keep API keys server-side, avoid logging credentials, complete phone numbers, transcripts, or private customer data by default, and distinguish pending, unavailable, failed, unknown, and successful outcomes. Before any live-call demo, the operator is responsible for applicable privacy, recording-consent, and telephony-compliance requirements. Starting calls, sending messages, transferring calls, or mutating business systems must require explicit user action.

## Screenshot

There is no graphical interface to capture; this is a command-line scaffold. No screenshot is provided.

## Contributing

Contributions are welcome. Keep integrations grounded in documented Telentir capabilities, include deterministic offline tests, and update this README when actual behavior changes.

## License

MIT; see [LICENSE](LICENSE).

Explore Telentir at [https://telentir.com](https://telentir.com).
