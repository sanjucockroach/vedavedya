// Shared data contracts for the Veda Vedya platform.
// Geo-atlas contracts used by the 3D Atlas and the AI Map Quiz.

export type GeoLayerId =
  | 'places'
  | 'rivers'
  | 'mountains'
  | 'straits'
  | 'ports'
  | 'dams'
  | 'unesco'
  | 'ecology';

export interface GeoLayerMeta {
  id: GeoLayerId;
  label: string;
  short: string;
  color: string; // hex used for globe dots/lines
  description: string;
  syllabus: string;
}

export interface GeoBase {
  id: string; // kebab-case, stable
  name: string;
  layer: GeoLayerId;
  country?: string;
  region?: string; // state/sea/continent context
  whyInNews: string; // 1-2 sentences, exam-relevant, why it is in news 2025-26
  examFacts: string[]; // 3-5 crisp facts (numbers, treaties, tributaries, years)
  syllabusTags: string[]; // e.g. "Prelims", "GS1 Geography", "GS2 IR", "GS3 Environment"
  sourceHint?: string; // e.g. "PIB", "The Hindu", "Survey of India"
}

/** A point location on the globe. */
export interface GeoPoint extends GeoBase {
  layer: Exclude<GeoLayerId, 'rivers'>;
  lat: number; // decimal degrees, south negative
  lng: number; // decimal degrees, west negative
  /** Optional real-world footprint radius in km, for nicer visuals */
  sizeKm?: number;
}

/** A river rendered as a polyline through [lat, lng] vertices, source -> mouth. */
export interface GeoRiver extends GeoBase {
  layer: 'rivers';
  path: Array<[number, number]>; // 8-20 vertices, ordered source to mouth
  lengthKm?: number;
  origin?: string;
  outfall?: string;
}

/** Union used by the globe. */
export type GeoEntry = GeoPoint | GeoRiver;

export function isRiver(entry: GeoEntry): entry is GeoRiver {
  return entry.layer === 'rivers';
}
