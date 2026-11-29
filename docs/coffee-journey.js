const field = document.querySelector('.bean-field');
const seeds = [];
const flights = new Map();
const profiles = new Map();
const random = (min, max) => min + Math.random() * (max - min);

function newRoute() {
  return { originShift: random(-18, 18), destination: random(.06, .94), amplitude: random(.09, .25), frequency: random(.8, 1.9), phase: random(0, Math.PI * 2), spin: random(-320, 320) };
}

// Stagger every stage so the entire journey is already visible on arrival.
for (let index = 0; index < 18; index += 1) {
  const seed = document.createElement('i');
  seed.className = 'coffee-seed';
  const duration = random(22, 32);
  const delay = -duration * ((index * 7 + 3) % 19) / 19;
  seed.style.setProperty('--duration', `${duration}s`);
  seed.style.setProperty('--delay', `${delay}s`);
  seed.style.setProperty('--size', `${random(25, 40)}px`);
  for (const stage of ['cherry', 'green', 'light', 'dark', 'husk-left', 'husk-right']) {
    const layer = document.createElement('span');
    layer.className = `seed-${stage}`;
    seed.append(layer);
  }
  profiles.set(seed, { index, duration, delay, turn: random(-180, 180), route: newRoute() });
  seeds.push(seed);
  field.append(seed);
}

function updateFlight(seed) {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const profile = profiles.get(seed);
  const { route } = profile;
  const left = profile.index % 2 === 0;
  const plant = document.querySelector(left ? '.plant-left' : '.plant-right').getBoundingClientRect();
  const origin = (left ? plant.left + plant.width * .72 : plant.right - plant.width * .72) + route.originShift;
  const startY = plant.top + plant.height * .63;
  const destination = width * route.destination;
  const amplitude = Math.min(110, width * route.amplitude);
  const frames = Array.from({ length: 81 }, (_, frame) => {
    const t = frame / 80;
    const envelope = Math.sin(Math.PI * t);
    const drift = t * t * (3 - 2 * t);
    const sway = Math.sin(t * Math.PI * 2 * route.frequency + route.phase) * amplitude;
    const flutter = Math.sin(t * Math.PI * 6 + route.phase) * amplitude * .3;
    const x = Math.max(32, Math.min(width - 32, origin + (destination - origin) * drift + (sway + flutter) * envelope));
    const y = startY - 10 + (height - 70 - startY) * Math.pow(t, 1.05);
    const turn = profile.turn + route.spin * t + Math.sin(t * Math.PI * 4) * 15;
    return { offset: t, transform: `translate3d(${x}px,${y}px,0) rotate(${turn}deg) scale(${.7 + t * .42})` };
  });
  const existing = flights.get(seed);
  if (existing) existing.effect.setKeyframes(frames);
  else flights.set(seed, seed.animate(frames, { duration: profile.duration * 1000, delay: profile.delay * 1000, iterations: Infinity, easing: 'linear' }));
}

seeds.forEach(updateFlight);
window.addEventListener('resize', () => seeds.forEach(updateFlight), { passive: true });
field.addEventListener('animationiteration', event => {
  if (event.animationName !== 'seed-journey' || !profiles.has(event.target)) return;
  profiles.get(event.target).route = newRoute();
  updateFlight(event.target);
});
