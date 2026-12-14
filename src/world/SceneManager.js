import * as THREE from 'three';

export class SceneManager {
  constructor(containerElement) {
    this.container = containerElement;
    this.scene = new THREE.Scene();
    
    // Initial camera
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(48, aspect, 0.1, 200);
    this.camera.position.set(0, 1.8, 12);
    this.cameraTarget = new THREE.Vector3(0, 1.2, 0);

    // High quality WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    // Initial Scene Atmosphere Fog
    this.scene.fog = new THREE.FogExp2(0x050818, 0.035);
    this.scene.background = new THREE.Color(0x050818);

    // Updatable callbacks
    this.updatables = [];

    // Subtle interactive mouse parallax
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    this.initEvents();
  }

  initEvents() {
    window.addEventListener('resize', this.onWindowResize.bind(this));
    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // Touch subtle tilt
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouse.targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 1.5;
        this.mouse.targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 1.5;
      }
    }, { passive: true });
  }

  onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    
    // Adjust FOV slightly on narrow mobile screens for better framing
    if (width < 768) {
      this.camera.fov = 60;
    } else {
      this.camera.fov = 48;
    }
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  addUpdatable(object) {
    this.updatables.push(object);
  }

  update(delta, elapsed) {
    // Smooth mouse parallax damping
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.04;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.04;

    // Apply gentle camera sway
    const swayX = Math.sin(elapsed * 0.4) * 0.08 + this.mouse.x * 0.35;
    const swayY = Math.cos(elapsed * 0.35) * 0.06 - this.mouse.y * 0.25;

    // Apply lookAt with target
    const currentTarget = this.cameraTarget.clone().add(new THREE.Vector3(swayX * 0.5, swayY * 0.5, 0));
    this.camera.lookAt(currentTarget);

    // Call registered updatables
    for (let i = 0; i < this.updatables.length; i++) {
      this.updatables[i].update(delta, elapsed);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
