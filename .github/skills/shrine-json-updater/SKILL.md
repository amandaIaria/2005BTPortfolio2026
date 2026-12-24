---
name: shrine-json-updater
description: 'Use when updating shrine listing, page, season or arc, citation, image, or character JSON from shrine Markdown. Covers source mapping, preserving existing data, type synchronization, and validation.'
---

# Shrine JSON Updater

Update shrine JSON using the source Markdown files under
`packages/json/src/markdown/Portfolio/Shrines/`.

Use the JSON file the user explicitly identifies. If no target is specified,
use `packages/json/src/json/shrine-test.json`. Never edit
`packages/json/src/json/shrines.json` unless the user explicitly authorizes
updating the canonical file.

## Source files

- Shrine overview: `<ShrineFolder>/<ShrineName>.md`
- Character profiles: `<ShrineFolder>/Characters/*.md`
- Shrine folder index: `_Shrines.md`

Use the shrine overview for shrine metadata, overview copy, cast, arcs or
seasons, shrine gallery images, and links. Use each character's Markdown file
for that character's profile, stats, history, image gallery, and episode list.
Do not treat image files, nested `Characters` folders, or other assets as new
shrine folders.

Markdown files are not perfectly uniform: image fields may be written as
quoted JSON-like lines, plain `src`/`alt` lines, or an `image` marker followed
by fields. Read the whole relevant section and map its meaning; do not assume
one exact punctuation or capitalization pattern.

## What to update

The JSON root contains `listing` and `shrine-pages`.

- For an existing shrine, update only its matching entry under `shrine-pages`.
  Leave every existing `listing` entry unchanged.
- If a new direct shrine folder has been added under `Shrines/` and does not
  yet have an entry under `shrine-pages`, add its page and one corresponding
  `listing` entry.
- For a new shrine, use the folder name normalized to lowercase kebab-case as
  the `shrine-pages` key. Use the kebab-case shrine title as its `slug`.
- Do not alter other shrine pages or reorder unrelated data.

## Preservation and missing values

- Preserve existing JSON values when the Markdown is silent or incomplete.
- Remove an existing value only when the source explicitly says it has been
  removed. Do not interpret missing Markdown content as a deletion.
- When a field applies to the record but its source value is missing, keep the
  field and use an empty string (`""`) for a missing string value. For example,
  keep an image object with empty `src` and `alt` strings when the image is
  expected but its details are missing.
- Use an empty array (`[]`) for a missing list. Do not use an empty string for
  an array or object.
- Do not create optional objects that do not apply. For example, omit
  `citation` when no citation is present; preserve an existing citation if the
  Markdown does not mention it.
- Never invent facts, URLs, image paths, video IDs, episode numbers, or
  descriptions. Preserve the source wording, including spelling, unless asked
  to edit it.
- When the Markdown provides a complete value, use it in the JSON. Preserve an
  existing value only when the source omits that value or provides an
  incomplete value.
- Treat a directory-only image path (for example, one ending in `/` without a
  filename) as missing. Use `""` for its `src`; do not emit a directory as an
  image file.

## JSON requirements

- The output must be valid JSON: quote every key and string value, escape
  embedded quotes and newlines correctly, and do not include comments or
  trailing commas.
- Do not write placeholders such as `<title>` or `<items>` into the JSON.
- Use HTML strings for every shrine `content[].copy`, including
  `content[0].copy` for the Overview. Wrap each source paragraph in its own
  `<p>...</p>` tag and preserve the source paragraph boundaries; newline
  characters alone do not separate rendered paragraphs. Keep the image
  insertion marker exactly as `<__IMAGE__>` between paragraph tags when present.
- Convert Markdown links in copy to HTML anchors and Markdown emphasis to
  `<em>` or `<strong>`. Keep the words and URLs unchanged. Do not leave Markdown
  link syntax inside HTML copy.
