"""
Looks up the corpus frequency of every real character in items.csv.

Source: the Ministry of Education / National Academy for Educational Research
character frequency tables of the 常用語詞調查 for 2012-2015 (民國101-104年),
pooled over the four years, as mirrored in
https://github.com/irvin/moe-common-phrases-of-zhtw (commit 08977555, folder
教育部2011-2015常用字頻、詞頻表/2011-2015/csv/). The tables themselves are not
stored here: they are not openly licensed (see the README).

Bands are the per-million bands of LEXTALE_CH (Chan & Chang, 2018, Table 1).

Usage: python3 real_frequency.py <moe csv folder>
Output: real_frequency.csv next to this script, one row per real item.
"""
import argparse
import csv
import glob
import os
import re

# band label, lower bound (inclusive), upper bound (exclusive), per million
BANDS = [(">100", 100, 1e12), ("20-100", 20, 100), ("10-20", 10, 20), ("5-10", 5, 10), ("1-5", 1, 5), ("<1", 0, 1)]


def band_of(pm):
    for name, lo, hi in BANDS:
        if lo <= pm < hi:
            return name


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("moe_dir")
    args = ap.parse_args()
    here = os.path.dirname(os.path.abspath(__file__))

    counts, totals = {}, {}
    files = sorted(glob.glob(os.path.join(args.moe_dir, "*字頻表-附錄*.csv")))
    assert len(files) == 4, files
    for f in files:
        year = re.search(r"民國(\d+)年", os.path.basename(f)).group(1)
        with open(f, encoding="utf-8-sig", newline="") as fh:
            rows = csv.reader(fh)
            next(rows)
            t = 0
            for row in rows:
                if len(row) < 3 or not row[1].strip():
                    continue
                n = int(row[2].replace(",", "").strip())
                counts.setdefault(row[1].strip(), {})[year] = counts.get(row[1].strip(), {}).get(year, 0) + n
                t += n
            totals[year] = t
    total = sum(totals.values())
    years = sorted(totals)

    with open(os.path.join(here, "items.csv"), encoding="utf-8-sig", newline="") as fh:
        items = [r for r in csv.DictReader(fh) if r["lexicality"] == "real"]

    out = []
    for r in items:
        c = counts.get(r["char"], {})
        n = sum(c.values())
        pm = n / total * 1e6
        out.append({
            "item_id": r["item_id"],
            "char": r["char"],
            "corpus_count": n,
            "per_million": round(pm, 3),
            "freq_band": band_of(pm),
            **{f"count_{y}": c.get(y, 0) for y in years},
        })
    path = os.path.join(here, "real_frequency.csv")
    with open(path, "w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(out[0]))
        w.writeheader()
        w.writerows(out)
    print(f"corpus tokens {total}; wrote {len(out)} rows to {path}")


if __name__ == "__main__":
    main()
