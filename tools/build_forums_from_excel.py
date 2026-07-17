#!/usr/bin/env python3
from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path
from openpyxl import load_workbook


def split_bilingual(value):
    lines = [str(x).strip() for x in str(value or '').splitlines() if str(x).strip()]
    return (lines[0] if lines else '', ' '.join(lines[1:]) if len(lines) > 1 else '')


def build(src: Path, out_js: Path, out_json: Path):
    wb = load_workbook(src, read_only=True, data_only=True)
    ws = wb['完整175']
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        event_id, track, name_raw, date, time_raw, location_raw, venue = row[:7]
        if not event_id:
            continue
        name_cn, name_en = split_bilingual(name_raw)
        location_cn, location_en = split_bilingual(location_raw)
        first_time_line = str(time_raw or '').splitlines()[0]
        match = re.search(r'(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})', first_time_line)
        if not match:
            raise ValueError(f'Cannot parse time for row {event_id}: {time_raw!r}')
        rows.append({
            'id': int(event_id),
            'track': str(track or '').strip(),
            'name_cn': name_cn,
            'name_en': name_en,
            'date': str(date or '').strip(),
            'time_start': match.group(1),
            'time_end': match.group(2),
            'time_raw': first_time_line.strip(),
            'location_cn': location_cn,
            'location_en': location_en,
            'venue': str(venue or '').strip(),
        })
    if len(rows) != 175:
        raise ValueError(f'Expected 175 rows, found {len(rows)}')
    meta = {
        'label': '项目内置 Excel 日程表',
        'filename': src.name,
        'sheet': '完整175',
        'rows': len(rows),
        'sha256': hashlib.sha256(src.read_bytes()).hexdigest(),
        'dataPolicy': '只使用源表字段；官方详情仅在可核验官方来源存在时展示。',
    }
    out_json.write_text(json.dumps(rows, ensure_ascii=False, indent=2), 'utf-8')
    out_js.write_text(
        '// Generated from the Excel workbook stored next to this file.\n'
        f'window.WAIC_FORUM_SOURCE = {json.dumps(meta, ensure_ascii=False, separators=(",", ":"))};\n'
        f'window.WAIC_FORUMS = {json.dumps(rows, ensure_ascii=False, separators=(",", ":"))};\n',
        'utf-8'
    )


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('xlsx', type=Path)
    parser.add_argument('--js', type=Path, default=Path('data/forums.js'))
    parser.add_argument('--json', type=Path, default=Path('data/forums.json'))
    args = parser.parse_args()
    build(args.xlsx, args.js, args.json)
