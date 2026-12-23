# Article objects: the drawing guide

There are no featured images on devrob.in. Every article has one **folded-paper object** in its
header instead, and the same object is on its share card. It lives in `content/art/<slug>.json`,
where `<slug>` matches `content/blog/<slug>.mdx`. An article without a file gets `_universal.json`.

This file is also the instruction the Content Engine gives the model that draws a new object.

## Choose the object

1. Say the article's point in one sentence.
2. Pick **one physical thing** a reader would recognise in a second that stands for that point.
   A slow extension is a snail. A dangerous function nobody checks is a sea mine. A query that hides
   products is an open, empty box. The visible effort being the small part is an iceberg.
3. Prefer things you could hold, or find at sea. Never a screen, code window, dashboard, chart, robot,
   brain, cloud, logo or person, and never words, letters or numbers.
4. Do not reuse a thing another article already has. The `idea` lines in this folder list them.

## Draw it

- The grid is 100 x 100, x to the right and **y downwards**. Fill most of it: about 5 to 95 on the
  longer side, centred on 50, 50.
- Only straight-edged flat shapes. A circle is an 8-sided shape. No outlines and no gradients.
- **Light comes from the left.** Split every solid part down the middle and give the left half the
  lighter colour of a pair and the right half the darker one. That split is what makes it look folded.
- Shapes are painted in order, so the back comes first and details last.
- 6 to 14 shapes is right. If it needs more, the idea is too complicated.
- Neighbouring shapes share the exact same corner points, so no gaps show.

## Colours

Pairs, lighter then darker: orange `c1` `c5` (or `c1` `c6`), pale orange `c2` `c3`, yellow `b1` `b2`,
pink `a1` `a2`, green `k1` `k2`, blue-grey `r1` `r2` (highlight `r3`), paper white `w1` `w2`.
Also: dark red-brown `c0` for insides, cream `f1`, near-black `ink0` for small dark details, and
`sea1`, the water behind the object, **only** for holes. Two or three pairs per object; one leads.

The background is pale turquoise by day and dark blue at night. Do not make the outer edge of the
object all `ink0` or all `r2`: it disappears at night.

## Let one part move (optional)

`move` plays once when someone points at the object. `from` and `to` are the first and last moving
shapes, counted from 0, so keep the moving part's shapes next to each other.

| kind | what it does | also needs |
|---|---|---|
| `lift` | rises a little and settles | |
| `slide` | goes sideways and back | `by`: distance, -50 to 50 |
| `spin` | turns twice | `at`: centre [x, y] |
| `swing` | tips back and forth | `at`: pivot [x, y] |
| `stretch` | flickers longer, like water or flame | `at`: the fixed end [x, y] |

## The file

```json
{
  "idea": "Padlock",
  "shapes": [
    ["r2", [26, 50], [26, 24], [38, 8], [62, 8], [74, 24], [74, 50], [64, 50], [64, 28], [57, 18], [43, 18], [36, 28], [36, 50]],
    ["b1", [16, 44], [50, 44], [50, 94], [22, 94], [16, 86]],
    ["b2", [50, 44], [84, 44], [84, 86], [78, 94], [50, 94]],
    ["ink0", [47, 66], [53, 66], [56, 82], [44, 82]],
    ["ink0", [50, 54], [56.9, 58], [56.9, 66], [50, 70], [43.1, 66], [43.1, 58]]
  ],
  "move": { "kind": "lift", "from": 0, "to": 0 }
}
```

## Check it

`node scripts/art.mjs content/art/<slug>.json` says what is wrong, or nothing if it is fine.
Add `--svg` to print a picture. **Then look at the picture**: the check cannot tell whether it reads
as the thing you meant. The build warns about broken files, and the site shows the
universal object in their place.
