#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

ALLOWED_FIELDS = {
    'official_url', 'description', 'organizer', 'organizers', 'speakers',
    'agenda', 'source_title', 'verified_at'
}


def is_official_url(value: str) -> bool:
    try:
        host = (urlparse(value).hostname or '').lower()
    except Exception:
        return False
    return host == 'worldaic.com.cn' or host.endswith('.worldaic.com.cn')


def main(events_path: Path, official_path: Path):
    events = json.loads(events_path.read_text('utf-8'))
    official = json.loads(official_path.read_text('utf-8'))
    by_id = {str(e['id']): e for e in events}
    by_title = {e['name_cn']: e for e in events}
    errors = []
    for key, record in official.items():
        event = by_id.get(str(key)) or by_title.get(str(key))
        if not event:
            errors.append(f'{key}: no matching event in forums.json')
            continue
        unknown = set(record) - ALLOWED_FIELDS
        if unknown:
            errors.append(f'{key}: unsupported fields {sorted(unknown)}')
        url = record.get('official_url', '')
        if not url or not is_official_url(url):
            errors.append(f'{key}: official_url must be on worldaic.com.cn')
        if not record.get('verified_at'):
            errors.append(f'{key}: verified_at is required')
    if errors:
        raise SystemExit('\n'.join(errors))
    print(f'OK: {len(official)} official forum records validated')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--events', type=Path, default=Path('data/forums.json'))
    p.add_argument('--official', type=Path, default=Path('data/official-forums.json'))
    a = p.parse_args()
    main(a.events, a.official)
