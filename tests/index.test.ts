import { main } from '../src/index';

describe('monitor entry point', () => {
  it('reports that no live event source is configured', () => {
    const info = jest.spyOn(console, 'info').mockImplementation(() => undefined);

    main();

    expect(info).toHaveBeenCalledWith(
      'Telentir Call Event Monitor is ready for a documented event-source adapter. No live source is configured.'
    );
  });
});
