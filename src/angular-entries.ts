import type { FoundationConfig } from './config.ts';
import { iconDataNames, lucideInteropEntry } from './icon-catalog.ts';
import entries from './angular-entries.json' with { type: 'json' };

// Some components share rendering details with other generated files.
// Only their listed named exports are consumer APIs.
export const namedAngularEntries = entries.named;

export function publicAngularEntries(config: Pick<FoundationConfig, 'icons'>): string[] {
  return [
    'icons.ts', 'icons/defaults.ts', ...iconDataNames.map(name => `icons/${name}.ts`),
    // The scanner prefers the first matching entry. Keep engine-free APIs
    // ahead of specialists that re-export the same models.
    ...entries.basic.map(name => name + '.ts'),
    ...(config.icons?.lucide_interop ? [lucideInteropEntry] : []),
    ...entries.specialist.map(name => name + '.ts'),
    'index.ts',
  ];
}
