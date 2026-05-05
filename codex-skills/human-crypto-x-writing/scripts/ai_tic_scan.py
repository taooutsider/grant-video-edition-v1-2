#!/usr/bin/env python3
"""Scan draft copy for common AI writing tics."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path


PHRASES = [
    "not just",
    "the difference between",
    "noise and signal",
    "read that again",
    "that is what strength looks like",
    "most people",
    "the reality is",
    "here is why",
    "let's break it down",
    "in today's fast-paced",
    "as the ecosystem evolves",
    "ever-changing landscape",
    "game-changer",
    "seamless",
    "delve",
    "leverage",
    "unlock",
    "unleash",
    "supercharge",
    "revolutionize",
    "next level",
    "powerful tool",
    "important to note",
    "it's worth noting",
    "worth noting",
    "notably",
    "interestingly",
    "importantly",
    "at the end of the day",
    "one thing is clear",
    "keep an eye on",
    "in conclusion",
    "to sum up",
    "despite these challenges",
    "what most people miss",
    "navigating the landscape",
    "pave the way",
    "harness the power",
    "push the boundaries",
    "cutting-edge",
    "transformative",
    "groundbreaking",
    "robust",
    "paradigm",
    "synergy",
    "tapestry",
    "journey",
    "epitome",
    "pinnacle",
    "foster",
    "orchestrate",
]

REGEX_PATTERNS = [
    ("not_x_but_y", re.compile(r"\bnot\b.{0,80}\bbut\b", re.IGNORECASE | re.DOTALL)),
    ("this_isnt_x_its_y", re.compile(r"\bthis (?:is not|isn't)\b.{0,80}\b(?:it is|it's)\b", re.IGNORECASE | re.DOTALL)),
    ("question_answer_pair", re.compile(r"^[^?\n]{4,120}\?\s*\n(?:answer|simple|easy|yes|no|because|start)", re.IGNORECASE | re.MULTILINE)),
    ("false_from_to_range", re.compile(r"\bfrom\b\s+\w.{0,80}\bto\b\s+\w", re.IGNORECASE)),
    ("bold_first_bullet", re.compile(r"^\s*[-*]\s+\*\*[^*]+\*\*:", re.MULTILINE)),
]

UNICODE_CHARS = {
    "\u2014": "em_dash",
    "\u2013": "en_dash",
    "\u2192": "unicode_arrow",
    "\u201c": "left_smart_quote",
    "\u201d": "right_smart_quote",
    "\u2018": "left_smart_apostrophe",
    "\u2019": "right_smart_apostrophe",
    "\u2026": "ellipsis_char",
}


def scan(text: str) -> list[str]:
    findings: list[str] = []
    lower = text.lower()
    for phrase in PHRASES:
        if phrase in lower:
            findings.append(f"phrase: {phrase}")
    for char, name in UNICODE_CHARS.items():
        if char in text:
            findings.append(f"unicode: {name}")
    for name, pattern in REGEX_PATTERNS:
        if pattern.search(text):
            findings.append(f"pattern: {name}")
    short_fragment_count = sum(1 for line in text.splitlines() if 1 <= len(line.strip().split()) <= 3)
    if short_fragment_count >= 5:
        findings.append(f"structure: excessive_short_fragments ({short_fragment_count})")
    return findings


def main() -> int:
    parser = argparse.ArgumentParser(description="Scan copy for AI writing tics")
    parser.add_argument("path", nargs="?", help="Text file to scan. Reads stdin if omitted.")
    args = parser.parse_args()

    if args.path:
        text = Path(args.path).read_text(encoding="utf-8")
    else:
        text = sys.stdin.read()

    findings = scan(text)
    if findings:
        print("AI-tic scan failed:")
        for finding in findings:
            print(f"- {finding}")
        return 1
    print("AI-tic scan passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
