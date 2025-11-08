# 251108_ParametricTower

This project is a browser-based parametric tower generator that stacks animated floor slabs with configurable twist, scale, and color gradients. The scene is rendered with Three.js inside a React/Vite front end, making it easy to iterate on procedural design studies directly in the browser with responsive UI controls.

## Features
- Real-time Three.js scene with orbit, pan, and zoom navigation.
- Parametric sliders for floor count, floor height, twist min/max, and scale envelopes.
- Curve selectors to alter interpolation of twist, scale, and gradient behaviors.
- Color pickers to blend custom gradients from the podium to the roof.
- Responsive info panel and Leva control stack for quick experimentation.

## Getting Started
1. Install dependencies: `npm install`
2. Launch the dev server: `npm run dev`
3. Open the provided localhost URL in a modern browser to explore the generator.

## Controls
- `Floors` adjusts how many slabs are stacked.
- `Floor Height` scales the vertical spacing between slabs.
- `Twist Min/Max` set the rotational range applied from base to top.
- `Twist Curve`, `Scale Curve`, and `Gradient Curve` change interpolation behavior.
- `Scale Min/Max` define the radius envelope for the slabs.
- `Color Bottom/Top` set the gradient stops for surface coloring.
