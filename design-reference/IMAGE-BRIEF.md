# Sakhi website: image brief

**Status, 2026-11-16.** Ten of these were generated and are live in
`src/assets/`. They were made in Gemini (gemini.google.com, Nano Banana Pro /
"Hydrogen" mode) by pasting the prompts below, and the exact prompt for each
one is the prompt in this file. Every download carried Gemini's visible
sparkle watermark in the lower right, so each image is trimmed 9% from the
right and 8% from the bottom, then centre-cropped to its target aspect, before
being written into `src/assets/`. The untouched originals are not in the repo.

Done and live:

| File | Aspect | Used on |
|---|---|---|
| `condition-hormonal.jpg` | 1200x900 | homepage rail, `/product#health` |
| `condition-pain.jpg` | 1200x900 | homepage rail, `/product#health` |
| `condition-mental.jpg` | 1200x900 | homepage rail, `/product#health` |
| `condition-reproductive.jpg` | 1200x900 | homepage rail, `/product#health` |
| `condition-systemic.jpg` | 1200x900 | homepage rail, `/product#health` |
| `offline-train.jpg` | 1800x1350 | homepage, offline tile |
| `privacy-band.jpg` | 2400x686 | homepage, privacy section |
| `lifestyle-day-one-calendar.jpg` | 2400x1600 | `/product` |
| `lifestyle-sakhi-ai-chat.jpg` | 2400x1800 | `/product` |
| `lifestyle-living-room.jpg` | 2400x1440 | `/product` |

Still open:

- **The hero hand.** `hero-hand-plate-indian.png` is in `src/assets/`: an
  Indian hand holding a phone, straight on, blank black screen, white ground,
  watermark already trimmed. It is a plate, not a finished image. The real
  Sakhi screen still has to be composited into it, which is Design Book's job,
  not Gemini's. Until that is done the homepage keeps the existing
  `hero-phone-in-hand.png`, whose hand is not Indian. See section 2.
- **`lifestyle-cycle-overhead.jpg`** on `/health` is still the old photograph.

Everything below is the brief the ten were made from, kept so a reshoot does
not start from memory.

Every picture the site needs that does not exist yet, or that exists but shows
the wrong person. Written 2026-11-16, alongside the Apple-register homepage
rebuild.

**Why this file exists.** Every photograph on the site today is a stock image
of a woman who is not Indian. Sakhi is built for Indian women, the homepage
says so in the first screenful, and then shows five women from somewhere else.
That is the single biggest honesty gap in the page.

**Which tool makes which.** Per the content-kit rules:

- **Photographs go to Gemini.** Raster, real-world, people and places.
- **Illustrations, diagrams and anything with text, UI, a logo or a brand
  colour go to Design Book.** Gemini must never be asked for those. The two
  items marked VECTOR below are Design Book work, not prompts for Gemini.

Every generated file carries a `.source.json` receipt beside it.

---

## The house style, applied to every photograph

Paste this block into every photo prompt. It is what makes the set look like
one shoot rather than a search result.

> Natural available daylight, no flash, no coloured gels. Soft, slightly
> overcast quality of light coming from one window. Documentary photograph,
> not an advertisement. Shot on a 50mm lens at f/2, shallow depth of field,
> the background falling off gently. Muted, warm-neutral colour: creams,
> soft greys, warm browns, faded indigo. Natural skin texture, visible pores,
> no retouching, no beauty smoothing. The subject is unaware of the camera or
> entirely comfortable with it. Calm, ordinary, unperformed.

**Negative prompt, every time:**

> text, writing, letters, numbers, watermark, logo, user interface, phone
> screen content, app mockup, pink or magenta colour cast, studio lighting,
> ring light, stock-photo smile, thumbs up, posed to camera, oversaturated,
> HDR, plastic skin, airbrushed, AI sheen, extra fingers, deformed hands

**Casting note for the whole set.** Indian women, aged 19 to 34, and
deliberately not one look: include a deep-brown-skinned woman, a
medium-brown-skinned woman and a fair-skinned North Indian woman across the
five condition photographs. Hair is real hair, not a salon blow-dry. Clothes
are what someone actually wears at home in India: a cotton kurta, a salwar
kameez, an old college t-shirt, a nightsuit. No sarees styled for a shoot and
no Western loft apartments.

---

## 1. Condition photographs (5) — REPLACE

Used in the homepage conditions rail and on `/product#health`. Current files
all show non-Indian women. Same filenames, same 4:3 crop (1200 x 900), so
nothing in the code changes.

### `src/assets/condition-hormonal.jpg`
Card reads "When the signal itself is off." (PCOD / PCOS, amenorrhea, thyroid)

> A young Indian woman in her mid twenties standing at a window in a small
> Indian apartment in the late morning, looking out, one hand resting near
> her chin. She is wearing a plain cotton kurta in oatmeal. Behind her the
> room is simple: a painted wall, the edge of a steel almirah out of focus.
> Her expression is thoughtful and a little tired, not sad. + house style

### `src/assets/condition-pain.jpg`
Card reads "The pain she was told to expect." (endometriosis, dysmenorrhea)

> An Indian woman in her early twenties sitting curled forward on the edge of
> a bed in a bright bedroom, both arms folded across her lower abdomen, head
> dropped slightly. She is in a soft cotton nightsuit. Crumpled white bedsheet,
> a thin cotton blanket pushed aside, strong daylight from a window to her
> left. Shot from the side, respectful distance, not voyeuristic. + house style

