import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Pane } from "tweakpane";

// pane
const pane = new Pane();

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// texture
const textureLoader = new THREE.TextureLoader();

// geometry
const geometry = new THREE.BoxGeometry(1, 1, 1);
const uv2Geometry = new THREE.BufferAttribute(geometry.attributes.uv.array, 2);
geometry.setAttribute("uv2", uv2Geometry);
const torusKnotGeometry = new THREE.TorusKnotGeometry(0.5, 0.15, 100, 16);
const uv2TorusKnotGeometry = new THREE.BufferAttribute(
  torusKnotGeometry.attributes.uv.array,
  2,
);
torusKnotGeometry.setAttribute("uv2", uv2TorusKnotGeometry);
const planeGeometry = new THREE.PlaneGeometry(1, 1);
const uv2PlaneGeometry = new THREE.BufferAttribute(planeGeometry.attributes.uv.array, 2);
planeGeometry.setAttribute("uv2", uv2PlaneGeometry);
const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const uv2SphereGeometry = new THREE.BufferAttribute(sphereGeometry.attributes.uv.array, 2);
sphereGeometry.setAttribute("uv2", uv2SphereGeometry);
const cylinderGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
const uv2CylinderGeometry = new THREE.BufferAttribute(cylinderGeometry.attributes.uv.array, 2);
cylinderGeometry.setAttribute("uv2", uv2CylinderGeometry);

// texture
const steelAo = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_ao.png",
);
const steelAlbedo = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_albedo.png",
);
const steelHeight = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_height.png",
);
const steelMetallic = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_metallic.png",
);
const steelNormal = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_normal-ogl.png",
);
const steelRoughness = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_roughness.png",
);

// material
const material = new THREE.MeshStandardMaterial();
material.map = steelAlbedo;
material.aoMap = steelAo;
material.aoMapIntensity = 0.2;
material.roughnessMap = steelRoughness;
material.roughness = 1;
material.metalnessMap = steelMetallic;
material.metalness = 1;
material.normalMap = steelNormal;
material.displacementMap = steelHeight;
material.displacementScale = 0.1;

// mesh
const cube = new THREE.Mesh(geometry, material);
const knot = new THREE.Mesh(torusKnotGeometry, material);
knot.position.x = 1.5;
const plane = new THREE.Mesh(planeGeometry, material);
plane.position.x = -1.5;
const sphere = new THREE.Mesh(sphereGeometry, material);
sphere.position.y = 1.5;
const cylinder = new THREE.Mesh(cylinderGeometry, material);
cylinder.position.y = -1.5;

// light
const light = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(light);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const group = new THREE.Group();
group.add(cube, knot, plane, sphere, cylinder);
scene.add(group);
const controls = new OrbitControls(camera, renderer.domElement);
camera.position.z = 5;
controls.enableDamping = true;
// controls.autoRotate = true;

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
let previousTime = 0;

function animate(time) {
  group.children.forEach((child) => {
    if (child.type === "Mesh") {
      child.rotation.y += 0.01;
    }
  });
  controls.update();
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
