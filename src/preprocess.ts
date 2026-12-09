import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import type { Feature, Geometry, LineString, MultiLineString } from 'geojson';
import {
  getNameCode,
  mergeLineSegments,
  writeJsonL,
} from '@osm-conflation-engine/cli';
import type { VicRoad } from './download.js';
import { rawFile, vicFile } from './const.js';

export interface RoadProperties {
  road_id: string;
  name: string;
}

type Road = Feature<LineString | MultiLineString, RoadProperties>;

const SKIP = /(Carpark|Track|Ramp( O[nf]f?)?)$/;

const ABBREVIATIONS: Record<string, string> = {
  N: 'North',
  W: 'West',
  S: 'South',
  E: 'East',
  Ex: 'Extension',
};

console.info('Reading roads...');

const roads: Road[] = [];
for await (const line of createInterface({
  input: createReadStream(rawFile),
})) {
  if (!line) continue; // empty line

  const road: Feature<Geometry, VicRoad> = JSON.parse(line);

  if (
    road.geometry?.type !== 'LineString' &&
    road.geometry?.type !== 'MultiLineString'
  ) {
    continue;
  }

  if (road.properties.feature_type_code !== 'road') continue;

  let name = road.properties.ezi_road_name_label;
  if (!name) continue;

  if (name === 'Unnamed' || name === 'R O W Y') continue;
  if (SKIP.test(name)) continue;

  name = name
    .replace(/\b([NSWE]|Ex)$/, (_, g) => ABBREVIATIONS[g]!) // cardinal suffixes
    .replace(' - ', '-'); // hyphenated names

  const id = `${road.properties.OBJECTID}`;
  roads.push({
    type: 'Feature',
    id,
    geometry: road.geometry,
    properties: { road_id: id, name },
  });
}

// the source data splits each road at every junction
const merged = mergeLineSegments(roads, (road) =>
  getNameCode(road.properties.name),
);

console.info(
  `Saving ${merged.length} roads (from ${roads.length} segments)...`,
);
await writeJsonL(vicFile, merged);
