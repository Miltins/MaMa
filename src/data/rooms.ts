export type RoomId = '111' | '222' | '333' | '555' | '777' | '888' | '999';
export type RoomType = 'double' | 'studio' | 'deluxe';

/** To add something: add its key here, then its name in src/i18n/lv.ts, en.ts and ru.ts. */
export type Amenity =
  | 'threeRooms'
  | 'queenBed'
  | 'sofaBed'
  | 'loungeChairs'
  | 'chaiseLongue'
  | 'diningTable'
  | 'kitchen'
  | 'fridge'
  | 'dishwasher'
  | 'stove'
  | 'extractorHood'
  | 'tableware'
  | 'kettle'
  | 'bar'
  | 'airConditioning'
  | 'desk'
  | 'wardrobe'
  | 'safe'
  | 'luggageRack'
  | 'chestOfDrawers'
  | 'tv'
  | 'showerRoom'
  | 'bathRoom'
  | 'towelRail'
  | 'hairdryer'
  | 'atticRoom'
  | 'wifi'
  | 'balcony'
  | 'riverView'
  | 'streetView'
  | 'courtyardView';

/** Facts that are the same in every language. */
export interface Room {
  id: RoomId;
  type: RoomType;
  guests: number;
  /** Square metres. */
  size: number;
  /** Shown on the room page in this order. */
  amenities: Amenity[];
}

// Groups that repeat in several rooms.
const basics: Amenity[] = ['airConditioning', 'desk', 'wardrobe', 'safe', 'luggageRack'];
const fullKitchen: Amenity[] = ['kitchen', 'fridge', 'dishwasher', 'stove', 'extractorHood', 'tableware', 'kettle'];

/** Seven rooms in the order they appear on the site. 555 is last on purpose. */
export const rooms: Room[] = [
  {
    id: '111',
    type: 'double',
    guests: 2,
    size: 20,
    amenities: ['queenBed', 'fridge', 'kettle', ...basics, 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'wifi', 'balcony', 'streetView'],
  },
  {
    id: '222',
    type: 'double',
    guests: 2,
    size: 26,
    amenities: ['queenBed', 'fridge', 'kettle', ...basics, 'chestOfDrawers', 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'wifi', 'balcony', 'riverView'],
  },
  {
    id: '333',
    type: 'double',
    guests: 2,
    size: 22,
    amenities: ['queenBed', 'fridge', 'kettle', ...basics, 'chestOfDrawers', 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'wifi', 'riverView'],
  },
  {
    id: '777',
    type: 'double',
    guests: 2,
    size: 14,
    amenities: ['queenBed', 'fridge', 'kettle', ...basics, 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'wifi', 'courtyardView'],
  },
  {
    id: '888',
    type: 'studio',
    guests: 4,
    size: 29,
    amenities: ['queenBed', 'sofaBed', ...fullKitchen, ...basics, 'chestOfDrawers', 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'wifi', 'courtyardView'],
  },
  {
    id: '999',
    type: 'studio',
    guests: 2,
    size: 32,
    amenities: ['queenBed', 'loungeChairs', ...fullKitchen, 'bar', ...basics, 'chestOfDrawers', 'tv', 'bathRoom', 'towelRail', 'hairdryer', 'wifi', 'riverView'],
  },
  {
    id: '555',
    type: 'deluxe',
    guests: 4,
    size: 47.6,
    amenities: ['threeRooms', 'queenBed', 'sofaBed', 'chaiseLongue', 'diningTable', ...fullKitchen, 'bar', ...basics, 'chestOfDrawers', 'tv', 'showerRoom', 'towelRail', 'hairdryer', 'atticRoom', 'wifi', 'riverView'],
  },
];
