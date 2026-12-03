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

## Shared across games

Only the tile, the tree and the "one of" ingredient block, if the owner shares it (packages#65). Everything else of
crafting is each site's own.
