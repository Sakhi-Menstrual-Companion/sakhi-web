# .designbook/

Everything this project's design board shows. The board itself is the `.designbook` file
beside this folder: open it in VS Code and the board opens.

This file is facts, not rules: what is on the board, the files behind it, and what this
project actually uses. The rules for working on it are in the repo's own `CLAUDE.md` and
in the `design-book` skill, which loads itself when there is designing to do.

<!-- canvas:generated start -->
## What is on this board right now

Generated 2026-12-07 11:35. Do not edit between the
markers: it is rewritten whenever the project changes, from whatever the board is
drawing.

The project is `/Users/karankumar/Documents/Sakhi/02-Platforms/03-Website`. Its dev server is not running, so the board is
showing only what `.designbook/pages` holds.

The board is `/Users/karankumar/Documents/Sakhi/02-Platforms/03-Website/Sakhi-Web.designbook`.

### Sections (1)

Each one is a band on the board, its frames in a line in this order.

- **Homepage hero, colour directions** (3): `exp:01-hero-blush-art`, `exp:02-hero-paper`, `exp:03-hero-rose`

### Pieces already made (3)

In `.designbook/parts/`. Import these rather than writing them again.

- `parts/Hero.astro`: The homepage hero, copied from src/app/page.tsx: the 1024 nav pill at 64
- `parts/Marks.astro`: The drawn marks the hero directions scatter about: a heart, a four point
- `parts/WebTokens.astro`: Sakhi's web tokens, and the homepage hero exactly as the site builds it.

### Screens designed here (3)

- Hero, blush with art: `.designbook/pages/01-hero-blush-art.astro`
- Hero, paper: `.designbook/pages/02-hero-paper.astro`
- Hero, rose: `.designbook/pages/03-hero-rose.astro`

### Design system

Tokens come from `src/app/globals.css`, which declares 197 custom properties.

Colour. `(code)` is declared by the project, `(board)` is used by a frame on
this board and is not in the project. Reach for a `(code)` value first.

```
--secondary: #d4006e`, a web-only deep pink that exists nowhere in the
     app. The app's is `#BB2968` and it reads better anyway, 5.79:1 on white
     against the old 5.22:1. Several greys were likewise invented   (code)   :root
