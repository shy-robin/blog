// A small damped-spring model for the pull-cord wind chime. The cord sways
// under a slowly changing wind; the bell swings from its hook on a faster
// spring that is pushed by the cord's acceleration. Angles are in radians.

const CORD_PERIOD = 2.4;
const BELL_PERIOD = 0.9;
const CORD_LIMIT = 0.07;
const BELL_LIMIT = 0.14;
const SUBSTEPS = 4;

export type ChimeMotion = {
  cord: number;
  cordVelocity: number;
  bell: number;
  bellVelocity: number;
  wind: number;
  windTarget: number;
  nextGust: number;
  time: number;
};

export function createChimeMotion(): ChimeMotion {
  return {
    cord: 0,
    cordVelocity: 0,
    bell: 0,
    bellVelocity: 0,
    wind: 0,
    windTarget: 0,
    nextGust: 0,
    time: 0,
  };
}

export function pullChime(motion: ChimeMotion) {
  motion.bellVelocity += 3.5;
  motion.cordVelocity += 0.6;
}

export function stepChime(
  motion: ChimeMotion,
  seconds: number,
  random: () => number = Math.random,
) {
  const dt = Math.min(Math.max(seconds, 0), 1 / 20) / SUBSTEPS;
  const cordOmega = (2 * Math.PI) / CORD_PERIOD;
  const bellOmega = (2 * Math.PI) / BELL_PERIOD;
  for (let step = 0; step < SUBSTEPS; step++) {
    motion.time += dt;
    if (motion.time >= motion.nextGust) {
      motion.windTarget = (random() * 2 - 1) * 0.35;
      motion.nextGust = motion.time + 1.2 + random() * 1.8;
    }
    motion.wind +=
      (motion.windTarget - motion.wind) * (1 - Math.exp(-dt / 0.8));
    const breeze =
      0.05 * Math.sin(motion.time * 0.9) +
      0.03 * Math.sin(motion.time * 2.3 + 1);
    const cordAccel =
      -cordOmega * cordOmega * motion.cord -
      0.5 * motion.cordVelocity +
      motion.wind +
      breeze;
    motion.cordVelocity += cordAccel * dt;
    motion.cord = clamp(motion.cord + motion.cordVelocity * dt, CORD_LIMIT);

    const jitter = (random() * 2 - 1) * 0.8;
    const bellAccel =
      -bellOmega * bellOmega * motion.bell -
      0.8 * motion.bellVelocity -
      0.3 * cordAccel +
      jitter;
    motion.bellVelocity += bellAccel * dt;
    motion.bell = clamp(motion.bell + motion.bellVelocity * dt, BELL_LIMIT);
  }
  return motion;
}

function clamp(value: number, limit: number) {
  return Math.min(Math.max(value, -limit), limit);
}
