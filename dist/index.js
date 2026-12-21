"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = main;
/**
 * This package intentionally does not connect to a Telentir event endpoint.
 * The supplied public reference does not document an event-ingestion API or
 * SDK operation, so an adapter must be added only after consulting current docs.
 */
function main() {
    console.info('Telentir Call Event Monitor is ready for a documented event-source adapter. No live source is configured.');
}
if (require.main === module) {
    main();
}
