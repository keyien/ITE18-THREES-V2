import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const canvas = document.querySelector('canvas.webgl');

const scene = new THREE.Scene();

const NUM_POINTS = 200;
const BOUNDING_SIZE = 15;

const points = [];

for (let i = 0; i < NUM_POINTS; i++) {
    const x = (Math.random() - 0.5) * BOUNDING_SIZE;
    const y = (Math.random() - 0.5) * BOUNDING_SIZE;
    const z = (Math.random() - 0.5) * BOUNDING_SIZE;
    
    points.push(new THREE.Vector3(x, y, z));
}

const geometry = new THREE.BufferGeometry().setFromPoints(points);


const material = new THREE.LineBasicMaterial({
    color: 0x0000ff,
    linewidth: 1.5
});

const mesh = new THREE.Line(geometry, material);

scene.add(mesh);

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 25;
scene.add(camera);

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    controls.update()

    renderer.render(scene, camera)

    window.requestAnimationFrame(tick)
}

tick()