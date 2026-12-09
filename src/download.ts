import { promises as fs } from 'node:fs';
import { dirname } from 'node:path';
import { arcgisFeatureServerDownloader } from '@osm-conflation-engine/cli';
import { rawFile } from './const.js';

export interface VicRoad {
  OBJECTID: number;
  ufi: number;
  pfi: number;
  feature_type_code: 'road';
  named_feature_id: null;
  ezi_road_name: string;
  ezi_road_name_label: string;
  road_name: string;
  road_type: string;
  road_suffix: null;
  road_name_use: null;
  road_name_1: null;
  road_type_1: null;
  road_suffix_1: null;
  road_name_use_1: null;
  road_name_2: null;
  road_type_2: null;
  road_suffix_2: null;
  road_name_use_2: null;
  road_name_3: null;
  road_type_3: null;
  road_suffix_3: null;
  road_name_use_3: null;
  road_name_4: null;
  road_type_4: null;
  road_suffix_4: null;
  road_name_use_4: null;
  road_name_5: null;
  road_type_5: null;
  road_suffix_5: null;
  road_name_use_5: null;
  road_name_6: null;
  road_type_6: null;
  road_suffix_6: null;
  road_name_use_6: null;
  road_name_7: null;
  road_type_7: null;
  road_suffix_7: null;
  road_name_use_7: null;
  left_locality: string;
  right_locality: string;
  class_code: number;
  direction_code: string;
  route_no: null;
  structure_name: null;
  height_limit: number;
  restrictions: null;
  physical_condition: null;
  construction_type: null;
  road_seal: string;
  div_rd: string;
  road_status: string;
  vehicular_access: string;
  seasonal_open_date: null;
  seasonal_close_date: null;
  load_limit: null;
  load_limit_assess_date: null;
  construction_material: null;
  length_m: null;
  width_m: null;
  deck_area: null;
  responsible_auth_code: null;
  coordinating_auth_code: null;
  urban: null;
  nre_route: null;
  from_ufi: number;
  to_ufi: number;
  feature_quality_id: number;
  task_id: number;
  create_date_pfi: number;
  superceded_pfi: number;
  create_date_ufi: number;
  Shape__Length: number;
}

await fs.mkdir(dirname(rawFile), { recursive: true });
await arcgisFeatureServerDownloader(
  'https://services-ap1.arcgis.com/P744lA0wf4LlBZ84/ArcGIS/rest/services/Vicmap_Transport/FeatureServer/1',
  rawFile,
  { 'User-Agent': 'https://github.com/osm-oceania/missing-streets-vic' },
);
