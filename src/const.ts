import { join } from 'node:path';

const dataFolder = join(import.meta.dirname, '../data');
export const rawFile = join(dataFolder, 'vic-roads-raw.geo.jsonl');
export const vicFile = join(dataFolder, 'vic-roads.geo.jsonl');
export const outFolder = join(import.meta.dirname, '../out');
