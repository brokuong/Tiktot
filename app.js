let scene, camera, renderer, particles;
const NUM_PARTICLES = 10000; // ចំនួនភាគល្អិត

function init() {
    // 1. Scene, Camera, Renderer
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').appendChild(renderer.domElement);
    camera.position.z = 3.5;

    // 2. Geometry (Positions for Particles)
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const colors = [];
    
    // ពណ៌ក្រហមភ្លឺចិញ្ចាច
    const color = new THREE.Color(0xFF44AA); 

    // បង្កើតរូបរាងបេះដូងដោយរូបមន្ត Cardioid
    for (let i = 0; i < NUM_PARTICLES; i++) {
        // រូបមន្តសម្រាប់បេះដូង (Cartesian to Heart-Shape)
        let t = Math.random() * 2 * Math.PI; // មុំ
        let r = Math.random() * 1.5; // កាំ

        // រូបមន្តបេះដូង
        let x = r * 16 * Math.pow(Math.sin(t), 3) / 10;
        let y = r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 10;
        let z = (Math.random() - 0.5) * 0.3; 

        positions.push(x, y, z);
        colors.push(color.r, color.g, color.b); 
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    // 3. Material (ប្រើ PointsMaterial ធម្មតា)
    const material = new THREE.PointsMaterial({
        size: 0.03, // ទំហំភាគល្អិត
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending // សំខាន់សម្រាប់ឥទ្ធិពលភ្លឺចិញ្ចាច (Glow)
    });

    // 4. Mesh (Points)
    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();
    
    // ចលនាបេះដូងដកដង្ហើម (Pulsing)
    const scaleFactor = 1.0 + Math.sin(elapsedTime * 2.0) * 0.1; 
    particles.scale.set(scaleFactor, scaleFactor, scaleFactor);

    // បង្វិលយឺតៗ
    particles.rotation.y = elapsedTime * 0.25;

    renderer.render(scene, camera);
}

// ចាប់ផ្តើមកម្មវិធី
init();
animate();