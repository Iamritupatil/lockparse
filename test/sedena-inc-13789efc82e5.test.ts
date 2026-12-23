import {describe, test, expect} from 'vitest';
import {parse} from '../src/main.js';

describe('npm parser v1 lockfile', () => {
  test('rejects npm v1 lockfile without throwing TypeError', async () => {
    const input = JSON.stringify({
      name: 'example-project',
      version: '1.0.0',
      lockfileVersion: 1,
      requires: true,
      dependencies: {
        'some-package': {
          version: '1.2.3',
          resolved:
            'https://registry.npmjs.org/some-package/-/some-package-1.2.3.tgz',
          integrity: 'sha512-abcdef=='
        }
      }
    });

    await expect(parse(input, 'package-lock.json')).rejects.toThrow(
      'Invalid npm lock file: missing root package'
    );
  });
});
