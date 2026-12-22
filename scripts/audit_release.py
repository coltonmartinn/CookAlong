#!/usr/bin/env python3
"""Scan publishable files and reachable Git blobs without printing secret values.

This pattern scan is a release aid, not a complete credential/privacy audit.
Ignored recordings and local configuration are deliberately not published.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATTERNS = {
    "private key": re.compile(rb"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----"),
    "Google API key": re.compile(rb"AIza[0-9A-Za-z_-]{35}"),
    "GitHub token": re.compile(rb"(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})"),
    "OpenAI-style key": re.compile(rb"sk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{40,}"),
    "AWS access ID": re.compile(rb"(?:AKIA|ASIA)[A-Z0-9]{16}"),
    "service account key": re.compile(rb'"type"\s*:\s*"service_account"'),
    "credential in URL": re.compile(rb"https?://[^\s/:]{2,}:[^\s/@]{4,}@"),
}
PRIVATE = re.compile(r"(^|/)(?:\.chef\.env|\.chef-credentials\.json|credentials\.json|id_rsa|id_ed25519)$|^(?:runs|captures|feedback|media/source|media/exports)/")


def git(*arguments):
    return subprocess.check_output(["git", "-C", str(ROOT), *arguments])


def audit():
    findings = []
    files = [p.decode() for p in git("ls-files", "--cached", "--others", "--exclude-standard", "-z").split(b"\0") if p]
    for name in files:
        path = ROOT / name
        if not path.is_file():
            continue
        if PRIVATE.search(name):
            findings.append({"scope": "working tree", "path": name, "kind": "private runtime path"})
        content = path.read_bytes()
        for kind, pattern in PATTERNS.items():
            if pattern.search(content):
                findings.append({"scope": "working tree", "path": name, "kind": kind})
        if len(content) > 20 * 1024 * 1024:
            findings.append({"scope": "working tree", "path": name, "kind": "file exceeds 20 MiB; use release attachment"})
    objects = git("rev-list", "--objects", "--all").decode().splitlines()
    scanned = 0
    process = subprocess.Popen(["git", "-C", str(ROOT), "cat-file", "--batch"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    try:
        for line in objects:
            oid, _, name = line.partition(" ")
            process.stdin.write((oid + "\n").encode()); process.stdin.flush()
            header = process.stdout.readline().decode().split()
            size = int(header[2])
            content = process.stdout.read(size)
            process.stdout.read(1)
            if header[1] != "blob":
                continue
            scanned += 1
            if PRIVATE.search(name):
                findings.append({"scope": "Git history", "object": oid, "path": name, "kind": "private runtime path"})
            for kind, pattern in PATTERNS.items():
                if pattern.search(content):
                    findings.append({"scope": "Git history", "object": oid, "path": name, "kind": kind})
    finally:
        process.stdin.close(); process.wait(timeout=10)
    return {"working_tree_files_scanned": len(files), "reachable_history_blobs_scanned": scanned,
            "patterns": list(PATTERNS), "findings": findings,
            "limitation": "Pattern-based scan only. Does not identify every credential, personal image, copyright issue, or private detail."}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    result = audit()
    serialized = json.dumps(result, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(serialized)
    print(serialized)
    raise SystemExit(bool(result["findings"]))
