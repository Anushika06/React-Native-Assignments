# CampusStore Week-1

CampusStore is a mobile app for browsing campus essentials: stationery, late-night snacks, study gear, bottles and hostel-room items. It is a browsing app only. There is no login, cart, checkout or backend. All data comes from local TypeScript arrays.

Built with Expo (SDK 54), Expo Router, React Native core components and `StyleSheet`. No external UI libraries.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android/iOS), or press `a` for an Android emulator or `w` for the web.

Type check: `npm run typecheck`

## Navigation flow

```
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── Tabs (src/app/(tabs)/_layout.tsx)
│   ├── Home     (index.tsx)    search + category grid
│   └── Explore  (explore.tsx)  app info + catalog counts
└── category/[id]  (category/[id].tsx)   pushed on top of the tabs
        ├── valid id with products → 2-column FlatList of ProductCards
        ├── valid id, no products  → "No products yet" (ListEmptyComponent)
        └── unknown id (e.g. 999)  → "Category not found"
```

Tap a category card on Home and the app calls `router.push({ pathname: '/category/[id]', params: { id } })`. The category screen opens in the root Stack, without the tab bar. Back returns to Home.

## Folder tree

```
src/
  app/
    _layout.tsx          root Stack
    (tabs)/
      _layout.tsx        Home + Explore tabs
      index.tsx          Home screen
      explore.tsx        Explore screen
    category/
      [id].tsx           one dynamic screen for every category
  components/
    CategoryCard.tsx     reusable category tile (Pressable + Image)
    ProductCard.tsx      reusable product card with ADD button
  data/
    categories.ts        Category type + 6 categories
    products.ts          Product type + 12 products
  theme/
    colors.ts            shared colour palette
```

## TypeScript models

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};

type Product = {
  id: string;
  categoryId: string; // links to Category.id
  name: string;
  price: number;      // stored as a number, the ₹ sign is added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};
```

The component props are typed too:

- `CategoryCard`: `{ category: Category; onPress: (category: Category) => void }`
- `ProductCard`: `{ product: Product; onAdd: (product: Product) => void }`

## Catalog

| Category id | Name | Products |
|---|---|---|
| `stationery` | Stationery | 3 |
| `snacks` | Late-Night Snacks | 3 |
| `study-gear` | Study Gear | 2 |
| `bottles` | Bottles & Flasks | 2 |
| `room` | Hostel Room | 2 |
| `lab-safety` | Lab Safety | 0 (deliberately empty, to test the empty state) |

## Test scenarios

| # | Steps | Expected |
|---|---|---|
| 1 | Open the app | Home shows the header (name, tagline, location), the search box and the "Shop by Category" grid |
| 2 | Type `  pens ` in search | "Searching for: pens" appears and the ✕ clear button shows |
| 3 | Tap ✕ | Input clears, and the preview and ✕ disappear |
| 4 | Type only spaces | ✕ shows, but no preview appears (the query is trimmed) |
| 5 | Tap each category | The correct title shows in the header, and only that category's products are listed |
| 6 | Check the product grid | 2 cards per row; names wrap to at most 2 lines; price shows as ₹ |
| 7 | Tap ADD on any product | An alert names that exact product and says the cart is coming soon |
| 8 | Open Lab Safety | "No products yet" message (valid category, empty catalog) |
| 9 | Open `/category/999` (on web: `http://localhost:8081/category/999`) | "Category not found" with a Back to Home button, and no crash |
| 10 | Press Back on a category screen | Returns to Home with the tabs visible |
| 11 | Switch to the Explore tab and back | Both tabs work; Explore shows the category and product counts |
| 12 | Turn off the network | Images fall back to a letter or "No image" placeholder, and the rest of the UI still works |

## Screenshots

| Home | Search Preview | Category Grid |
|---|---|---|
| ![Home](screenshots/home.png) | ![Search Preview](screenshots/search-preview.png) | ![Category](screenshots/category.png) |

| ADD Alert | Empty Category | Category Not Found |
|---|---|---|
| ![ADD Alert](screenshots/add-alert.png) | ![Empty Category](screenshots/empty-category.png) | ![Category Not Found](screenshots/not-found.png) |

| Explore Tab |
|---|
| ![Explore](screenshots/explore.png) |

## Milestone summary

- **A1:** static Home with a header row, a search input, a ScrollView, a category intro and a safe area.
- **A2:** controlled search with a clear button and "Searching for" preview, a typed `Category` data file, a reusable `CategoryCard` and a `map` grid built with `flexWrap`.
- **A3:** root Stack plus Tabs, a dynamic `category/[id]` route, `useLocalSearchParams`, `find`, and `?.` / `??` fallbacks.
- **A4:** a typed `Product` data file linked by `categoryId`, a `filter` by category, a reusable `ProductCard` and the ADD placeholder alert.
- **A5:** a two-column `FlatList` with `keyExtractor`, `columnWrapperStyle`, a header showing the item count, and separate empty and not-found states.
