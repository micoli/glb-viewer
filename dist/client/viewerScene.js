import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gridLayout } from './gridLayout.js';
import { createViewCamera } from './viewCamera.js';
const hasBones = (object) => object.getObjectsByProperty('isBone', true).length > 0;
export class ViewerScene {
    canvas;
    look;
    view;
    renderer;
    controls;
    scene = new THREE.Scene();
    background = new THREE.Color();
    sun = new THREE.DirectionalLight();
    ambient = new THREE.AmbientLight();
    hemisphere = new THREE.HemisphereLight();
    ground;
    models = new THREE.Group();
    centre = new THREE.Vector3();
    mixers = [];
    skeletons = [];
    clipName = '';
    grid = new THREE.GridHelper(1, 1);
    showGrid = true;
    showSkeleton = false;
    alternate = false;
    radius;
    lastFrame = 0;
    constructor(canvas, look) {
        this.canvas = canvas;
        this.look = look;
        this.view = createViewCamera(look.camera);
        this.radius = this.view.minRadius;
        this.renderer = this.createRenderer();
        this.scene.background = this.background;
        this.scene.environment = this.createEnvironment();
        this.setUpSun();
        this.ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: look.ground }));
        this.ground.rotation.x = -Math.PI / 2;
        this.ground.position.y = -0.001;
        this.ground.receiveShadow = true;
        this.scene.add(this.sun, this.sun.target, this.ambient, this.hemisphere, this.ground, this.models, this.grid);
        this.controls = new OrbitControls(this.view.camera, canvas);
        this.controls.maxPolarAngle = Math.PI / 2 - 0.02;
        if (this.view.pivotsOnGround)
            this.controls.addEventListener('end', () => this.pivotOnGround());
        canvas.addEventListener('dblclick', () => this.frame());
        this.applyLighting();
        this.frame();
        this.renderer.setAnimationLoop((time) => this.draw(time));
    }
    get hasSkeleton() {
        return this.skeletons.length > 0;
    }
    show(items) {
        for (const skeleton of this.skeletons)
            skeleton.dispose();
        this.models.clear();
        this.mixers = items
            .filter(({ clips }) => clips.length > 0)
            .map(({ object, clips }) => ({ mixer: new THREE.AnimationMixer(object), clips }));
        const boxes = items.map(({ object }) => {
            object.position.set(0, 0, 0);
            object.updateMatrixWorld(true);
            return new THREE.Box3().setFromObject(object);
        });
        const positions = gridLayout(boxes, this.look.gap);
        items.forEach(({ object }, index) => {
            const { x, z } = positions[index];
            object.position.set(x, 0, z);
            object.traverse((node) => {
                const mesh = node;
                if (!mesh.isMesh)
                    return;
                mesh.castShadow = true;
                mesh.receiveShadow = true;
                // An animated mesh leaves the bounds of its rest pose.
                mesh.frustumCulled = false;
            });
            this.models.add(object);
        });
        this.fitGround();
        this.skeletons = items.filter(({ object }) => hasBones(object)).map(({ object }) => new THREE.SkeletonHelper(object));
        if (this.skeletons.length)
            this.models.add(...this.skeletons);
        this.setSkeleton(this.showSkeleton);
        this.playClip(this.clipName);
    }
    // An empty name shows the rest pose.
    playClip(name) {
        this.clipName = name;
        for (const { mixer, clips } of this.mixers) {
            mixer.stopAllAction();
            const clip = clips.find((candidate) => candidate.name === name);
            if (clip)
                mixer.clipAction(clip).reset().play();
        }
    }
    setShadows(enabled) {
        this.sun.castShadow = enabled;
        this.applyLighting();
    }
    setAlternate(enabled) {
        this.alternate = enabled;
        this.applyLighting();
    }
    setGrid(enabled) {
        this.showGrid = enabled;
        this.grid.visible = enabled;
    }
    setSkeleton(enabled) {
        this.showSkeleton = enabled;
        for (const skeleton of this.skeletons)
            skeleton.visible = enabled;
    }
    frame() {
        this.view.frame(this.controls, this.centre, this.radius);
        this.controls.update();
        this.resize();
    }
    createRenderer() {
        const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFShadowMap;
        if (this.look.exposure === undefined)
            return renderer;
        renderer.toneMapping = THREE.NeutralToneMapping;
        renderer.toneMappingExposure = this.look.exposure;
        return renderer;
    }
    createEnvironment() {
        const generator = new THREE.PMREMGenerator(this.renderer);
        const { texture } = generator.fromScene(new RoomEnvironment(), 0.04);
        generator.dispose();
        return texture;
    }
    setUpSun() {
        this.sun.position.set(...this.look.sunPosition);
        this.sun.castShadow = true;
        this.sun.shadow.mapSize.set(2048, 2048);
        this.sun.shadow.bias = -0.0004;
        this.sun.shadow.normalBias = 0.03;
    }
    pivotOnGround() {
        const { camera } = this.view;
        const direction = camera.getWorldDirection(new THREE.Vector3());
        if (direction.y > -1e-3)
            return;
        const distance = -camera.position.y / direction.y;
        this.controls.target.copy(camera.position).addScaledVector(direction, distance);
        this.controls.update();
    }
    fitGround() {
        const { margin, grid } = this.look;
        const box = new THREE.Box3().setFromObject(this.models);
        const size = box.getSize(new THREE.Vector3());
        this.radius = Math.max(this.view.minRadius, size.length() / 2);
        if (!box.isEmpty())
            box.getCenter(this.centre);
        const side = Math.ceil(Math.max(size.x, size.z) + margin);
        this.ground.scale.set(side, side, 1);
        this.scene.remove(this.grid);
        this.grid.dispose();
        this.grid = new THREE.GridHelper(side, side, ...grid);
        this.grid.position.y = 0.002;
        this.grid.visible = this.showGrid;
        this.scene.add(this.grid);
        const reach = this.radius + margin - 2;
        Object.assign(this.sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 120 });
        this.sun.shadow.camera.updateProjectionMatrix();
    }
    applyLighting() {
        const set = (this.alternate && this.look.alternate) || this.look.lighting;
        const { background, sun, ambient, hemisphere, environment } = this.sun.castShadow ? set.shadowed : (set.flat ?? set.shadowed);
        this.background.setHex(background);
        this.sun.color.setHex(sun.color);
        this.sun.intensity = sun.intensity;
        this.ambient.color.setHex(ambient?.color ?? 0xffffff);
        this.ambient.intensity = ambient?.intensity ?? 0;
        this.hemisphere.color.setHex(hemisphere?.sky ?? 0xffffff);
        this.hemisphere.groundColor.setHex(hemisphere?.ground ?? 0xffffff);
        this.hemisphere.intensity = hemisphere?.intensity ?? 0;
        this.scene.environmentIntensity = environment ?? 0;
    }
    resize() {
        const width = this.canvas.clientWidth || 1;
        const height = this.canvas.clientHeight || 1;
        this.view.resize(width, height, this.radius);
        this.renderer.setSize(width, height, false);
    }
    isResized() {
        const { width, height, clientWidth, clientHeight } = this.canvas;
        const ratio = this.renderer.getPixelRatio();
        return width !== Math.floor((clientWidth || 1) * ratio) || height !== Math.floor((clientHeight || 1) * ratio);
    }
    draw(time) {
        if (this.isResized())
            this.resize();
        const delta = (time - this.lastFrame) / 1000;
        this.lastFrame = time;
        for (const { mixer } of this.mixers)
            mixer.update(delta);
        this.controls.update();
        this.renderer.render(this.scene, this.view.camera);
    }
}
