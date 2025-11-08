import { useMemo } from 'react';
import { Leva, useControls } from 'leva';
import TowerScene from './components/TowerScene';
import type { TowerConfig } from './types/tower';

const defaultConfig: TowerConfig = {
  floors: 32,
  floorHeight: 3,
  twistMin: 0,
  twistMax: 360,
  twistCurve: 'easeInOut',
  scaleMin: 0.6,
  scaleMax: 1.2,
  scaleCurve: 'easeOut',
  colorBottom: '#1b6ef3',
  colorTop: '#f3c31b',
  gradientCurve: 'linear',
};

const curveOptions = {
  Linear: 'linear',
  EaseIn: 'easeIn',
  EaseOut: 'easeOut',
  EaseInOut: 'easeInOut',
} as const;

const App = () => {
  const controls = useControls('Tower Controls', {
    floors: {
      value: defaultConfig.floors,
      min: 3,
      max: 150,
      step: 1,
    },
    floorHeight: {
      value: defaultConfig.floorHeight,
      min: 1,
      max: 6,
      step: 0.1,
    },
    twistMin: {
      value: defaultConfig.twistMin,
      min: -720,
      max: 720,
      step: 1,
    },
    twistMax: {
      value: defaultConfig.twistMax,
      min: -720,
      max: 720,
      step: 1,
    },
    twistCurve: {
      options: curveOptions,
      value: defaultConfig.twistCurve,
    },
    scaleMin: {
      value: defaultConfig.scaleMin,
      min: 0.2,
      max: 2.5,
      step: 0.05,
    },
    scaleMax: {
      value: defaultConfig.scaleMax,
      min: 0.2,
      max: 3,
      step: 0.05,
    },
    scaleCurve: {
      options: curveOptions,
      value: defaultConfig.scaleCurve,
    },
    gradientCurve: {
      options: curveOptions,
      value: defaultConfig.gradientCurve,
    },
    colorBottom: {
      value: defaultConfig.colorBottom,
    },
    colorTop: {
      value: defaultConfig.colorTop,
    },
  });

  const config = useMemo<TowerConfig>(
    () => ({
      floors: controls.floors,
      floorHeight: controls.floorHeight,
      twistMin: controls.twistMin,
      twistMax: controls.twistMax,
      twistCurve: controls.twistCurve,
      scaleMin: controls.scaleMin,
      scaleMax: controls.scaleMax,
      scaleCurve: controls.scaleCurve,
      colorBottom: controls.colorBottom,
      colorTop: controls.colorTop,
      gradientCurve: controls.gradientCurve,
    }),
    [controls],
  );

  return (
    <div className="app-shell">
      <TowerScene config={config} />
      <section className="info-panel">
        <h1>Parametric Tower Generator</h1>
        <p>
          Use the slider stack to experiment with twists, scaling envelopes, and
          gradient colors across all floors. The scene updates live and can be
          orbited, zoomed, or panned to inspect the geometry.
        </p>
        <ul>
          <li>Orbit: drag with left mouse</li>
          <li>Pan: right mouse or two-finger drag</li>
          <li>Zoom: scroll wheel or pinch</li>
          <li>Reset controls quickly with the Leva panel actions</li>
        </ul>
      </section>
      <Leva collapsed />
    </div>
  );
};

export default App;
