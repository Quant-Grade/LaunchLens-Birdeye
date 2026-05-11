let lastRequestTime = 0;
let promiseQueue: Promise<void> = Promise.resolve();

export function throttleRequest(): Promise<void> {
  promiseQueue = promiseQueue.then(async () => {
    const now = Date.now();
    const waitTime = Math.max(0, 1000 - (now - lastRequestTime));
    if (waitTime > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
    lastRequestTime = Date.now();
  });
  return promiseQueue;
}
