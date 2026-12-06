# Crafting: recipes in Tools, items in the Database

The standard every game's section follows (the owner, 2026-12-04, seed-archive#73; the recipe tree accepted on a
sample built from Oxygen Not Included's Dried Stuffed Berry). The shared crafting components of `@seed-archive/ui`
were retired the same week: each site draws its own recipe table, and only the item tile and the recipe tree are
shared.

## Where things live

- **Database**: every item that can be made, once, with its stats. No recipe column. The item links to its recipe in
  Tools.
- **Tools → Recipes**: what is made where. One page with a station picker at the top (a game's workbenches, forges,
  fabricators, refiners) and, under it, the site's own table: **Result | Ingredients**, one ingredient a line, the
  columns aligned, no station caption before the result, no arrows. A recipe's station, needs and time stand as
  small notes under the result.
- **The address**: `/<slug>/<lang>/tools/recipes?station=<station>&want=<item>` opens a station and an item, so a
  Database row links straight to its recipe.
- No Man's Sky already keeps its recipes in Tools, on three pages (by hand, refiner, Nutrient Processor); whether they
  become one page with a station picker is the owner's to decide.

## The item tile

`SlotTile` of `@seed-archive/ui/slot-tile`, on every site. An amount stands on a small badge on the tile's bottom-right
corner: white, a thin border, rounded, slightly outside the tile, so it reads over any picture (`6`, `1.36`,
`12 kg`).

## The recipe tree

The shared tree of `@seed-archive/ui/crafting` (`RecipeTree`, `TreeDrawing`), opened from an item in Tools and on
the item's card, the same in every game.

- The made item stands at the top; a **by-product** stands beside it, after a `+`, without moving the made item off
  the tree's axis.
- Under each item, its ingredients. A parent stands **centred over its own bar**: the horizontal bar runs from the
  centre of its first child's tile to the centre of its last child's tile, a vertical line rises from each child's
  centre to the bar, and one falls from the parent's centre to the bar. With branches of different widths the parent
  follows its bar, not the middle of the block under it.
- An item that is gathered or made by a converter, not at a station, ends its branch.
- One arrow button beside the tree's heading, as No Man's Sky's tree has it, collapses the tree to its last step and
  expands it to everything down to what you gather; it is disabled when the full tree is no longer than the short
  one. After each switch the tree stands centred over its bars again.

## The data: one book on the server, slices by endpoint

Every game serves its recipes the same way (the owner, 2026-12-06, seed-archive#114, after each game's session said
what its recipe tool needs). The page never carries the whole book. How every endpoint of a site is built (static
files, the address, 404, TanStack Query, tests) is the kit's `site-code` rule → Every endpoint of a site; this
section adds only what is crafting's own.

- **One book, on the server only.** The site's server module builds the full `Book` of `@seed-archive/ui/crafting`
  for a language from the generator's data: names, notes and descriptions already in that language.
- **The book's shape is the package's.** `recipes` and `items` as `Book` has them, plus:
  - `sheets`: the sprite sheets its icons name, `{ src, columns }` by sheet name;
  - `upgrades` on a recipe: the steps past the first craft, `{ quality, level, in }` each (Valheim);
  - `facts` on a recipe and on an item: what the site shows and no shared component computes with, by the site's
    own keys (a season, a DLC pack, a category, a quality flag, a subtitle, a description, a sell value, a dish's
    bonus, watts, a state, where an uncrafted thing comes from). The site draws its own facts.
  A field the shared tree or table computes with goes into the package, named; anything shown only goes into
  `facts`.
- **The server cuts only by station.** A slice is a `Book` holding one station's recipes in the order the page shows
  them, and only the items and sheets those recipes name. Everything else a visitor picks (the item wanted,
  ingredient slots, a switch, a text search) filters the slice in the browser. Free text never goes to the server.
- **Two endpoints:**
  - `/<slug>/api/recipes/<page>/<station>/<lang>`: the station's slice;
  - `/<slug>/api/recipes/item/<id>/<lang>`: the item card's slice: the item's makers down to what is gathered (its
    whole tree), its first `CARD_ROWS` makers and users, and `more: { makers, users }` with the counts left.
    `CARD_ROWS` is 12 in every game (our own choice: a card is a summary, the tool holds the full list).
  A game with two variants of its book adds the variant's segment before `<station>` and before `<id>` (Oxygen Not
  Included's base game and Spaced Out!).
- **The first view** is the page's default station, as a slice in the client component's props, so a crawler and a
  visitor without JavaScript see real recipes.
- **The address keeps the visitor's picks** (`?station=`, `?want=`, `?result=`), read in the browser, so the page
  stays static; a deep link shows the default station first, then its own.
- **Tests**, beyond the endpoint rule's: the first view holds the default station only; `generateStaticParams`
  covers every station and item.

## The item card

One card in every game, `ItemCard` of `@seed-archive/ui/crafting` (the owner, 2026-12-06, after each game said what
its card shows). It draws only from data; what is a game's own comes through four places, never a flag for one game.

```tsx
<ItemCard
  item={item}            // Item: name and picture at once, from the page's book
  slice={query.data}     // CardSlice; undefined while loading
  error={query.isError}  // the slice failed: a message, the name and picture stay
  onOpen={(id) => …}     // any item in the rows or the tree; the site opens its card
  onClose={() => …}
  header={…}             // under the name: a subtitle, a note
  facts={…}              // the body: description, value, rates, state
  recipeNote={(r) => …}  // more notes under a recipe row: watts, research, a rate
  actions={{ makers: …, users: … }}  // under each list: links or buttons to the site's tool
/>
```

- **What the card draws itself**, the same in every game: the item's picture and name, "Made by" and "Used in" from
  the slice, the first `CARD_ROWS` each and "N more" from `slice.more`, users counted by `usedIn` (groups included),
  the tree (`RecipeTree`), and in each recipe row its by-products after a "+", its stations, level, time
  (`seconds` or `work`) and what unlocks it, all from the `Book`. A link to the item's own page from `item.href`.
- **The site owns the data and the opening**: it fetches the slice with `useQuery` from its card endpoint, keeps
  which card is open, and renders the card. `CraftingProvider` opens nothing: a click on a tree's slot calls its
  `onOpen`, and the site does the rest the same way.
- **Nothing else is a prop.** A need that does not fit these four places is raised with the coordinator, who decides
  for every game.
- `RecipeFinder` and `RecipeTable` have no user: deprecated, kept until the owner allows their removal (`packages`
  rule). Each site keeps its own recipe table and form.

## Shared across games

The tile, the tree, the item card, the "one of" ingredient block (if the owner shares it, packages#65) and the
book's shape with its slices (above). Everything else of crafting is each site's own: its table, its form, its
facts, its page.
