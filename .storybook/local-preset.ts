import { fileURLToPath } from 'node:url';

/**
 * Load the addon source in this test Storybook so changes are reflected immediately.
 */
export function previewAnnotations(entry = []) {
  return [...entry, fileURLToPath(import.meta.resolve('../src/preview.ts'))];
}

export function managerEntries(entry = []) {
  return [...entry, fileURLToPath(import.meta.resolve('../src/manager.tsx'))];
}

export * from '../dist/preset.js';
