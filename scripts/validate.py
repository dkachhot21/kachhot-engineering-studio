#!/usr/bin/env python3
"""Static CI validation suite for Kachhot Engineering Studio (KES).

Checks:
- Required core files exist and are non-empty
- Single <h1> outside <dialog> elements
- No duplicate id attributes
- Zero inline event handlers (on*="...")
- <meta name="color-scheme" content="light dark"> present
- Every form control with an id has a matching <label for="...">
- Every local CSS/JS/image asset referenced in index.html & data.js exists
"""

from collections import Counter
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ERRORS = []


def fail(msg):
    ERRORS.append(msg)
    print(f"FAIL: {msg}")


def check_file_exists(rel_path):
    full = os.path.join(ROOT, rel_path)
    if not os.path.isfile(full) or os.path.getsize(full) == 0:
        fail(f"Missing or empty file: {rel_path}")
        return False
    return True


def main():
    required = [
        "index.html",
        "README.md",
        "assets/css/tokens.css",
        "assets/css/layout.css",
        "assets/css/components.css",
        "assets/js/site-config.js",
        "assets/js/data.js",
        "assets/js/app.js",
    ]
    for path in required:
        check_file_exists(path)

    index_path = os.path.join(ROOT, "index.html")
    if not os.path.isfile(index_path):
        sys.exit(1)

    with open(index_path, encoding="utf-8") as f:
        html = f.read()

    # Color-scheme meta tag for system-default + FOUC-free light/dark toggle
    if not re.search(r'<meta\s+name="color-scheme"\s+content="light dark"', html):
        fail('Missing <meta name="color-scheme" content="light dark"> in index.html')

    # Single main-document <h1> (dialogs may each contain their own <h1>)
    outside_dialogs = re.sub(r"<dialog\b[\s\S]*?</dialog>", "", html, flags=re.I)
    h1_count = len(re.findall(r"<h1\b", outside_dialogs, flags=re.I))
    if h1_count != 1:
        fail(f"Expected exactly 1 main-document <h1>, found {h1_count}")

    # Unique IDs
    ids = re.findall(r'\bid="([^"]+)"', html)
    dups = [k for k, v in Counter(ids).items() if v > 1]
    if dups:
        fail(f"Duplicate id attributes found: {dups}")

    # No inline event handlers (CSP hygiene)
    handlers = re.findall(r'\bon[a-z]+\s*=\s*"[^"]*"', html, flags=re.I)
    if handlers:
        fail(f"Inline event handlers found: {handlers}")

    # Every visible form control with an id has an associated <label for="...">
    for m in re.finditer(r'<(input|select|textarea)\b[^>]*\bid="([^"]+)"[^>]*>', html, flags=re.I):
        full_tag, tag, cid = m.group(0), m.group(1), m.group(2)
        if 'type="hidden"' in full_tag.lower():
            continue
        if f'for="{cid}"' not in html:
            fail(f"Missing <label for=\"{cid}\"> for <{tag}>")

    # Every <img> has alt, width, and height
    for m in re.finditer(r"<img\b[^>]*>", html, flags=re.I):
        tag = m.group(0)
        for attr in ("alt", "width", "height"):
            if f'{attr}="' not in tag:
                fail(f"<img> missing {attr}: {tag[:80]}")

    # Local href/src asset references exist (strip optional ?v= cache-buster)
    for m in re.finditer(r'(?:src|href)="(assets/[^"]+)"', html):
        check_file_exists(m.group(1).split("?", 1)[0])

    # Image references inside data.js exist
    data_path = os.path.join(ROOT, "assets/js/data.js")
    if os.path.isfile(data_path):
        with open(data_path, encoding="utf-8") as f:
            data_js = f.read()
        for img_path in sorted(set(re.findall(r"assets/images/[a-zA-Z0-9._-]+", data_js))):
            check_file_exists(img_path)

    # Check simplified enquiry form has the exact 5 user-facing controls
    expected_names = {"name", "email", "company", "region", "details"}
    form_match = re.search(r'<form\b[^>]*id="rfq-form"[\s\S]*?</form>', html, flags=re.I)
    if not form_match:
        fail("Missing #rfq-form in index.html")
    else:
        form_html = form_match.group(0)
        hidden_controls = {"website", "_honey", "_captcha", "_template", "_subject", "_next"}
        found_names = set(re.findall(r'\bname="([^"]+)"', form_html)) - hidden_controls
        if found_names != expected_names:
            fail(f"Form fields mismatch: expected {sorted(expected_names)}, got {sorted(found_names)}")

    if ERRORS:
        print(f"\nValidation failed with {len(ERRORS)} issue(s).")
        sys.exit(1)

    print("PASS: All static HTML, accessibility, form, theme, and asset checks passed.")


if __name__ == "__main__":
    main()
