export type CurveType = 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';

export interface TowerConfig {
  floors: number;
  floorHeight: number;
  twistMin: number;
  twistMax: number;
  twistCurve: CurveType;
  scaleMin: number;
  scaleMax: number;
  scaleCurve: CurveType;
  colorBottom: string;
  colorTop: string;
  gradientCurve: CurveType;
}
