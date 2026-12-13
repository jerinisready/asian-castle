# Arabic translation

Edit `ar.json`. It is a plain list: the **English text is the key**, the **Arabic is the value**.

```json
{ "Reserve a Table": "احجز طاولة" }
```

- The English must match the site text exactly (including punctuation and `{placeholders}` such as `{time}`).
- A text with no line, or an empty value (`""`), stays English. Nothing breaks.
- To translate something new, copy its English from `src/data/*.ts` and add a line. In development, the browser console on any
  `/ar/` page lists English texts that have no line yet ("[arabic] N English strings have no entry"). WhatsApp messages and
  dish names are meant to stay English, so they appear in that list.
- Tab titles and descriptions are translated the same way (their English is in `src/data/pages.ts`).
- Times such as `7:00 AM` are turned into ص/م by the code; only whole texts that contain them need a line.
- Phone numbers carry hidden direction marks in their Arabic value so they are not reordered; copy them as they are.

Hide Arabic from visitors until it is reviewed: `ARABIC_REVIEWED` in `status.ts` (false = no switch, no hreflang, noindex).
