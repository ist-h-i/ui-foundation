import path from 'node:path';

// Check native path boundaries before formatting the relative path for evidence.
export function childPath(root, target, api = path) {
  const relative = api.relative(root, target);
  if (!relative || api.isAbsolute(relative) || relative === '..' || relative.startsWith('..' + api.sep)) return null;
  return relative.split(api.sep).join('/');
}