### `src/assets/condition-mental.jpg`
Card reads "Mood that moves with the cycle." (PMDD, postpartum depression)

> An Indian woman in her late twenties sitting indoors against a plain wall,
> brow drawn, caught mid-thought. Not crying, not smiling. She is wearing a
> worn t-shirt. The light is flat and grey, the kind of light a room has
> before it rains. Close-ish framing, head and shoulders, eyeline away from
> camera. + house style

### `src/assets/condition-reproductive.jpg`
Card reads "What a scan often finds years too late." (fibroids, ovarian cysts)

> An Indian woman doctor in her thirties in a white coat with a stethoscope,
> listening to a young Indian woman patient during a consultation in a modest
> Indian clinic room. Both are in profile, the doctor leaning slightly in,
> the patient's posture relaxed. Plain painted wall, a simple examination
> couch out of focus behind them, daylight from a side window. No signage, no
> charts on the wall. + house style

### `src/assets/condition-systemic.jpg`
Card reads "What the cycle quietly costs her body." (anemia, bone health)

> An Indian woman in her twenties lying on her back on a bed in soft daylight,
> one forearm across her forehead, eyes closed, resting rather than sleeping.
> Cotton bedsheet in a faded pattern, a fan blade just visible out of focus at
> the top of the frame. Shot from above and slightly to the side. + house style

---

## 2. Hero photograph — REPLACE

### `src/assets/hero-phone-in-hand.png`
The first picture on the site. The current hand is pale and reads as a stock
Western hand model.

This one is a **composite, not a single generation**, because Gemini must
never draw the app screen. Two steps:

1. **Gemini, the hand only.**
   > A young Indian woman's hand and forearm, medium-brown skin, natural
   > unpainted short nails, holding a modern smartphone upright in a relaxed
   > grip, thumb resting near the lower edge. Photographed against a pure
   > white seamless background, soft even daylight from the upper left, a
   > faint soft shadow. The phone screen is blank matte black. Hand enters
   > the frame from the bottom right. No jewellery, no watch, no mehndi, no
   > sleeve beyond the wrist. Photorealistic. + house style
   >
   > Negative: + phone screen content, app, UI, icons, glowing screen

2. **Design Book composites the real screen** (`raw-iphone/calendar.png`)
   into the blank screen with the correct perspective and bezel, exactly as
   the current asset was built. 2289 x 2186, transparent background.

---

## 3. Offline tile — VECTOR, Design Book

Highlights rail, last tile, currently an `ApMediaWell` labelled
"Offline illustration". Dark tile (`--ink`), 4:3.

Not a photograph and not a Gemini job. Brief for Design Book:

> One continuous line of logged days running left to right across the tile,
> drawn as small filled dots on a baseline. Partway along, the signal bars in
> the corner drop away, and the dots simply keep going at exactly the same
> rhythm and the same weight. Nothing turns red, nothing warns, nothing
> changes size. The whole idea is that the loss of signal is a non-event.
> Flat vector, two tones only: `--primary-soft` on `--ink`. No outline or
> stroke illustration style, no glow, no cloud icon with a slash through it.

Target file: `src/assets/offline-tile.svg`

## 4. Privacy illustration — VECTOR, Design Book

Privacy section, currently an `ApMediaWell` at 21:6 on a blush fill.

> A wide, quiet diagram of where her data sits. One filled phone shape on the
> left holding a dense cluster of small marks, which are her logs. To its
> right, a single thin line reaching out to exactly one other small shape,
> and nothing else: no server, no cloud, no second line, no third party. The
> emptiness on the right is the point and must not be filled. Flat vector,
> `--secondary` and `--border` on `--background-blush`. No padlock icon, no
> shield, no gradient mesh.

Target file: `src/assets/privacy-band.svg`

---

## 5. Lifestyle photographs — REPLACE (used on other pages)

Same problem, same fix. Lower priority than the five above because they are
not on the homepage any more, but they are the same honesty gap.

| File | Where | Prompt |
|---|---|---|
| `lifestyle-day-one-calendar.jpg` | `/product` | An Indian woman in her twenties resting back on a sofa in an Indian living room, holding a phone low in her lap, looking down at it without urgency. Cotton kurta, cushions with a simple woven cover, a window behind throwing soft light. 3:2. + house style |
| `lifestyle-sakhi-ai-chat.jpg` | `/product` | An Indian woman sitting cross-legged on a bed at night, lit only by warm room light, typing on a phone held in both hands, shoulders loose. The screen is not readable in frame. 4:3. + house style |
| `lifestyle-living-room.jpg` | `/product` | Two Indian women, one in her twenties and one in her fifties, sitting together on a living room floor against a sofa, mid-conversation, one listening. An ordinary Indian home. 5:3. + house style |
| `lifestyle-cycle-overhead.jpg` | `/health` | Flat overhead photograph of an ordinary Indian bedside table: a steel tumbler of water, a strip of tablets face down, a folded dupatta, a phone face down. Warm morning light raking across. No text legible anywhere. 1:1. + house style |

---

## Checks before any of these ship

- Open the file at 100% and read the hands and the eyes first. Those are where
  a generated photograph gives itself away.
- No readable text anywhere in frame, including on packaging, signage and
  clothing labels.
- The woman must not be smiling at the camera. Every one of these pictures
  sits next to copy about pain, a condition, or a walk home alone.
- Run `scripts/replica/film-defects.py` from the content kit over the set.
- Keep the existing filenames and aspect ratios, so no layout moves.
