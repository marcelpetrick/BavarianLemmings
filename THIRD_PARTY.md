# Third-party material

Every asset and every piece of code that is not written by us is listed here, with its licence and
its source (docs/vision.md X-03). Assets we generate ourselves are not listed; their generator is
named in the commit that adds them.

| Item | Used in | Author | Licence | Source URL | Evidence of licence |
| --- | --- | --- | --- | --- | --- |
| espeak-ng 1.52.0 (speech synthesiser, run offline by `scripts/generate-voices.sh`; not shipped) | Voice lines in `public/audio/voices/{en,bar}/*.wav` (vision A-06), sped up by `scripts/pitch-wav.mjs` | espeak-ng contributors | GPL-3.0-or-later (the tool); the generated WAVs are ours, GPL-3.0-or-later | <https://github.com/espeak-ng/espeak-ng> | Licence file `COPYING` in the repository; GPL-3.0-or-later, compatible with this project. No recording of the original game is used. |

## Public-domain melodies

Music arrangements are ours (vision A-04, A-05). The melodies they are based on are listed here with
the evidence that they are in the public domain.

| Melody | Used in | Composer, year | Evidence of public domain |
| --- | --- | --- | --- |
| "Galop infernal" (cancan) from *Orphée aux enfers*, main theme only; the 8-bar bridge is our own | `src/audio/music.ts`, song `classic-galop` | Jacques Offenbach (1819 to 1880), premiered 1858 | Composer died 1880, more than 70 years ago; work published 1858. <https://en.wikipedia.org/wiki/Orpheus_in_the_Underworld>, <https://en.wikipedia.org/wiki/Jacques_Offenbach> (checked 2026-10-11) |
| "London Bridge Is Falling Down"; the running-eighths variation is our own | `src/audio/music.ts`, song `classic-london-bridge` | Traditional, anonymous; modern tune first recorded 1879 (A. H. Rosewig, *Illustrated National Songs and Games*) | Anonymous traditional nursery rhyme; tune in print since 1879, earlier form 1718. <https://en.wikipedia.org/wiki/London_Bridge_Is_Falling_Down> (checked 2026-10-11) |
| "Ode to Joy" theme from Symphony No. 9, finale | `src/audio/music.ts`, song `classic-ode` | Ludwig van Beethoven (1770 to 1827), premiered 1824 | Composer died 1827; work published 1826. <https://en.wikipedia.org/wiki/Symphony_No._9_(Beethoven)> (checked 2026-10-11) |
| "O du lieber Augustin" | `src/audio/music.ts`, song `bavarian-augustin` (Ländler arrangement) | Traditional Viennese song, author unknown (sometimes attributed to Marx Augustin, died 1685); first published about 1800 | Anonymous; in print since about 1800, so any copyright has long expired. <https://en.wikipedia.org/wiki/O_du_lieber_Augustin> (checked 2026-10-11) |
| "Hupfauf" Zwiefacher | `src/audio/music.ts`, song `bavarian-zwiefacher` | Our own composition (BavarianLemmings, 2026), not based on an existing melody | Ours, GPL-3.0-or-later like the rest of the project |
| "Almauftrieb" march | `src/audio/music.ts`, song `bavarian-march` | Our own composition (BavarianLemmings, 2026), not based on an existing melody | Ours, GPL-3.0-or-later. We did not use Scherzer's "Bayerischer Defiliermarsch" (public domain, Scherzer died 1864) because we could not check its melody against a public-domain score |
