# LexTALE Traditional Chinese

A short, character-based lexical decision test for Traditional Chinese, developed by a research team at National Taipei University of Technology (Taipei Tech). Test takers see one character at a time and decide whether it is a real character or not. The goal is a test of a few minutes that gives Chinese language teachers and researchers a quick estimate of a person's Chinese proficiency.

> **Status (2026-12-25): pilot stage.** The pilot test page is online. Each test has 90 items (60 real characters, 30 pseudo-characters). The item set is still being revised, and validity has not been tested yet.

---

## Contents

- [About](#about)
- [Take the pilot test](#take-the-pilot-test)
- [How the test works](#how-the-test-works)
- [Pilot study design](#pilot-study-design)
- [Scoring](#scoring)
- [Repository structure](#repository-structure)
- [Research team](#research-team)
- [References](#references)
- [License](#license)

## About

LexTALE (Lemhöfer & Broersma, 2012) is a quick English proficiency test: participants decide for 60 letter strings whether each is a real English word, and the score correlates well with longer proficiency tests. Versions for other languages followed.

For Chinese, LEXTALE_CH (Chan & Chang, 2018) uses single characters: real characters and pseudo-characters. It is built on simplified characters. There is no version built for Traditional Chinese and for Taiwan and other Traditional Chinese-using contexts. This project develops one, following the design of LEXTALE_CH where that makes sense and adapting it where Traditional Chinese needs something different (frequency source, character forms).

The test is meant for learners of Chinese, for researchers who need to check participants' Chinese level, and for Chinese teachers.

## Take the pilot test

Pilot test page: https://nnn-3361.github.io/LexTale_Traditional_Chinese/

The page runs in the browser on computers, phones and tablets. Results are saved for the research team. Taking the test during the pilot helps us check the items; the score shown at the end is not yet validated.

## How the test works

- An optional set of background questions comes first (native language, script, years of studying Chinese, self-ratings, TOCFL or HSK level). It can be skipped.
- After instructions and four practice items with feedback (two real, two pseudo), 90 test items follow: 60 real characters and 30 pseudo-characters. This is the same size and real : pseudo ratio (2 : 1) as LEXTALE_CH. The original LexTALE also has twice as many words as nonwords (40 and 20), "to make the subjective proportions of words and nonwords more equal" (Lemhöfer & Broersma, 2012, Part 1).
- Each item appears after a 500 ms fixation cross, in a new random order in every run. Test takers press F for "real character" and J for "not a real character", or tap the buttons on phones and tablets.
- There is no time limit. The instructions ask for accuracy rather than speed, as in LEXTALE_CH. Reaction times are still recorded.
- Every item is shown as an image rendered in the same font (Noto Serif TC), so the way a character is displayed cannot give away the answer. Pseudo-characters are made with the team's own pseudo-character maker, and none of them exists as an encoded Unicode character.
- Real characters are chosen by the team and then described with the Ministry of Education character frequency tables (教育部 2011-2015 常用字頻、詞頻表), grouped into the frequency bands of LEXTALE_CH. Characters whose Traditional and Simplified forms differ are preferred.
- During the pilot, each run draws its 60 real and 30 pseudo items at random from a larger pool, so that every item gets data. The final test will be one fixed set of 90 items chosen from the pilot data with item analysis [TBD].

## Pilot study design

- Native speakers who read Traditional characters and native speakers who read Simplified characters each take both LEXTALE_CH and this test.
- Hypothesis: Traditional-character readers do well on this test and less well on the simplified-character LEXTALE_CH. This would show that a test built only on simplified characters is not enough for Traditional Chinese contexts.
- Native speakers also serve as the difficulty baseline: real characters that most native speakers do not know, and pseudo-characters they take for real, are dropped.
- To check validity, the team collects learners' Chinese proficiency test scores (for example TOCFL) and checks for a positive correlation with the test score.
- The number of participants is still being arranged [TBD].

## Scoring

Let H be the real items answered "real" (hits) and FA the pseudo items answered "real" (false alarms).

| Score | Formula, on the 60/30 form | Range | Source |
| --- | --- | --- | --- |
| Averaged score (main score) | (H / 60 x 100 + (30 - FA) / 30 x 100) / 2 | 0 to 100 | LexTALE: "averaging the percentages correct for these two item types" so that a yes bias and a no bias are penalized equally (Lemhöfer & Broersma, 2012, Part 1) |
| Ghent score (corrected accuracy) | H - 2 x FA | -60 to 60 | LEXTALE_CH "Corrected Accuracy", equation 2 (Chan & Chang, 2018); also the Ghent score in Wen et al. (2023) |
| Normalised Ghent score | 100 x (H - 2 x FA) / 60 | -100 to 100 | LexCHI (Wen et al., 2023, section "Introducing the normalised Ghent score") |
| d' | z(hit rate) - z(false alarm rate), log-linear correction | about -5 to 5 | Signal detection theory |

The averaged score is the main reported score, because it is the original LexTALE score. The Ghent score is also reported so results can be compared with LEXTALE_CH and LexCHI.

On a form with exactly twice as many real as pseudo items, the first three scores are linear transforms of each other:

    averaged score = 50 + (5/6) x (H - 2 x FA) = 50 + normalised Ghent / 2

So they put participants in the same order and give the same correlation with proficiency test scores. d' is different, because it is not linear in H and FA.

## Repository structure

```
web/                        Test page (pilot), item analysis page, and the page for the full system
server/                     Backend for a full system with a database (not deployed)
stimuli/                    Pseudo-character maker tool and the item set
docs/                       Project log, pilot setup, and development notes
AGENTS.md, CLAUDE.md        Rules for anyone (and any AI assistant) changing this repository
```

Notes for team members (how the pilot is hosted, the full system, open issues): [`docs/development.md`](docs/development.md).

## Research team

Research team at National Taipei University of Technology, Taiwan.

- Team members: Nelson, Ho; Michelle, Chang; Whether Yu
- Supervisor: Dr. Shawn Chang
- Department: Applied English

## References

- Lemhöfer, K., & Broersma, M. (2012). Introducing LexTALE: A quick and valid Lexical Test for Advanced Learners of English. *Behavior Research Methods, 44*(2), 325-343. https://doi.org/10.3758/s13428-011-0146-0 (open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC3356522/)
- Chan, I. L., & Chang, C. B. (2018). LEXTALE_CH: A quick, character-based proficiency test for Mandarin Chinese. In A. B. Bertolini & M. J. Kaplan (Eds.), *Proceedings of the 42nd annual Boston University Conference on Language Development* (pp. 114-130). Cascadilla Press. PDF: https://thepamlab.github.io/files/ChanChang2018_BUCLD42.pdf
  - Paper-based version with instructions and answer key, linked from the paper's Appendix B: https://osf.io/r3vs9/ [Unverified, confidence 85% that it is the file the paper describes].
- Wen, Y., Qiu, Y., Leong, C. X. R., & van Heuven, W. J. B. (2023). LexCHI: A quick lexical test for estimating language proficiency in Chinese. *Behavior Research Methods*. https://doi.org/10.3758/s13428-023-02151-z (open access: https://pmc.ncbi.nlm.nih.gov/articles/PMC10991040/). Volume and page numbers [Unverified; check the DOI page].
- Peng, D.-L., Li, Y.-P., & Yang, H. (1997). Orthographic processing in the identification of Chinese characters. In H.-C. Chen (Ed.), *Cognitive processing of Chinese and related Asian languages* (pp. 85-108). The Chinese University Press. (Source of LEXTALE_CH's pseudo-characters.)
- Da, J. (2004). Modern Chinese character frequency list. (Frequency source of LEXTALE_CH; simplified Chinese. Not used here.)
- 教育部 [Ministry of Education] / 國家教育研究院 [National Academy for Educational Research]. 2011-2015 常用字頻、詞頻表 [Character and word frequency tables, 2011-2015], from the survey of common words (《一○○至一○四年常用語詞調查報告書》, 2018, ISBN 9789860583854). https://language.moe.gov.tw/result.aspx?classify_sn=44&subclassify_sn=454. The 2012-2015 (民國101-104年) character tables are the frequency source for our real characters.
- Google. Noto Serif TC. SIL Open Font License 1.1. https://fonts.google.com/noto/specimen/Noto+Serif+TC. Used to render all stimulus images; the font file is not stored in this repository.
- OpenCC (Traditional-to-Simplified character table), Apache License 2.0. https://github.com/BYVoid/OpenCC. Used to check which real characters differ between Traditional and Simplified.
- cjkvi-ids (Ideographic Description Sequences): https://github.com/cjkvi/cjkvi-ids. Used to look up character structures.

## License

- Code: MIT License, see [`LICENSE`](LICENSE).
- Item bank and stimulus images (the item lists and images under `stimuli/sets/`): Creative Commons Attribution 4.0 International (CC BY 4.0), see [`LICENSE-CC-BY-4.0`](LICENSE-CC-BY-4.0).
- Not covered by either license: the character frequency counts in `stimuli/sets/pilot-v2/real_frequency.csv` come from the Ministry of Education frequency tables listed under References, and remain under the terms of that source. The font used for the images is under its own license (SIL Open Font License 1.1).
