#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from datetime import date
from pathlib import Path
from urllib.parse import urlparse


def is_official_url(value: str) -> bool:
    try:
        host = (urlparse(value).hostname or '').lower()
    except Exception:
        return False
    return host == 'worldaic.com.cn' or host.endswith('.worldaic.com.cn')


def main(src: Path, out: Path, index_url: str):
    records = json.loads(src.read_text('utf-8'))
    if not isinstance(records, dict):
        raise SystemExit('official-forums.json must contain an object')
    for key, record in records.items():
        if not isinstance(record, dict):
            raise SystemExit(f'{key}: record must be an object')
        url = str(record.get('official_url', '')).strip()
        if not url or not is_official_url(url):
            raise SystemExit(f'{key}: official_url must be on worldaic.com.cn')
        if not record.get('verified_at'):
            raise SystemExit(f'{key}: verified_at is required')
    meta = {
        'indexUrl': index_url,
        'verifiedCount': len(records),
        'verifiedAt': str(date.today()),
        'policy': 'Only verifiable WAIC official per-forum URLs and fields are accepted. No generated descriptions.'
    }
    out.write_text(
        '// Generated from data/official-forums.json after strict validation.\n'
        f'window.WAIC_OFFICIAL_FORUM_META = {json.dumps(meta, ensure_ascii=False, separators=(",", ":"))};\n'
        f'window.WAIC_OFFICIAL_FORUMS = {json.dumps(records, ensure_ascii=False, separators=(",", ":"))};\n',
        'utf-8'
    )
    print(f'Wrote {len(records)} official forum records to {out}')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--input', type=Path, default=Path('data/official-forums.json'))
    p.add_argument('--output', type=Path, default=Path('data/official-forums.js'))
    p.add_argument('--index-url', default='https://www.worldaic.com.cn/forum')
    a = p.parse_args()
    main(a.input, a.output, a.index_url)
