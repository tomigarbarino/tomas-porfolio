"""List benchmark prompts or summarize manually verified generative-search observations."""
import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path

DIRECTORY = Path(__file__).resolve().parents[1] / 'docs' / 'seo' / 'ai-discovery'
FIELDS = ('mentions_identity', 'identification_correct', 'homonym_confusion',
          'canonical_citation', 'canonical_link', 'recommends_identity')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--prompts', action='store_true', help='Print the fixed prompts and categories.')
    parser.add_argument('--records', type=Path, default=DIRECTORY / '2026-11-27.json')
    args = parser.parse_args()
    queries = {item['id']: item for item in json.loads((DIRECTORY / 'queries.json').read_text(encoding='utf-8'))}
    if args.prompts:
        for query in queries.values():
            print(f"{query['id']}\t{query['category']}\t{query['query']}")
        return

    records = json.loads(args.records.read_text(encoding='utf-8'))
    totals = defaultdict(Counter)
    seen = set()
    for row in records:
        group = queries[row['query_id']]['category']
        key = (row['date'], row['platform'], row['mode'], row['query_id'])
        if key in seen:
            parser.error(f'Duplicate observation: {key!r}')
        seen.add(key)
        if row['status'] not in ('complete', 'blocked', 'not_observed'):
            parser.error(f'Invalid status for {key!r}')
        tally = totals[(row['platform'], group)]
        tally[row['status']] += 1
        if row['status'] != 'complete':
            continue
        if row['web_search'] not in ('on', 'off', 'unknown'):
            parser.error(f'Invalid web-search state for {key!r}')
        for field in FIELDS:
            value = row.get(field) if field == 'recommends_identity' else row[field]
            if value is not None and type(value) is not bool:
                parser.error(f'Invalid {field} for {key!r}')
            if value is not None:
                tally[field + '_observed'] += 1
                tally[field] += int(value)
    for (platform, category), tally in sorted(totals.items()):
        measurements = ' '.join(f"{field}={tally[field]}/{tally[field + '_observed']}"
                                for field in FIELDS if tally[field + '_observed'])
        print(f"{platform} | {category} | complete={tally['complete']} blocked={tally['blocked']} {measurements}")


if __name__ == '__main__':
    main()
