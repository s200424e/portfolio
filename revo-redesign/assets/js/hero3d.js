/* Hero 3D — Three.js: forma dourada em vidro + partículas. Desliga em mobile fraco / reduced motion. */
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

(function () {
  var canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lowPower = window.innerWidth < 760 || (navigator.hardwareConcurrency || 4) < 4;
  if (reduce) return;

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !lowPower, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  // luzes
  scene.add(new THREE.AmbientLight(0xfff4e6, 0.35));
  var key = new THREE.DirectionalLight(0xffe2b8, 2.2); key.position.set(3, 4, 5); scene.add(key);
  var rim = new THREE.DirectionalLight(0x9fb3d1, 1.1); rim.position.set(-4, -2, -3); scene.add(rim);
  var warm = new THREE.PointLight(0xb8956a, 6, 14); warm.position.set(-2, 1.5, 3); scene.add(warm);

  // forma principal: nó toroidal dourado (metal polido)
  var gold = new THREE.MeshPhysicalMaterial({
    color: 0xb8956a, metalness: 1, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.15,
    iridescence: 0.25, iridescenceIOR: 1.3
  });
  var knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.25, 0.36, lowPower ? 140 : 260, lowPower ? 18 : 36), gold);
  knot.position.set(1.6, 0.1, 0);
  scene.add(knot);

  // anel de vidro (transmissão) em volta
  var glass = new THREE.MeshPhysicalMaterial({
    color: 0xfff6ec, metalness: 0, roughness: 0.05, transmission: 1, thickness: 0.6, ior: 1.45,
    transparent: true, opacity: 0.9
  });
  var orb = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, lowPower ? 1 : 2), glass);
  orb.position.copy(knot.position);
  scene.add(orb);

  // wireframe fino em marrom
  var wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.9, 1),
    new THREE.MeshBasicMaterial({ color: 0x6f5140, wireframe: true, transparent: true, opacity: 0.22 })
  );
  wire.position.copy(knot.position);
  scene.add(wire);

  // partículas douradas
  var count = lowPower ? 420 : 1100;
  var pos = new Float32Array(count * 3);
  for (var i = 0; i < count; i++) {
    var r = 3.2 + Math.random() * 4.5;
    var t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(p) * Math.cos(t);
    pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * 0.7;
    pos[i * 3 + 2] = r * Math.cos(p) * 0.6 - 1;
  }
  var pgeo = new THREE.BufferGeometry();
  pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  var pmat = new THREE.PointsMaterial({ color: 0xd9b98a, size: 0.025, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false });
  var points = new THREE.Points(pgeo, pmat);
  scene.add(points);

  // resize
  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // em telas estreitas: forma menor, mais afastada e ao fundo, para não cobrir o texto
    var narrow = w < 900;
    camera.position.z = narrow ? 10.5 : 7.2;
    knot.position.x = narrow ? 0 : 1.6;
    orb.position.x = wire.position.x = knot.position.x;
    knot.position.y = orb.position.y = wire.position.y = narrow ? 2.4 : 0.1;
    canvas.style.opacity = narrow ? '.45' : '1';
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  // interação: parallax com o mouse
  var mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('pointermove', function (e) {
    mx = (e.clientX / window.innerWidth - 0.5);
    my = (e.clientY / window.innerHeight - 0.5);
  }, { passive: true });

  // pausa quando fora da tela
  var visible = true;
  new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe(canvas);

  var clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    var t = clock.getElapsedTime();
    tx += (mx - tx) * 0.04; ty += (my - ty) * 0.04;

    knot.rotation.x = t * 0.18 + ty * 0.6;
    knot.rotation.y = t * 0.26 + tx * 0.8;
    orb.rotation.y = -t * 0.08;
    wire.rotation.x = t * 0.05; wire.rotation.z = -t * 0.04;
    points.rotation.y = t * 0.02 + tx * 0.15;
    points.rotation.x = ty * 0.1;
    camera.position.x += (tx * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (-ty * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  tick();

  // entrada suave
  knot.scale.setScalar(0.001); orb.scale.setScalar(0.001);
  var start = performance.now();
  (function intro(now) {
    var k = Math.min(1, (now - start) / 1600);
    var e = 1 - Math.pow(1 - k, 4);
    knot.scale.setScalar(Math.max(0.001, e));
    orb.scale.setScalar(Math.max(0.001, e));
    if (k < 1) requestAnimationFrame(intro);
  })(start);
})();
