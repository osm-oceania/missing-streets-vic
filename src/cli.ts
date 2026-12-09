import { type Config, getNameCode, run } from '@osm-conflation-engine/cli';
import type { LineString, MultiLineString } from 'geojson';
import { outFolder, vicFile } from './const.js';
import type { RoadProperties } from './preprocess.js';

export const NAME_KEYS = [
  'name',
  'alt_name',
  'old_name',
  'official_name',
  'not:name',
];

const config: Config = {
  $schema:
    'https://unpkg.com/@osm-conflation-engine/cli/dist/config.schema.json',
  metadata: {
    project_id: 'AU-VIC-streets',
    name: 'Victoria Missing Streets',
    description: 'Road Names from the Victorian Government',
    region: 'AU-VIC',
    wiki_page:
      'https://vicmap-data.maps.arcgis.com/home/item.html?id=9642c88db1284027b41a91b0abd72dfe',
    license_waiver_url:
      'https://osm.wiki/Contributors#Victorian_Government_data',
    image_url:
      'https://upload.wikimedia.org/wikipedia/commons/9/9c/Dawn_on_the_great_alpine_road.jpg',
  },
  source_data: {
    type: 'file',
    file: vicFile,
  },
  osm_data: {
    source: {
      type: 'pbf',
      // the dataset also covers a large area on the NSW side of the border.
      // So we can't use a state-level extract.
      pbf_url:
        'https://osm-internal.download.geofabrik.de/australia-oceania/australia-latest-internal.osm.pbf',
      pbf_filter: [
        'highway+name',
        'highway+alt_name',
        'highway+old_name',
        'highway+not:name',
      ],
    },
    tags_to_keep: ['check_date', ...NAME_KEYS],
  },
  merge: {
    osm_key: null, // because we're not matching based on a ref:* tag
    dataset_column: 'road_id',
  },
  output: {
    folder: outFolder,
  },
};

await run<LineString | MultiLineString, RoadProperties>(
  config,
  {
    getLocalKeyForOsm(osmFeature) {
      if (osmFeature.id.startsWith('n')) return []; // skip nodes

      return NAME_KEYS.flatMap(
        (key) => osmFeature.tags[key]?.split(';') || [],
      ).map(getNameCode);
    },
    getLocalKeyForSource(road) {
      return getNameCode(road.properties.name);
    },
    mergeOneToOne: () => undefined,
    create({ source, osmCandidates }) {
      return {
        selection: osmCandidates[0]?.id,
        diff: {
          tags: { name: source.properties.name },
          geometry: source.geometry,
        },
      };
    },
  },
  {
    use_cache: true,
  },
);
