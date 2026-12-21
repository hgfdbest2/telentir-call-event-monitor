/**
 * This package intentionally does not connect to a Telentir event endpoint.
 * The supplied public reference does not document an event-ingestion API or
 * SDK operation, so an adapter must be added only after consulting current docs.
 */
export function main(): void {
  console.info(
    'Telentir Call Event Monitor is ready for a documented event-source adapter. No live source is configured.'
  );
}

if (require.main === module) {
  main();
}
