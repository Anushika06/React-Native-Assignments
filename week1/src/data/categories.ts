export type Category = {
  id: string;
  name: string;
  image: string;
};

// Local mock data. "lab-safety" has no products on purpose,
// so the empty state of the category screen can be tested.
export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'https://picsum.photos/seed/cs-stationery/300/300' },
  { id: 'snacks', name: 'Late-Night Snacks', image: 'https://picsum.photos/seed/cs-snacks/300/300' },
  { id: 'study-gear', name: 'Study Gear', image: 'https://picsum.photos/seed/cs-studygear/300/300' },
  { id: 'bottles', name: 'Bottles & Flasks', image: 'https://picsum.photos/seed/cs-bottles/300/300' },
  { id: 'room', name: 'Hostel Room', image: 'https://picsum.photos/seed/cs-room/300/300' },
  { id: 'lab-safety', name: 'Lab Safety', image: 'https://picsum.photos/seed/cs-lab/300/300' },
];
