import type { Locale } from '../i18n';
import { lv } from './room-copy/lv';
import { en } from './room-copy/en';
import { ru } from './room-copy/ru';

/** Seven rooms in the order they appear on the site. */
export const roomIds = ['111', '222', '333', '555', '777', '888', '999'] as const;
export type RoomId = (typeof roomIds)[number];

/** To add something: add its key here, then its name in src/i18n/lv.ts, en.ts and ru.ts. */
export type Amenity =
  | 'doubleBed'
  | 'desk'
  | 'tv'
  | 'wifi'
  | 'airConditioning'
  | 'safe'
  | 'minibar'
  | 'heatedFloor'
  | 'hairdryer'
  | 'bathtub'
  | 'kitchen'
  | 'balcony'
  | 'riverView'
  | 'courtyardView';

/** Facts that are the same in every language. */
export interface Room {
  id: RoomId;
  amenities: Amenity[];
  /** Leave out until known: the line is hidden when it is missing. */
  maxGuests?: number;
}

/** Text that differs per language. Lives in src/data/room-copy/. */
export interface RoomCopy {
  /** One sentence for room cards and search results. */
  summary: string;
  /** One string per paragraph on the room page. */
  description: string[];
}

export type RoomCopyMap = Partial<Record<RoomId, RoomCopy>>;

// TODO(owner): confirm these are in every room.
const standard: Amenity[] = [
  'doubleBed',
  'desk',
  'tv',
  'wifi',
  'airConditioning',
  'safe',
  'minibar',
  'heatedFloor',
  'hairdryer',
];

// TODO(owner): add maxGuests, plus balcony and view where they apply.
export const rooms: Room[] = [
  { id: '111', amenities: [...standard] },
  { id: '222', amenities: [...standard] },
  { id: '333', amenities: [...standard] },
  { id: '555', amenities: [...standard, 'kitchen'] },
  { id: '777', amenities: [...standard] },
  { id: '888', amenities: [...standard, 'kitchen'] },
  { id: '999', amenities: [...standard, 'kitchen', 'bathtub'] },
];

const copy: Record<Locale, RoomCopyMap> = { lv, en, ru };

/** Returns undefined while the text is not written yet. The page then shows a short notice. */
export function getRoomCopy(id: RoomId, locale: Locale): RoomCopy | undefined {
  return copy[locale][id];
}