- Preserve every source `<accent>...</accent>` tag exactly in its corresponding
  JSON string. Do not strip it, escape it as `&lt;accent&gt;`, or rewrite it as
  other markup. Apply this to any Markdown-derived text field, including
  character names, series, headings, stats, history, episodes, and shrine copy.
- For stat values, wrap each unmarked `///` separator in
  `<accent>///</accent>`. Preserve an existing accent-wrapped separator without
  adding nested or duplicate tags.
- Keep IDs lowercase and kebab-case. Preserve existing IDs unless the source
  explicitly changes the corresponding heading or item.
- Store season and episode numbers as JSON numbers, not quoted strings.

## Data mapping

### Shrine page

Update the matching `shrine-pages` object:

- `slug`: preserve an existing slug; for a new shrine, use the kebab-case
  shrine title.
- `title`: `## Header`.
- `description`: `## Tagline`.
- `image`: the shrine `## Image` `src` and `alt`.
- `color-scheme`: the `## Color Scheme` values for `primary`, `secondary`, and
  `accent`.
- `content`: create blocks from the overview body and each applicable arc or
  season heading. Use the heading for `title` and its kebab-case form for `id`.
  Use only headings that belong to the Arcs or Seasons section; do not turn
  Cast or Images headings into arc/season blocks. Copy each section's text into
  `copy` as paragraph HTML.
- Keep the overview at `content[0]`. When the Markdown has a Seasons section,
  place its season blocks consecutively in source order at `content[1 + index]`.
  Do not insert Cast blocks, gallery images, or standalone image blocks into
  that sequence; map cast and gallery data to their separate fields.
- `content[].image`: when an arc or season section has image entries, copy each
  `src`/`alt` pair into this field in source order. Keep a single image as an
  object; use an array of image objects when there is more than one. A section
  can contain multiple `src`/`alt` pairs after one `image` marker, so do not
  stop after the first pair. Keep every `<__IMAGE__>` marker in `copy` at its
  original position. When the marker count matches the image count, render one
  image at each marker; when there is one marker and multiple images, render
  all of them there. If an image value is missing or incomplete, preserve the
  corresponding existing value; use `""` when there is no existing value. If
  `src` only names a directory, use `""`; do not substitute a gallery image.
  A missing closing quote alone does not make a clearly complete path
  incomplete: if the remaining path is unambiguous, verify the exact file
  under `public/` and use it. Never fill in truncated path characters.
- `content[].citation`: read the citation metadata in the matching arc or
  season section. Map its `label` and `href` into this shape. Markdown-escaped
  parentheses in the href represent literal parentheses; do not otherwise
  guess or rewrite a URL. Omit `citation` when the source has no citation, and
  do not emit an empty citation object.

```json
{
  "citation": {
    "link": {
      "label": "Main article: Apophis (Stargate)",
      "href": "https://example.com/article"
    }
  }
}
```

- `gallery`: map the shrine-level `## Images` section to an array of image
  objects. Keep shrine-level images separate from images embedded in arc or
  season blocks and from character galleries. For a new shrine with no image
  entries, use `[]`; if an existing shrine's source section is empty, preserve
  its current gallery.
- `links`: map the `## Links and other fan sites` section to an array of link
  objects. Each link has `label` and `href`; include an `image` object when the
  source provides or expects one. Use empty strings for missing string values
  in a listed link. A section containing only a label and empty `image`, `href`,
  or `label` placeholders still represents a link: use the known label and
  empty strings for missing fields. For a new shrine with no link entries, use
  `[]`; if an existing shrine's source section is empty, preserve its current
  links.
- `characters`: create an entry for each individual cast member in the Cast
  section. Use cast headings that have character fields such as `Quote` or
  `CardImage`; headings such as `The Vampires` or `The Humans` that only group
  following characters are not character entries. If a cast heading is the
  only available name, use that heading verbatim; do not infer who it refers
  to.