--primary: #f61887   (code)   :root
--primary-foreground: #ffffff   (code)   :root
--secondary: #bb2968   (code)   :root
--secondary-foreground: #ffffff   (code)   :root
--button-fill: #f4e4ea   (code)   :root
--accent: #f8e5ec   (code)   :root
--background-shell: #f8f2f4   (code)   :root
--success: #34c759   (code)   :root
--period: #f36080   (code)   :root
--plum: #6c1643   (code)   :root
--rose-deep: #b4236b   (code)   :root
--rose: #c6387c   (code)   :root
--rose-mid: #dc548f   (code)   :root
--rose-soft: #e891b6   (code)   :root
--tint-strong: #f3cbe2   (code)   :root
--tint: #f7e8f1   (code)   :root
--accent-soft: #fde9f3   (code)   :root
--muted: #f8ecf5   (code)   :root
--accent-faint: #fdeff7   (code)   :root
--background-blush: #fdeff7   (code)   :root
--paper: #fefcfe   (code)   :root
--border: #efe5ea   (code)   :root
--input: #efe5ea   (code)   :root
#863D63   x1   (board)
#DE2257   x1   (board)
#F956AE   x1   (board)
rgba(108, 22, 67, 0.55)   x1   (board)
rgba(108, 22, 67, 0.72)   x1   (board)
rgba(108, 22, 67, 0.82)   x1   (board)
rgba(255, 255, 255, 0.72)   x1   (board)
rgba(255, 255, 255, 0.82)   x1   (board)
```

Everything else:

```
--radius: 0.75rem
--ds-radius-system: 12px
--ds-radius-onboarding: 16px
--ds-radius-glass: 24px
--ds-radius-badge: 10px
--ds-radius-sheet: 40px
--space-xxs: 4px
--space-xs: 8px
--space-s: 12px
--space-m: 16px
--space-ml: 20px
--space-l: 24px
--space-xl: 28px
--space-xxl: 32px
--space-xxxl: 40px
--space-max: 48px
--space-screen: 24px
--space-card-h: 18px
--space-card-v: 20px
--space-between-cards: 12px
```

### The design system, read from its code

**This is a native app. Build the page from its code: do not build or run the app, open a
simulator or take screenshots, even for an "exact replica".** The code is the reference, and
what follows is the code with every value resolved. A page is an `.astro` file written
from it, out of the kit (`@kit/base/*`, `@kit/ios/*`, `@kit/android/*`): the board
compiles it with its own server, so nothing has to be set up in this project.

Built from the Swift and Kotlin source as it is now. Use these values and these names,
not a colour or a size of your own. Where a role is written as `brand.light.level5` the
code refers to it by that name.

Colour roles, light / dark (resolved to hex):

```
menstrual.primary        #E85787  #FFF7FA   groupB.light.level8 / groupB.dark.level13
menstrual.secondary      #FFD5E6  #D81B64   groupB.light.level13 / groupB.dark.level10
menstrual.accent         #D6384C  #F34B84   groupB.light.level5 / groupB.dark.level11
menstrual.ring           #F4899E  #F34B84   groupB.light.level12 / groupB.dark.level11
menstrual.surface        #C7386A  #420216   groupB.light.level4 / groupB.dark.level2
menstrual.bgTop          #D9406F  #5A0521   groupB.light.level6 / groupB.dark.level6
menstrual.bgMid          #E85787  #51041D   groupB.light.level8 / groupB.dark.level5
menstrual.bgBot          #D9406F  #460218   groupB.light.level6 / groupB.dark.level3
menstrual.gradTop        #EA7089  #650825   groupB.light.level10 / groupB.dark.level8
menstrual.gradBot        #8E1E33  #4A0319   groupB.light.level1 / groupB.dark.level4
menstrual.cardGradTop    #CC334C  #4A0319   groupB.light.level3 / groupB.dark.level4
menstrual.cardGradBot    #F2667F  #350112   groupB.light.level9 / groupB.dark.level1
menstrual.chart          #C62338  #F34B84   groupB.light.level2 / groupB.dark.level11
menstrual.tileFill       #D14A74  #5C0824   groupB.light.level7 / groupB.dark.level7
menstrual.tileStroke     #E8759A  #89173F   groupB.light.level11 / groupB.dark.level9
follicular.primary       #6C1643  #FFFFFF   groupA.light.level1 / groupA.dark.level13
follicular.secondary     #E891B6  #8E8E93   groupA.light.level6 / groupA.dark.level6
follicular.accent        #B4236B  #C6387C   groupA.light.level2 / groupA.dark.level7
follicular.ring          #C6387C  #C6387C   groupA.light.level3 / groupA.dark.level7
follicular.surface       #FDE9F3  #262628   groupA.light.level9 / groupA.dark.level3
follicular.bgTop         #FDEFF7  #121214   groupA.light.level11 / groupA.dark.level1
follicular.bgMid         #F8ECF5  #121214   groupA.light.level10 / groupA.dark.level1
follicular.bgBot         #F7E8F1  #121214   groupA.light.level8 / groupA.dark.level1
follicular.gradTop       #DC548F  #262628   groupA.light.level5 / groupA.dark.level3
follicular.gradBot       #6C1643  #262628   groupA.light.level1 / groupA.dark.level3
follicular.cardGradTop   #DC548F  #2F2F33   groupA.light.level5 / groupA.dark.level5
follicular.cardGradBot   #6C1643  #262628   groupA.light.level1 / groupA.dark.level3
follicular.chart         #B4236B  #C6387C   groupA.light.level2 / groupA.dark.level7
follicular.tileFill      #F3CBE2  #1E1E20   groupA.light.level7 / groupA.dark.level2
follicular.tileStroke    #D98AB8  #2C2C2E   groupA.light.level4 / groupA.dark.level4
ovulation.primary        #007A7A  #FFFFFF   groupC.light.level1 / groupC.dark.level13
ovulation.secondary      #2FB8B1  #8FE7DF   groupC.light.level4 / groupC.dark.level10
ovulation.accent         #008F8B  #35E0D2   groupC.light.level2 / groupC.dark.level9
ovulation.ring           #00A6A6  #35E0D2   groupC.light.level3 / groupC.dark.level9
ovulation.surface        #DAF0EC  #073B3C   groupC.light.level7 / groupC.dark.level3
ovulation.bgTop          #EAF7F5  #044547   groupC.light.level10 / groupC.dark.level5
ovulation.bgMid          #E4F4F2  #043C3E   groupC.light.level9 / groupC.dark.level4
ovulation.bgBot          #DEF2EF  #032E30   groupC.light.level8 / groupC.dark.level1
ovulation.gradTop        #E4F4F2  #0A6C6B   groupC.light.level9 / groupC.dark.level8
ovulation.gradBot        #DEF2EF  #04383B   groupC.light.level8 / groupC.dark.level2
ovulation.cardGradTop    #EAF7F5  #0B4B4B   groupC.light.level10 / groupC.dark.level6
ovulation.cardGradBot    #E4F4F2  #073B3C   groupC.light.level9 / groupC.dark.level3
ovulation.chart          #00A6A6  #35E0D2   groupC.light.level3 / groupC.dark.level9
ovulation.tileFill       #A9E1DC  #073B3C   groupC.light.level6 / groupC.dark.level3
ovulation.tileStroke     #6CB5B0  #0F5E5C   groupC.light.level5 / groupC.dark.level7
delayed.primary          #75500E  #FFFFFF   groupD.light.level2 / groupD.dark.level13
delayed.secondary        #F0B44D  #8E8E93   groupD.light.level7 / groupD.dark.level5
delayed.accent           #DB6B14  #E08A3A   groupD.light.level3 / groupD.dark.level6
delayed.ring             #FFB74C  #FFB74C   groupD.light.level8 / groupD.dark.level7
delayed.surface          #FFFAF1  #262628   groupD.light.level13 / groupD.dark.level2
delayed.bgTop            #F8F0E4  #1C1C1E   groupD.light.level12 / groupD.dark.level1
delayed.bgMid            #F3ECDF  #1C1C1E   groupD.light.level11 / groupD.dark.level1
delayed.bgBot            #F0EBDD  #1C1C1E   groupD.light.level10 / groupD.dark.level1
delayed.gradTop          #FFA338  #262628   groupD.light.level6 / groupD.dark.level2
delayed.gradBot          #7F3305  #262628   groupD.light.level1 / groupD.dark.level2
delayed.cardGradTop      #7F7F99  #2F2F33   groupF.delayedCardGradTop / groupD.dark.level3
delayed.cardGradBot      #B2B2CC  #262628   groupF.delayedCardGradBot / groupD.dark.level2
delayed.chart            #E0701E  #E08A3A   groupD.light.level4 / groupD.dark.level6
delayed.tileFill         #F5E3C0  #2F2F33   groupD.light.level9 / groupD.dark.level3
delayed.tileStroke       #D4A050  #3A3A3C   groupD.light.level5 / groupD.dark.level4
```

Colour scales, level 1 to the last (light and dark are separate scales, not one inverted):

```
groupA.light: 6C1643 B4236B C6387C D98AB8 DC548F E891B6 F3CBE2 F7E8F1 FDE9F3 F8ECF5 FDEFF7 FDEFF7 FEFCFE
groupA.dark: 121214 1E1E20 262628 2C2C2E 2F2F33 8E8E93 C6387C D4B8C8 EAD0DE F5EBF2 FAF4F8 FAF4F8 FFFFFF
groupB.light: 8E1E33 C62338 CC334C C7386A D6384C D9406F D14A74 E85787 F2667F EA7089 E8759A F4899E FFD5E6
groupB.dark: 350112 420216 460218 4A0319 51041D 5A0521 5C0824 650825 89173F D81B64 F34B84 F34B84 FFF7FA
groupC.light: 007A7A 008F8B 00A6A6 2FB8B1 6CB5B0 A9E1DC DAF0EC DEF2EF E4F4F2 EAF7F5 EAF7F5 EAF7F5 F5FFFE
groupC.dark: 032E30 04383B 073B3C 043C3E 044547 0B4B4B 0F5E5C 0A6C6B 35E0D2 8FE7DF BFEDEA E0F8F5 FFFFFF
groupD.light: 7F3305 75500E DB6B14 E0701E D4A050 FFA338 F0B44D FFB74C F5E3C0 F0EBDD F3ECDF F8F0E4 FFFAF1
groupD.dark: 1C1C1E 262628 2F2F33 3A3A3C 8E8E93 E08A3A FFB74C FFD080 FFE8B0 FFF3D6 FFF9EC FFF9EC FFFFFF
groupE.light: 1F2833 472893 8460D1 7A7A89 9EA8B8 A6AEBB B799F9 CCB2FF E9EAF0 EBEDF0 ECEDF0 F1F3F5 FBFBFC
groupE.dark: 1C1C1E 262628 2F2F33 3A3A3C 8E8E93 A1A1AA C4C4CC D4D4D8 E0E0E4 EDEDF0 F5F5F8 FAFAFC FFFFFF
```

Other colours: groupF.brand1 #F61887, groupF.brand2 #BB2968, groupF.brand3 #F4E4EA, groupF.brand4 #F8E5EC, groupF.brand5 #F8F2F4, groupF.confirm #34C759, groupF.periodRed #F36080, groupF.delayedCardGradTop #7F7F99, groupF.delayedCardGradBot #B2B2CC, groupF.unknownCardGradTop #B27FCC, groupF.unknownCardGradBot #D8A5E5, groupF.calSafeDay #168999, groupF.calUnsafeDayLight #FFE0E0, groupF.calUnsafeDayDark #CC7F7F.

Sizes and other values, as written (dp and pt are the same number on the board):

```
AnimationTokens (AnimationTokens.kt): SPRING_STIFFNESS_HIGH=400 SPRING_STIFFNESS_MEDIUM=250 SPRING_STIFFNESS_LOW=150 SPRING_DAMPING=0.8
Spacing (DesignTokens.kt): SPACE_1=4 SPACE_2=8 SPACE_3=12 SPACE_4=16 SPACE_5=20 SPACE_6=24 SPACE_8=32 SPACE_10=40 SPACE_12=48 SPACE_16=64
Radii (DesignTokens.kt): RADIUS_SM=4 RADIUS_MD=8 RADIUS_LG=12 RADIUS_XL=16 RADIUS_2XL=20 RADIUS_FULL=999 RADIUS_BOTTOM_SHEET=40
Opacity (DesignTokens.kt): OPACITY_DISABLED=0.4 OPACITY_OVERLAY=0.5 OPACITY_SCRIM=0.6
Elevation (DesignTokens.kt): ELEVATION_SM=2 ELEVATION_MD=4 ELEVATION_LG=8
SakhiConstants (SakhiConstants.kt): CONVERSATION_WINDOW=12
```


And these, used by a frame on this board and declared nowhere in the code. They
are part of the system now because they are on a screen, which is the problem
with them: each one is either a value that should be named in the code, or a
frame that should have used a role above instead.

```
#616161   x1   (board)
#863D63   x1   (board)
#BB2968   x1   (board)
#DE2257   x1   (board)
#F61887   x1   (board)
#F8E5EC   x1   (board)
#F8F2F4   x1   (board)
#F956AE   x1   (board)
#FEFCFE   x1   (board)
rgba(108, 22, 67, 0.55)   x1   (board)
rgba(108, 22, 67, 0.72)   x1   (board)
rgba(108, 22, 67, 0.82)   x1   (board)
rgba(255, 255, 255, 0.72)   x1   (board)
rgba(255, 255, 255, 0.82)   x1   (board)
```

Fonts on the board: var(--w-head), Inter, Lato, var(--w-body).

### Components (48)

- `src/app/design-system/`: page
- `src/components/design/specimens/`: content, conversion, forms, foundations, headers, navigation, people
- `src/components/design/`: code-block, design-system-browser, design-system-launcher
- `src/components/layout/`: chrome-gate, Footer, Navbar
- `src/components/ui/`: 3d-card, accordion, AnimatedSection, app-download-band, badge, bento-grid, button, card, card-rail, ContributorsTiers, ContributorsTree, dialog, download-modal, feature-gallery, final-cta, founding-counter, HealthConditions, home-kit, hover-border-gradient, image-placeholder, india-flag, IndiaMap, infinite-moving-cards, JourneyTimeline, LifeStages, page-hero-variants, reveal, SakhiLogo, section, section-nav, separator, spotlight, team-cards, timeline

### Experiments

The board is where a thing is tried before it is built. An experiment is an `.astro`
file in `.designbook/pages/`, and it appears on the board the moment it is saved. The
board compiles it itself, in every project, native or web, so a project needs no Astro
of its own:

```astro
---
import Screen from '@kit/base/Screen.astro';
import Text from '@kit/base/Text.astro';
---
<Screen title="Hero, wide type" width={1440} height={900} group="hero">
  <Text size={16}>...</Text>
</Screen>
```

- One file per variation: `hero-a.astro`, `hero-b.astro`, `hero-c.astro`. The `group`
  prop puts them side by side on the board.
- Anything written twice becomes a part in `.designbook/parts/`, imported as
  `@board/parts/Name.astro`, so a set of options shares one file and differs in one prop.
- Use the colours and fonts above. An experiment nobody could ship is not an
  experiment, it is a drawing.
- Never change the live project to try something. That is what this folder is for.
- When a variation wins, then it is built in the project, in the files listed above.
<!-- canvas:generated end -->
