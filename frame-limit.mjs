const TIMESTAMP_EPSILON_MS = 0.01;

export const MAX_RENDER_FPS = 120;

export function createFrameGate(maxFps = MAX_RENDER_FPS) {
  if (!Number.isFinite(maxFps) || maxFps <= 0) {
    throw new RangeError("maxFps must be a positive finite number");
  }

  const frameDuration = 1000 / maxFps;
  let nextFrameTime = Number.NEGATIVE_INFINITY;

  return (timestamp) => {
    if (!Number.isFinite(timestamp)) {
      throw new TypeError("timestamp must be a finite number");
    }

    if (timestamp + TIMESTAMP_EPSILON_MS < nextFrameTime) {
      return false;
    }

    if (!Number.isFinite(nextFrameTime)) {
      nextFrameTime = timestamp + frameDuration;
      return true;
    }

    nextFrameTime += frameDuration;
    if (nextFrameTime <= timestamp + TIMESTAMP_EPSILON_MS) {
      const skippedIntervals =
        Math.floor((timestamp + TIMESTAMP_EPSILON_MS - nextFrameTime) / frameDuration) + 1;
      nextFrameTime += skippedIntervals * frameDuration;
    }

    return true;
  };
}
