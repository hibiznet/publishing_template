#!/usr/bin/env python3
"""Generate static publishing viewer pages from images.

Usage:
  python tools/generate_from_images.py --input ./raw-images --output . --title "고객사 시스템 데모"

This script creates:
  - pages/*.html
  - assets/images/*
  - config.js
"""
import argparse
import json
import re
import shutil
from pathlib import Path
from html import escape

try:
    from PIL import Image
except ImportError:
    Image = None

IMAGE_EXTS = {'.png', '.jpg', '.jpeg', '.webp', '.gif'}


def slugify(value: str, index: int) -> str:
    value = Path(value).stem.lower()
    value = re.sub(r'[^a-z0-9가-힣_-]+', '-', value).strip('-')
    return value or f'page-{index:03d}'


def get_size(path: Path):
    if Image is None:
        return 1440, 900
    with Image.open(path) as img:
        return img.size


def page_html(title: str, image_name: str, width: int, height: int) -> str:
    return f'''<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)}</title>
  <link rel="stylesheet" href="../assets/css/screen.css">
</head>
<body class="screen-page">
  <div class="screen-wrap">
    <img class="screen-image" src="../assets/images/{escape(image_name)}" alt="{escape(title)}" width="{width}" height="{height}">
  </div>
</body>
</html>
'''


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', required=True, help='Folder containing screenshots')
    parser.add_argument('--output', default='.', help='Template root folder')
    parser.add_argument('--title', default='고객사 시스템 화면 퍼블리싱 샘플')
    parser.add_argument('--subtitle', default='좌측 메뉴에서 화면을 선택하면 우측에 표시됩니다.')
    args = parser.parse_args()

    src = Path(args.input)
    out = Path(args.output)
    pages_dir = out / 'pages'
    images_dir = out / 'assets' / 'images'
    pages_dir.mkdir(parents=True, exist_ok=True)
    images_dir.mkdir(parents=True, exist_ok=True)

    images = sorted([p for p in src.iterdir() if p.suffix.lower() in IMAGE_EXTS], key=lambda p: p.name)
    pages = []

    for index, image in enumerate(images, 1):
        slug = slugify(image.name, index)
        ext = '.jpg' if image.suffix.lower() == '.jpeg' else image.suffix.lower()
        image_name = f'{index:02d}-{slug}{ext}'
        page_name = f'{index:02d}-{slug}.html'
        shutil.copy2(image, images_dir / image_name)
        width, height = get_size(image)
        title = f'{index:02d}. {image.stem}'
        (pages_dir / page_name).write_text(page_html(title, image_name, width, height), encoding='utf-8')
        pages.append({
            'title': title,
            'file': f'pages/{page_name}',
            'group': '화면',
            'width': width,
            'height': height,
        })

    config = f"window.PUBLISHING_VIEWER_CONFIG = {json.dumps({
        'projectTitle': args.title,
        'projectSubtitle': args.subtitle,
        'defaultMode': 'desktop',
        'modes': {
            'desktop': {'label': 'PC', 'width': 1440, 'height': 900},
            'tablet': {'label': 'Tablet', 'width': 820, 'height': 1180},
            'mobile': {'label': 'Mobile', 'width': 390, 'height': 844},
            'fit': {'label': '맞춤'},
            'original': {'label': '원본'},
        },
        'pages': pages,
    }, ensure_ascii=False, indent=2)};\n"
    (out / 'config.js').write_text(config, encoding='utf-8')
    print(f'Generated {len(pages)} pages in {out}')


if __name__ == '__main__':
    main()
