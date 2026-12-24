"""
Lists, for every real character of the set (used or left out), its Simplified form and whether
the two forms are the same.

Source of the Simplified forms: OpenCC's Traditional-to-Simplified character table
TSCharacters.txt (https://github.com/BYVoid/OpenCC, commit 6ec93bf4, file
data/dictionary/TSCharacters.txt, Apache License 2.0). The table is not stored here.
A character that is not in the table, or that maps only to itself, counts as the same form.
Limit [Unverified, confidence 85%]: OpenCC lists standard Traditional-Simplified pairs, not every
variant. For example 玨 is not in the table, although Simplified Chinese normally writes 珏.

The status column says how the character is used: test, practice (practice only), or the
not_selected_* reason from excluded.csv.

Usage: python3 real_forms.py <path to TSCharacters.txt>
Output: real_forms.csv next to this script, one row per real character, in item ID order.
"""
import csv
import os
import sys


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    t2s = {}
    with open(sys.argv[1], encoding='utf-8') as fh:
        for line in fh:
            parts = line.rstrip('\n').split('\t')
            if len(parts) == 2:
                t2s[parts[0]] = parts[1].split(' ')

    def read(name):
        with open(os.path.join(here, name), encoding='utf-8-sig') as fh:
            return list(csv.DictReader(fh))

    rows = [(r['item_id'], r['char'], r['role']) for r in read('items.csv') if r['lexicality'] == 'real']
    rows += [(r['item_id'], r['char'], r['reason']) for r in read('excluded.csv') if r['item_id'].startswith('R')]
    rows.sort()
    assert len(rows) == 120, len(rows)

    with open(os.path.join(here, 'real_forms.csv'), 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh, lineterminator='\n')
        w.writerow(['item_id', 'char', 'simplified', 'same_form', 'status'])
        for item_id, char, status in rows:
            simp = [s for s in t2s.get(char, [char]) if s != char]
            # Some entries list the character itself plus a rare variant (e.g. 蹔 -> 蹔 𫏐).
            same = not simp or char in t2s.get(char, [char])
            w.writerow([item_id, char, '/'.join(t2s.get(char, [char])), 'yes' if same else 'no', status])
    print(len(rows), 'rows')


if __name__ == '__main__':
    main()
