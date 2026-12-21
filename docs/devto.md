# Building a careful Telentir call-event integration boundary in TypeScript

A call-event monitor sounds like a small service: receive an event, normalize it, and pass it downstream. The hard part is not typing an object. It is knowing what the source actually guarantees—and refusing to turn undocumented guesses into an integration.

This repository, **Telentir Call Event Monitor**, is a deliberately small TypeScript starting point. It is not a live Telentir integration and does not currently receive or process real events. The [Telentir documentation](https://telentir.com/docs) and [API page](https://telentir.com/api) are the places to confirm supported behavior before writing an adapter. The available reference for this project does not describe an event endpoint, event payload schema, or SDK operation for event ingestion, so this project makes no such request and does not invent one.

That limitation is worth stating at the top rather than hiding behind a polished feature list. A scaffold can still be useful if it makes the boundary visible and gives future work a safe place to start.

## What runs today

The entry point, `src/index.ts`, prints a clear message that no documented event-source adapter is configured. It does not require an API key to run, initialize an SDK, or claim that events are being monitored. This makes local behavior easy to verify:

```sh
npm install
npm run build
npm test
npm start
```

`npm start` runs the compiled program after the build. The Jest test exercises the message without credentials or a network connection. Other source files are scaffolding, not completed event-processing functionality. There is currently no event validation, deduplication, status projection, retry behavior, durable storage, or downstream delivery in the implementation.

The project uses TypeScript and Node.js, with a small test suite. The goal is a small service that consumes call lifecycle events and normalizes them for downstream systems, but that goal should not be confused with present capability. The repository has intentionally not fabricated an event format to make a demo look complete.

## Why the missing event contract matters

An event adapter needs documented answers to practical questions: how events are delivered, how an event is authenticated, what fields and event types exist, how retries work, and whether there is a stable identity for replay detection. Without those details, code that accesses a guessed field such as an event identifier or lifecycle status may compile while being wrong at runtime.

The same issue applies to client initialization. The project reference names the Telentir SDK package, but the supplied material does not document the method or constructor contract needed to consume events. Calling a guessed SDK method is not a harmless placeholder; it creates a false impression of a working integration. The current entry point therefore avoids making a client call. When authoritative docs establish the supported interface, the adapter can be added and tested against that documented contract.

## A safe shape for the next implementation

Once source behavior is confirmed, I would keep the service in explicit stages:

1. **Receive only documented inputs.** Keep transport-specific parsing at the integration edge. Reject malformed input rather than silently treating it as a valid event.
2. **Validate against a real contract.** Define types from the documented event schema, including how unknown event types and missing optional data are represented. Do not make up a generic `status` field and assume it maps to provider lifecycle states.
3. **Deduplicate deliberately.** Use a stable identifier only if the source contract documents one. Otherwise define and document an idempotency strategy suitable for the actual transport. An in-memory set alone would not survive restarts and should not be represented as durable replay protection.
4. **Normalize without losing uncertainty.** Keep pending, unavailable, failed, unknown, and successful distinct where the source supports those distinctions. Do not map missing data to success or failure just to simplify downstream code.
5. **Separate ingestion from effects.** Event receipt and normalization should not implicitly trigger calls, messages, transfers, or business-system mutations. Those actions need explicit user authorization and their own error handling.
6. **Test at the boundary.** Use deterministic test inputs derived from documented schemas. Mock the transport, then test valid input, malformed input, replay handling, and upstream failures without requiring credentials or a live account.

This sequence makes it possible to test pure logic before connecting a service to real calls. It also keeps the consequences of an integration change reviewable: source parsing, normalization, and downstream delivery do not need to be one opaque handler.

## Security and operational responsibilities

The `.env.example` file names `TELENTIR_API_KEY` as a future server-side configuration variable; it is unused by the current program. Keep real credentials out of source control and never expose private keys to browser code. A later production adapter should avoid logging API keys, full phone numbers, sensitive transcripts, and private customer information by default. Structured logs can still be useful when they contain carefully selected, non-sensitive operational context.

This repository does not handle live calls. Anyone extending it for a live-call demonstration must address applicable privacy, recording-consent, and telephony-compliance responsibilities for their deployment and jurisdictions. An integration should also distinguish unavailable data from an upstream failure and a timeout; those states are operationally different and should not be collapsed into an empty success.

## The honest starting point

A runnable scaffold is not the same as a working provider integration. This project builds, and its offline test checks the CLI's unavailable-source message. It does not claim that build success proves a Telentir event subscription works. The next meaningful milestone is not adding invented sample traffic: it is identifying and citing the supported event interface from current [Telentir docs](https://telentir.com/docs), then implementing a narrow adapter and tests for that documented behavior.

That is the boundary this repository is meant to make visible: be useful about event reliability, but only after the event contract is real.