- Match each cast member to a profile file under `Characters/` when one exists.
  A missing profile file does not remove the cast member: retain the cast
  fields and existing profile values. For a new character with no profile file,
  use empty strings for missing profile strings and `"content": []`. Do not
  invent profile details.
- Update every cast member from the current Cast section, not only characters
  whose profile fields changed. Before finishing, compare the JSON character
  count and order with the source character headings, then compare each
  character's name, quote, and card image path. Ignore group headings that do
  not have character fields. Process every available `Characters/*.md` profile
  and refresh all profile sections from those files; do not leave stale
  stats, history, galleries, or episodes just because a cast card is present.

### Character profile

Each character entry has this shape:

```json
{
  "id": "samantha-carter",
  "name": "SAMANTHA CARTER",
  "series": "",
  "quote": "",
  "cardImage": {
    "src": "",
    "alt": "",
    "width": "300"
  },
  "image": {
    "src": "",
    "alt": "",
    "width": "300"
  },
  "content": []
}
```

When available, use the character file for `name`, `series`, profile `image`,
and `content`. The Cast section is authoritative for `quote` and `cardImage`;
use the profile quote only when the Cast section has no quote. If a profile
field is missing, preserve its existing value; for a new character, use an
empty string. Use the exact cast name for `name` when there is no profile file,
and an empty `series` when no series value is provided. Always set
`cardImage.alt` to the character's exact `name`. Preserve any source
`<accent>...</accent>` markup in these string values as described above.

The `content` array supports these section types:

- `stats`: `id`, `type`, `title`, `intro_label`, `summary`, and `stats`.
  Map each stats table row to `id`, `label`, `icon`, and `value`. Use the
  existing icon mapping: date of birth → `calendar`, current rank → `star`,
  specialty → `pencil`.
- `history`: `id`, `type`, `title`, and `groups`. Map each accomplishments or
  challenges heading to a group with `id`, `title`, and an `items` array.
- `image-gallery`: `id`, `type`, `title`, and `items`. Each item has `src` and
  `alt`. If an item is present but its `src` or `alt` is missing, use `""` for
  that value.
- `episode-list`: `id`, `type`, `title`, and `items`. Group episodes under
  `season_<number>` keys. Each episode has `id`, `title`, numeric `season` and
  `episode`, `description`, `link`, `character_tags`, and `image`.

Episode `link` is a string containing the URL. Use an empty string if the
episode exists but its URL is missing. Use an empty `character_tags` array
when no tags are provided.

Do not copy placeholder words such as `image`, `href`, or `label` into values.

## Keep TypeScript types in sync

When the JSON fields written by this instruction are not represented by the
existing interfaces, update
`packages/general-components/src/components/types.ts` in the same task. In
particular, keep the shrine page and listing types, content-block citation,
shrine gallery and links, color scheme, and episode link shapes consistent
with the JSON. Update directly dependent call sites as needed; do not use broad
casts to hide type errors.

## Listing entry for a new shrine only

Only add a listing entry when adding a new shrine folder. Use the new shrine's
title, tagline, and image from its overview Markdown. Preserve the existing
listing shape, including `video.id`; if a required string value has no source,
use `""`. Do not modify or regenerate existing listing entries.

## Validation

Before finishing:

1. Parse the target JSON file to confirm it is valid JSON.
2. Check that only the requested shrine page was changed, except for a listing
   entry required by a new shrine folder.
3. Compare each cast heading and character profile against the JSON, including
   character count/order, quotes, card image paths, and all profile sections.
4. Compare the number and order of season/arc image entries with the Markdown;
   verify each image is represented and each marker displays the intended
   image(s). Check image paths against `public/` when available, especially
   when the Markdown punctuation is malformed.
5. Confirm that TypeScript types match the JSON fields and run the narrowest
   relevant type check or build available.
6. Report any source values that were missing or incomplete and written as
   empty strings.
