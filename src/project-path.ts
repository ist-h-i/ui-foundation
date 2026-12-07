import { sep } from 'node:path';

// Both paths are resolved. Drive and UNC share roots already end with a separator.
export function isProjectChild(root: string, path: string, separator: string = sep): boolean {
  return path !== root && path.startsWith(root.endsWith(separator) ? root : root + separator);
}
