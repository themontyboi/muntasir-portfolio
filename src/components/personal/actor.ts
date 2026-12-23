import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type Actor = Awaited<ReturnType<typeof createActor>>;

export async function createActor(host: HTMLButtonElement) {
  const { scene: model, animations } = await new GLTFLoader().loadAsync(
    "/personal/signal.glb",
  );
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene(),
    cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 12);
  cam.position.set(0, 1.32, 5);
  scene.add(model, new THREE.HemisphereLight(0xfffaff, 0xd3e2ed, 1.65));
  const key = new THREE.DirectionalLight(0xfff2cf, 2.15);
  key.position.set(-3, 5, 4);
  const fill = new THREE.DirectionalLight(0xdaf8ff, 2.1);
  fill.position.set(3, 3, -1);
  scene.add(key, fill);
  const mixer = new THREE.AnimationMixer(model);
  let current: THREE.AnimationAction,
    index = 0,
    target = -0.14,
    frame = 0,
    time = 0;
  const play = () => {
    const names = ["Wave", "Thumb", "Welcome", "Scratch", "Groove"];
    const clip = THREE.AnimationClip.findByName(
      animations,
      names[index++ % names.length],
    );
    if (!clip) return;
    const next = mixer.clipAction(clip);
    current?.fadeOut(0.28);
    next.reset().setLoop(THREE.LoopOnce, 1).fadeIn(0.28).play();
    next.clampWhenFinished = true;
    current = next;
  };
  function size() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    // Keep the head near the arch and allow space for the raised hand.
    const half = Math.max(0.59, ((w < 670 ? 0.87 : 0.76) * h) / w);
    cam.left = (-half * w) / h;
    cam.right = -cam.left;
    cam.top = half;
    cam.bottom = -half;
    cam.position.y = 1.92 - half;
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    renderer.render(scene, cam);
  }
  const resize = new ResizeObserver(size);
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - time < 32) return;
    mixer.update(Math.min((now - time) * 0.001, 0.05));
    time = now;
    const zoom = current.getClip().name === "Welcome" ? 0.77 : 1;
    cam.zoom += (zoom - cam.zoom) * 0.1;
    cam.updateProjectionMatrix();
    model.rotation.y += (target - model.rotation.y) * 0.08;
    model.position.y = Math.sin(now * 0.002) * 0.005;
    renderer.render(scene, cam);
  };
  play();
  model.rotation.y = target;
  mixer.update(0.52);
  host.append(renderer.domElement);
  resize.observe(host);
  size();
  return {
    play,
    turn: (position: number) => {
      target = 0.48 * position;
    },
    animate(active: boolean) {
      if (active && !frame) frame = requestAnimationFrame(tick);
      if (!active && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      model.traverse((node) => {
        if (node instanceof THREE.Mesh) {
          node.geometry.dispose();
          node.material.map?.dispose();
          node.material.emissiveMap?.dispose();
          node.material.dispose();
        }
      });
      renderer.domElement.remove();
      renderer.dispose();
    },
  };
}
