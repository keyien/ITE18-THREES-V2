import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';


const canvas = document.querySelector('canvas.webgl');

// Scene
const scene = new THREE.Scene();


const geometry = new THREE.BoxGeometry(5, 5, 5); 
const material = new THREE.MeshStandardMaterial({
    color: 0x0000ff,  
    metalness: 0.9,
    roughness: 0.2
});

const cube = new THREE.Mesh(geometry, material); 
scene.add(cube);


const ambientLight = new THREE.AmbientLight(0xffffff, 1.0); 
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 5.0); 
directionalLight.position.set(5, 10, 7.5);
scene.add(directionalLight);


const backLight = new THREE.DirectionalLight(0xffffff, 5.0); 
backLight.position.set(-5, -10, -7.5); 
scene.add(backLight);

const sizes = {
    width: 800,
    height: 600
};


const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.set(0, 0, 20); // Closer position
scene.add(camera);


const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;


const renderer = new THREE.WebGLRenderer({
    canvas: canvas
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(window.devicePixelRatio);

const clock = new THREE.Clock();

const tick = () => {
    const elapsedTime = clock.getElapsedTime();

    controls.update();
    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
};

tick();