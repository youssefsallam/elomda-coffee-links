const field = document.querySelector('.bean-field');
const logo = document.querySelector('.logo');
const seeds = [];
const fragment = document.createDocumentFragment();

// Stagger every stage so the entire journey is already visible on arrival.
for (let index = 0; index < 18; index += 1) {
  const seed = document.createElement('i');
  seed.className = 'coffee-seed';
  const duration = 23 + (index % 5) * 1.6;
  seed.style.setProperty('--duration', `${duration}s`);
  seed.style.setProperty('--delay', `${-duration * ((index * 7 + 3) % 19) / 19}s`);
  seed.style.setProperty('--size', `${25 + (index % 4) * 5}px`);
  seed.style.setProperty('--turn', `${index * 43 - 80}deg`);
  for (const stage of ['cherry', 'green', 'light', 'dark', 'husk-left', 'husk-right']) {
    const layer = document.createElement('span');
    layer.className = `seed-${stage}`;
    seed.append(layer);
  }
  seeds.push(seed);
  fragment.append(seed);
}
field.append(fragment);

function positionJourneys() {
  const width = document.documentElement.clientWidth;
  const logoBounds = logo.getBoundingClientRect();
  const originInset = Math.min(68, width * 0.17);
  seeds.forEach((seed, index) => {
    const left = index % 2 === 0;
    const variation = ((index * 13) % 27) - 13;
    const origin = left ? originInset : width - originInset;
    const target = left ? logoBounds.left - 35 - variation : logoBounds.right + 18 + variation;
    const drift = target - origin;
    seed.style.setProperty('--origin-x', `${origin}px`);
    seed.style.setProperty('--drop-x', `${(left ? 1 : -1) * (10 + index % 8)}px`);
    seed.style.setProperty('--drift-one', `${drift * 0.15}px`);
    seed.style.setProperty('--drift-two', `${drift * 0.5}px`);
    seed.style.setProperty('--drift-three', `${drift * 0.88}px`);
    seed.style.setProperty('--finish-x', `${drift}px`);
  });
}

positionJourneys();
window.addEventListener('resize', positionJourneys, { passive: true });
