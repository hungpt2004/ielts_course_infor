/**
 * Resolve static local data asynchronously while respecting AbortSignal
 * so createAsyncThunk lifecycles work identically to remote Axios requests.
 * @template T
 * @param {T} payload
 * @param {AbortSignal} [signal]
 * @param {number} [delayMs]
 * @returns {Promise<T>}
 */
export function resolveStaticData(payload, signal, delayMs = 80) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Yêu cầu đã bị hủy.', 'AbortError'));
      return;
    }

    const timerId = window.setTimeout(() => {
      resolve(payload);
    }, delayMs);

    const handleAbort = () => {
      window.clearTimeout(timerId);
      reject(new DOMException('Yêu cầu đã bị hủy.', 'AbortError'));
    };

    signal?.addEventListener('abort', handleAbort, { once: true });
  });
}
