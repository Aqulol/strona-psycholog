import { isBookableWithLead } from './model.mjs';

export function publicCalendarSlots(slots, now = new Date()) {
  return slots.filter(slot => slot.status === 'available' && isBookableWithLead(slot.start, now));
}
