export type Product = {
  id: string;
  categoryId: string; // must match a Category id
  name: string;
  price: number; // rupees, stored as a number; the ₹ sign is added in the UI
  quantity: string; // pack size shown to the student
  image: string;
};

export const products: Product[] = [
  // Stationery
  { id: 'p1', categoryId: 'stationery', name: 'Spiral Notebook A4, 200 Pages Ruled', price: 85, quantity: '1 notebook', image: 'https://picsum.photos/seed/cs-p1/300/300' },
  { id: 'p2', categoryId: 'stationery', name: 'Gel Pens Blue & Black', price: 60, quantity: 'Pack of 5', image: 'https://picsum.photos/seed/cs-p2/300/300' },
  { id: 'p3', categoryId: 'stationery', name: 'Highlighter Set (Exam Edition)', price: 120, quantity: 'Pack of 4', image: 'https://picsum.photos/seed/cs-p3/300/300' },

  // Late-Night Snacks
  { id: 'p4', categoryId: 'snacks', name: 'Masala Peanuts', price: 40, quantity: '150 g', image: 'https://picsum.photos/seed/cs-p4/300/300' },
  { id: 'p5', categoryId: 'snacks', name: 'Instant Noodles Hostel Pack', price: 96, quantity: 'Pack of 6', image: 'https://picsum.photos/seed/cs-p5/300/300' },
  { id: 'p6', categoryId: 'snacks', name: 'Granola Energy Bar', price: 35, quantity: '1 bar, 40 g', image: 'https://picsum.photos/seed/cs-p6/300/300' },

  // Study Gear
  { id: 'p7', categoryId: 'study-gear', name: 'Scientific Calculator', price: 950, quantity: '1 unit', image: 'https://picsum.photos/seed/cs-p7/300/300' },
  { id: 'p8', categoryId: 'study-gear', name: 'Clip-on LED Desk Lamp', price: 449, quantity: '1 unit', image: 'https://picsum.photos/seed/cs-p8/300/300' },

  // Bottles & Flasks
  { id: 'p9', categoryId: 'bottles', name: 'Steel Water Bottle', price: 399, quantity: '1 L', image: 'https://picsum.photos/seed/cs-p9/300/300' },
  { id: 'p10', categoryId: 'bottles', name: 'Insulated Coffee Flask', price: 549, quantity: '500 ml', image: 'https://picsum.photos/seed/cs-p10/300/300' },

  // Hostel Room
  { id: 'p11', categoryId: 'room', name: 'Extension Board with USB', price: 499, quantity: '4 sockets', image: 'https://picsum.photos/seed/cs-p11/300/300' },
  { id: 'p12', categoryId: 'room', name: 'Foldable Laundry Basket', price: 299, quantity: '1 basket', image: 'https://picsum.photos/seed/cs-p12/300/300' },
];
