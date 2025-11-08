import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import chroma from 'chroma-js';
import { applyCurve } from '../utils/curves';
import type { TowerConfig } from '../types/tower';

type TowerSceneProps = {
  config: TowerConfig;
};

const disposeGroup = (group: THREE.Group) => {
  while (group.children.length) {
    const child = group.children.pop();
    if (!child) continue;

    if (child instanceof THREE.Mesh) {
      child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach((mat) => mat.dispose());
      } else {
        child.material.dispose();
      }
    }
  }
};

const rebuildTower = (group: THREE.Group, config: TowerConfig) => {
  disposeGroup(group);

  const gradientScale = chroma.scale([config.colorBottom, config.colorTop]).mode('lrgb');
  const slabGeometry = new THREE.CylinderGeometry(1, 1, config.floorHeight * 0.9, 40, 1, true);
  slabGeometry.computeVertexNormals();

  for (let i = 0; i < config.floors; i += 1) {
    const normalized = config.floors <= 1 ? 0 : i / (config.floors - 1);

    const twistT = applyCurve(normalized, config.twistCurve);
    const scaleT = applyCurve(normalized, config.scaleCurve);
    const colorT = applyCurve(normalized, config.gradientCurve);

    const twistAngle = THREE.MathUtils.lerp(config.twistMin, config.twistMax, twistT);
    const radius = THREE.MathUtils.lerp(config.scaleMin, config.scaleMax, scaleT);

    const material = new THREE.MeshStandardMaterial({
      color: gradientScale(colorT).hex(),
      metalness: 0.2,
      roughness: 0.35,
      side: THREE.DoubleSide,
    });

    const slab = new THREE.Mesh(slabGeometry, material);
    slab.scale.set(radius, 1, radius);
    slab.position.y = i * config.floorHeight + config.floorHeight / 2;
    slab.rotation.y = THREE.MathUtils.degToRad(twistAngle);
    group.add(slab);
  }

  slabGeometry.dispose();
};

const TowerScene = ({ config }: TowerSceneProps) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const towerGroupRef = useRef<THREE.Group | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05070d');

    const towerGroup = new THREE.Group();
    towerGroupRef.current = towerGroup;
    scene.add(towerGroup);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      2000,
    );
    camera.position.set(60, 60, 60);
    camera.lookAt(0, config.floors * config.floorHeight * 0.5, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    const directional = new THREE.DirectionalLight(0xffffff, 1.05);
    directional.position.set(40, 80, 20);

    scene.add(ambient);
    scene.add(directional);
    scene.add(new THREE.GridHelper(200, 20, 0x333333, 0x111111));

    rendererRef.current = renderer;
    cameraRef.current = camera;

    const handleResize = () => {
      if (!rendererRef.current || !cameraRef.current || !mountRef.current) return;
      const { clientWidth, clientHeight } = mountRef.current;
      rendererRef.current.setSize(clientWidth, clientHeight);
      cameraRef.current.aspect = clientWidth / clientHeight;
      cameraRef.current.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
      controls.dispose();
      renderer.dispose();
      disposeGroup(towerGroup);
      scene.clear();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!towerGroupRef.current) return;
    rebuildTower(towerGroupRef.current, config);

    if (!cameraRef.current) return;
    const camera = cameraRef.current;
    const targetHeight = (config.floors * config.floorHeight) / 2;
    camera.lookAt(0, targetHeight, 0);
  }, [config]);

  return <div className="tower-canvas" ref={mountRef} />;
};

export default TowerScene;
