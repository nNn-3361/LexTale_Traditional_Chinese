# Pilot item set v2

The team's own item set, made with the pseudo-character maker
(`stimuli/tools/pseudo-character-maker/`). It replaces `pilot-draft-v1`.

| Type | Items | IDs |
| --- | --- | --- |
| Real characters (test) | 90 | R001-R089 with gaps (see "Selection of 60 real characters"), R091-R120 (see "Second real batch") |
| Real characters (practice only) | 2 | R064, R081 |
| Pseudo-characters | 42 | P006-P128, with gaps (see below) |

All images are 400 x 400 transparent PNGs rendered in Noto Serif TC by the maker.

## Files

- `items.csv`: one row per item, in the maker's CSV format, plus four columns:
  - `source_file`, `source_item_id`: the team's export file and the item ID in it
    (the team exported several batches, and each batch restarts its IDs at 001).
  - `review_status`: `pending` for every item.
  - `role`: `test`, or `practice` for an item used only as a practice item (never as a test item).
- `images/`: one PNG per item, named by `item_id`.
- `excluded.csv`: items left out, with the reason: pseudo-characters `exists_in_unicode` or
  `team_review`, real characters `not_selected_*` (see below). The `char` column is filled for
  real characters.
- `real_forms.csv`: every real character (120: the team's 90, used or left out, and the second batch of 30), its Simplified form,
  whether the two forms are the same, and how it is used. Written by `real_forms.py`.
- `merge_team_csvs.py`: the script that merged the team's batch exports into `items.csv`
  and copied the images. Usage:
  `python3 merge_team_csvs.py <team folder> <this folder> <batch 2 folder> <batch 3 folder> <batch 4 folder> <batch 5 folder> <batch 6 folder> <batch 7 folder> <real batch 2 folder>`,
  where the team folder has `real words/` and `fake words/` with the exported CSVs and the
  renamed PNGs, each later batch folder (`pseudo-characters 2` to `pseudo-characters 7`) has
  one `items.csv` and its PNGs, and the real batch 2 folder (`real characters 2`) has the maker's
  export of the second real batch.
- `items.csv` has the maker's `weight_a` and `weight_b` columns (stroke thickness). They are
  empty for items made before the maker had this setting.

## How the batch exports were matched to the images [Unverified, confidence 85%; the team must confirm]

The team renamed the PNGs to one running number (R001-R090, P001-P065), but the batch CSVs
kept their own IDs. The script's mapping was worked out from the file modification times
(each batch's PNGs share one time) and by looking at every image:

- Real R001-R060: `real words/items_1.csv`, same IDs.
- Real R061-R090: `real words/items_2.csv`, matched by the character shown in each image.
- Pseudo: 71 rows in six batches for 65 images. Later batches hold items that replace earlier
  ones, so six rows are not in `items.csv`:
  - `items_5.csv` replaces `items_1.csv` P008 (脹+辛, now P008 胖+鋅), `items_1.csv` P014
    (祕+晴, now P014, a remake of the same pair) and `items_3.csv` P003 (易+意, now P039 易+煮).
  - `items_6.csv` replaces `items_1.csv` P015 (見+沁, now P015 打+紀), `items_1.csv` P027
    (晴+佔, now P027 趕+項) and `items_1.csv` P031 (干+頁, which formed the real character 頇;
    now P031 靚+蛀).

The full mapping is in the `source_file` and `source_item_id` columns.

## Pseudo-characters that already exist in Unicode (removed)

On 2026-11-18 the team decided to leave out every pseudo-character whose shape is already an
encoded Unicode character, however rare. 30 of the 65 were removed, leaving 35. The script
does this (the `EXCLUDED` list); the team's original images are not changed. Removed IDs are
not reused, so the remaining pseudo-characters keep their IDs and the numbering has gaps.

How they were found: each image's two components were read by eye, and the structure (for
example ⿰月辛) was looked up in cjkvi-ids (https://github.com/cjkvi/cjkvi-ids), allowing
common component variants (for example 王/𤣩, 糹/糸). `excluded.csv` lists each removed item
with the existing character and its code point. Limits [Unverified, confidence 80%]:

- A misread component gives a wrong result either way.
- cjkvi-ids only covers encoded characters. A shape can also be a variant listed in the MOE
  Dictionary of Chinese Character Variants (https://dict.variants.moe.edu.tw/) without being
  encoded, so the remaining items still need the manual check below.

## Removed after team review

On 2026-11-18 the team reviewed the remaining 35 and removed 15 more (the script's
`TEAM_REMOVED` list): P003, P004, P010, P017, P018, P022, P023, P026, P029, P040, P041, P042,
P046, P047, P049. 20 pseudo-characters remain.

On 2026-11-18 a second review removed 13 more: P038, P044, P066, P067, P069, P070, P074, P075,
P076, P077, P080, P085, P089 (also in `TEAM_REMOVED`). The team also deleted their PNGs from
the team's source folders; their CSV rows are kept, because the script reads them.

On 2026-12-08 a third review removed 3 more: P014 (祕+晴), P104 (氣+錦) and P111 (待+僋)
(also in `TEAM_REMOVED`, reason `team_review` in `excluded.csv`). 42 pseudo-characters remain.

## Second batch (2026-11-18)

The team made 15 new pseudo-characters (folder `pseudo-characters 2`). Their file reuses the
IDs P008-P027, so the script gives them new IDs P066-P080 in file order (`source_item_id`
keeps the team's ID). They were checked in the same way as above. Six already exist in
Unicode and were left out (in `excluded.csv`):

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P068 | P011 | ⿰齒真 | 齻 U+9F7B |
| P071 | P017 | ⿰足刂 | 𧿀 U+27FC0 |
| P072 | P018 | ⿺辶亥 | 𨒨 U+284A8 |
| P073 | P019 | ⿺辶占 | 迠 U+8FE0 |
| P078 | P025 | ⿰言敫 | 譤 U+8B64 |
| P079 | P026 | ⿰皀攵 | 𢼖 U+22F16 (⿰皀攴) |

The other nine were added: P066, P067, P069, P070, P074, P075, P076, P077, P080.

## Third batch (2026-11-18)

The team made 11 more (folder `pseudo-characters 3`, team IDs P001-P016 with gaps). They get
new IDs P081-P091 in file order. Three already exist in Unicode and were left out:

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P082 | P002 | ⿰阝力 | 阞 U+961E |
| P086 | P008 | ⿸耂占 | 𦒻 U+264BB |
| P087 | P009 | ⿰金屋 | 𫒷 U+2B4B7 |

P081 (語+湖) looks like 䚴 (⿰言月, U+46B4) but has one extra slanted stroke inside 月. The
team confirmed the stroke is meant, so P081 is kept.

The other eight were added: P081, P083, P084, P085, P088, P089, P090, P091.
After the second team review (above), 24 pseudo-characters remain in total.

## Fourth batch (2026-11-19)

The team made 17 more (folder `pseudo-characters 4`, team IDs P001-P031 with gaps). They get
new IDs P092-P108 in file order. Seven already exist in Unicode and were left out:

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P096 | P010 | ⿰酉攵 | 𨠃 U+28803 (⿰酉攴) |
| P097 | P017 | ⿰口東 | 㖦 U+35A6 |
| P098 | P018 | ⿰牛曼 | 𤛔 U+246D4 |
| P101 | P022 | ⿰𧾷力 | 𧾼 U+27FBC |
| P102 | P023 | ⿰耳里 | 𦕸 U+26578 |
| P105 | P026 | ⿰言旱 | 䛞 U+46DE |
| P107 | P030 | ⿹𢦏目 | 𥅰 U+25170 |

The other ten were added: P092, P093, P094, P095, P099, P100, P103, P104, P106, P108.
34 pseudo-characters remain in total.

## Fifth batch (2026-11-19)

The team made 6 more (folder `pseudo-characters 5`, team IDs P002-P007). They get new IDs
P109-P114 in file order. One already exists in Unicode and was left out:

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P109 | P002 | ⿰骨舌 | 䯏 U+4BCF |

The other five were added: P110, P111, P112, P113, P114. 39 pseudo-characters remain in total.

## Sixth batch (2026-11-24)

The team made 10 more (folder `pseudo-characters 6`, team IDs P001-P022 with gaps). They get
new IDs P115-P124 in file order. Six already exist in Unicode and were left out:

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P115 | P001 | ⿰虫賣 | 𧔖 U+27516 |
| P116 | P009 | ⿰米弁 | 𥹇 U+25E47 |
| P117 | P013 | ⿰金封 | 𨩥 U+28A65 |
| P118 | P014 | ⿰糸來 | 䋱 U+42F1 |
| P121 | P019 | ⿰口密 | 嘧 U+5627 |
| P123 | P021 | ⿰氵通 | 𣻢 U+23EE2 |

The other four were added: P119 (⿰貝肙), P120 (⿰亻羔), P122 (⿰禾背), P124 (⿱自皿).
43 pseudo-characters remain in total.

## Seventh batch (2026-11-24)

The team made 5 more (folder `pseudo-characters 7`, team IDs P001-P006 with a gap). They get
new IDs P125-P129 in file order. Three already exist in Unicode and were left out:

| New ID | Team ID | Shape | Existing character |
| --- | --- | --- | --- |
| P126 | P002 | ⿱列心 | 㤠 U+3920 |
| P127 | P003 | ⿰月賣 | 𦢌 U+2688C |
| P129 | P006 | ⿺走鳥 | 𧽪 U+27F6A |

The other two were added: P125 (⿰歹其), P128 (⿰忄而). 45 pseudo-characters remain in total.

## Corpus frequency of the real characters (2026-12-03)

`real_frequency.csv` gives, for each real item, its count in the Ministry of Education /
National Academy for Educational Research character frequency tables of the 常用語詞調查 for
2012-2015 (民國101-104年), pooled over the four years (7,539,150 characters), the frequency per
million, the LEXTALE_CH frequency band, and the count per year. `real_frequency.py` writes it:
`python3 real_frequency.py <moe csv folder>`, with the CSV folder
`教育部2011-2015常用字頻、詞頻表/2011-2015/csv/` of https://github.com/irvin/moe-common-phrases-of-zhtw
(commit `08977555`). The same source was used by the earlier draft set. Only the counts of our real characters are stored here.
These counts come from the Ministry of Education tables and are not covered by the CC BY 4.0
license of the item set (see License in the main README). The pilot and analysis pages read the band and per-million columns from this file.

The team chose the real characters without recording a frequency target, so this only describes
the set afterwards. Before the selection of 60 (next section), compared with the 90 real characters of LEXTALE_CH's pilot pool
(Chan & Chang, 2018, Table 1, frequencies from Da, 2004):

| Band (per million) | This set | LEXTALE_CH pilot pool |
| --- | --- | --- |
| > 100 | 6 | 2 |
| 20-100 | 6 | 8 |
| 10-20 | 8 | 17 |
| 5-10 | 9 | 14 |
| 1-5 | 22 | 23 |
| < 1 | 39 | 26 |

Our set has more characters below 1 per million. One occurrence in this corpus is already
0.13 per million, because it is much smaller than Da (2004) (about 193 million characters),
so the lowest band is measured less precisely.

Eight real items do not occur in the corpus at all: R062 鯇, R063 氖, R080 嬡, R082 騂,
R085 蹔, R086 皷, R087 萻, R090 閿. Two of them look like variant forms of common characters
(蹔 of 暫, 皷 of 鼓) [Unverified, confidence 85%; check the MOE Dictionary of Chinese Character
Variants, https://dict.variants.moe.edu.tw/]. Native speakers may reject such items as "not a
real character". The team should check these eight first; the pilot data (percent "real"
among native speakers) will also show it.

## Selection of 60 real characters (2026-12-24)

The test uses exactly 60 real characters, so the 90 were cut down to 60 test items and 2 practice
items; the other 28 are left out (`excluded.csv`, images removed; they are still in the git
history). The selection was made with an AI assistant at the user's request and must be checked by
a person before it is merged.

Why the form matters: in the pilot, Traditional and Simplified readers take both this test and
LEXTALE_CH, and we expect Traditional readers to do better on this test. A character written the
same way in both scripts does not separate the two groups, so characters whose Traditional form
differs from the Simplified form are preferred.

How the Simplified forms were found: OpenCC's Traditional-to-Simplified character table
(`real_forms.py`, source in the script). Of the 90 characters, 30 have a different Simplified
form and 60 are the same in both scripts [Unverified, confidence 85%: OpenCC does not list every
variant]. Not every shared-form character could be left out: 60 are needed and only 30 differ.

Criteria, in order:

1. Leave out the 8 characters that do not occur in the MOE corpus (R062 鯇, R063 氖, R080 嬡,
   R082 騂, R085 蹔, R086 皷, R087 萻, R090 閿; see the previous section). Native speakers, the
   difficulty baseline, may not know them. Reason `not_selected_zero_frequency`.
2. Keep every remaining character with a different Simplified form (26).
3. Fill the other 34 places with shared-form characters, keeping a spread of difficulty: all
   shared-form characters at 5 per million or more (16, including 的, 是, 要 as easy anchors for
   learners), then 11 of the 18 at 1-5 per million and 7 of the 22 below 1 per million.
4. Among the shared-form characters at 1-5 per million, leave out the 7 that are mostly used in
   personal or place names (苡, 翊, 歆, 葳, 枋, 鑫, 懿) [Unverified, confidence 75%; a judgement,
   not a corpus measure]. 5 of them are `not_selected_name_character`; 鑫 and 懿 are kept as the
   two practice items (below).
5. Among the shared-form characters below 1 per million, keep those that appear in common words or
   idioms (燠 in 燠熱, 揠 in 揠苗助長, 窿 in 窟窿, 豢 in 豢養, 蹩 in 蹩腳, 蒻 in 蒟蒻), plus 玨
   (Simplified Chinese normally writes 珏, although OpenCC lists no pair [Unverified, confidence
   70%]). The other 15 are `not_selected_shared_form`: R045 玳, R046 峪, R048 荏, R049 巽,
   R052 篁, R057 犍, R058 稗, R060 蘅, R061 毽, R067 掂, R069 蚺, R071 哏, R072 蒿, R083 酢,
   R088 孖.

Result (60 test items, by frequency band and form):

| Band (per million) | Different form | Shared form | Total |
| --- | --- | --- | --- |
| > 100 | 2 | 4 | 6 |
| 20-100 | 2 | 4 | 6 |
| 10-20 | 2 | 6 | 8 |
| 5-10 | 7 | 2 | 9 |
| 1-5 | 4 | 11 | 15 |
| < 1 | 9 | 7 | 16 |
| All | 26 | 34 | 60 |

Shared-form characters kept (34): 恐 稚 淑 慨 萎 倘 茄 埔 灼 絮 侏 烽 寮 茁 芋 燠 霆 馥 咄 弩 俸 坷
揠 幌 窿 茴 豢 蹩 玨 要 的 是 蒻 恬.

Practice items: the pilot page shows 2 real and 2 pseudo practice items before the test. With
exactly 60 real items in the bank, practice items would have to come from the 60 and be left out of
that run's test (58 real tested). So R064 懿 and R081 鑫 are kept with `role = practice`: they are
always the 2 real practice items and never test items (`planRun` in `web/src/beta/bank.ts`).
Practice pseudo items still come from the 12 pseudo items not drawn in a run.

## Second real batch (2026-12-24)

At the user's request, 30 new real characters were added as R091-R120, so the pilot again has 90
real test items (plus the 2 practice items), like LEXTALE_CH's pilot pool of 90. Each pilot run
draws 60 of the 90 real and 30 of the 42 pseudo items at random, and the final 60 are to be chosen
from the pilot data. The characters were chosen by an AI assistant with the criteria below and
must be checked by a person.

R091-R120: 釣 罷 頃 窺 飢 楓 詠 莖 紡 樁 馴 紳 箏 棗 啞 貯 詫 鋤 絹 窪 莢 狽 殞 紈 慍 蟄 猙 芻 澗 蒔

Criteria:

- Frequency (MOE 2012-2015 tables, as above): at least 2 occurrences. The number per band was set
  so that the 60 selected items plus these 30 follow LEXTALE_CH's pilot pool of 90 (Chan & Chang,
  2018, Table 1): 20-100: 2, 10-20: 8, 5-10: 5, 1-5: 7, below 1: 8. Within a band, characters near
  the middle of the band (in log frequency) were preferred to characters at its edges.
- Stroke count (complexity): kTotalStrokes (Traditional value) from the Unihan database, version
  18.0 (https://github.com/unicode-org/unicodetools, `unicodetools/data/ucd/18.0.0/Unihan/`).
  The 30 have a mean of 12.5 strokes (SD 2.1, range 9-17); the 60 selected items have 12.6
  (SD 3.5, range 7-19). Band means are close as well.
- Structure (cjkvi-ids, https://github.com/cjkvi/cjkvi-ids, commit 86b4d161): only left-right (⿰)
  and top-bottom (⿱) characters, 20 and 10, the same 2:1 ratio as the 60 selected items (41 and 19).
- Form: every one of the 30 has a Traditional form that differs from its Simplified form
  (Unihan kSimplifiedVariant); pairs that differ only slightly (for example 柵/栅) were avoided.
- In Big5 (Unihan kBigFive): level 1 (common characters) for bands of 1 per million and above;
  level 1 or 2 below 1 per million (殞, 蟄 and 蒔 are level 2).
- Not in the team's 90 and not one of the 60 LEXTALE_CH real items (their Traditional forms).
- Left out by hand: chemical elements, characters mostly used as surnames or place names, variant
  forms, and characters whose Simplified form is also a common, different Traditional character
  (for example 繫/系) [Unverified, confidence 75%; a judgement, not a measure].

Band counts of the 90 test items (60 + 30) and of LEXTALE_CH's pilot pool:

| Band (per million) | Our 90 | LEXTALE_CH pilot pool |
| --- | --- | --- |
| > 100 | 6 | 2 |
| 20-100 | 8 | 8 |
| 10-20 | 16 | 17 |
| 5-10 | 14 | 14 |
| 1-5 | 22 | 23 |
| < 1 | 24 | 26 |

Of the 90 test items, 56 have a Traditional form that differs from the Simplified form and 34 are
the same in both scripts.

The images were rendered with the pseudo-character maker in this repository (Noto Serif TC,
400 x 400, white background, the same settings as the team's real items), by an automated browser
(headless Chromium on Linux). Rendering the team's R001-R003 and R064 the same way gives the same
glyph position and size (ink box within 1 px), but anti-aliased edge pixels differ slightly from
the team's images, probably because the team rendered on macOS [Unverified, confidence 70%]. The
team may re-export these 30 on their own computer for identical rendering.

## Review before the pilot [TBD]

Every item must be checked by a person (see the maker's README). Items to look at first,
found while merging (component readings are from the images and may be wrong):

- P021 (魄+棵, 白+果) is drawn so that its left part looks like 目, which would make it the
  encoded character 𥇬. Kept because 白+果 is not encoded; the team should decide.
- P009 (住 over 灬) looks close to 焦.
- P094 (族+談, 言 with the right part of 族) differs from the real character 誒 only in the top
  of its right part.
- P114 (盤+愛, 般 over 夂) looks close to the real character 媻 (般 over 女).
- The 60 real characters were chosen on 2026-12-24 (see above); check the choice before merging.
