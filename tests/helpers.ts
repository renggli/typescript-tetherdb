/**
 * Asynchronously pauses execution for the given duration in milliseconds.
 *
 * @param ms - Duration to wait in milliseconds.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Periodically evaluates a predicate function until it returns true or times out.
 *
 * @param predicate - Condition callback function returning a boolean or Promise<boolean>.
 * @param timeoutMs - Maximum total time to wait before throwing an error (default: 5000ms).
 * @param intervalMs - Polling interval between predicate checks (default: 5ms).
 * @throws {Error} If the predicate does not return true within the timeout window.
 */
export async function waitForCondition(
  predicate: () => boolean | Promise<boolean>,
  timeoutMs = 10000,
  intervalMs = 5,
): Promise<void> {
  const start = Date.now();
  let currentInterval = intervalMs;
  while (true) {
    if (await predicate()) {
      return;
    }
    if (Date.now() - start >= timeoutMs) {
      break;
    }
    await delay(currentInterval);
    if (currentInterval < 50) {
      currentInterval = Math.min(50, Math.round(currentInterval * 1.5));
    }
  }
  throw new Error(`waitForCondition timed out after ${timeoutMs}ms`);
}

/**
 * Generates a unique, randomized database name for test isolation.
 *
 * @param prefix - Name prefix (default: 'db').
 * @returns Randomized database name string.
 */
export function randomDbName(prefix = 'db'): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 8)}`;
}
