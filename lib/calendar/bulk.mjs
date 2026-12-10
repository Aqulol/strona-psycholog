// Every blocked slot touches the private slot and its public availability copy.
// Keep both writes below Firestore's 500-write batch limit.
export const BULK_BLOCK_CHUNK_SIZE = 200;

const RETRYABLE_CODES = new Set(['aborted', 'deadline-exceeded', 'resource-exhausted', 'unavailable']);

export function uniqueAvailableSlots(slots) {
  return [...new Map(slots.filter(slot => slot.status === 'available').map(slot => [slot.id, slot])).values()];
}

export function isRetryableCalendarError(error) {
  return RETRYABLE_CODES.has(error?.code);
}

export async function retryWithBackoff(operation, {
  maxRetries = 4,
  baseDelayMs = 100,
  sleep = delay => new Promise(resolve => setTimeout(resolve, delay)),
} = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!isRetryableCalendarError(error) || attempt >= maxRetries) throw error;
      await sleep(baseDelayMs * (2 ** attempt));
    }
  }
}
