#!/usr/bin/env python3
"""Local Spring 2027 staff walkthrough.

Binds 127.0.0.1 only. Serves the dashboard assets, Director media, and the private
instruments. Does not write a roster, send mail, or call Google.

Synthetic student sign-in works only against this process:
  synthetic.student / walkthrough
  synthetic.two / walkthrough
  synthetic.three / walkthrough
"""

from __future__ import annotations

import json
import re
import threading
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = Path("/Users/dalen/Dbrain/private/hokulani-spring-2027/staff-instruments")
PROGRESS = Path("/Users/dalen/Dbrain/private/hokulani-spring-2027/walkthrough-progress.json")
PROGRESS_LOCK = threading.Lock()
SOURCES = PRIVATE / "sources"
KEYS_PATH = PRIVATE / "keys.json"
MEDIA = Path("/Users/dalen/Hokulani-Internship-Pilot")
HOST = "127.0.0.1"
PORT = int(__import__("os").environ.get("WALKTHROUGH_PORT", "8765"))
ACCOUNTS = {
    "synthetic.student": "walkthrough",
    "synthetic.two": "walkthrough",
    "synthetic.three": "walkthrough",
}
TITLES = {
    "03": "College Application & Resume Building",
    "04": "Personal Statement",
    "05": "Interviews for Internship, Scholarship, or Work",
    "07": "Ways to Pay for College",
    "08": "Explore STEM Interests & Career Card Sort",
    "12": "What Does a Scientist Look Like?",
    "14": "STEM Pre-requisite & Course Planning",
    "15": "STEM Career Development at College",
    "16": "Campus Student Service Program",
    "17": "Early College and Dual Enrollment Program",
}
FILES = {
    "03": "03.pdf",
    "04": "04.pdf",
    "05": "05.pdf",
    "07": "07.docx",
    "08": "08.pdf",
    "12": "12.pdf",
    "14": "14.pdf",
    "15": "15.docx",
    "16": "16.pdf",
    "17": "17.docx",
}
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
NUM = re.compile(r"^(\d+)\.\s+(.+)")
OPT = re.compile(r"^[a-z]\.\s+(.+)")
TRUE_FALSE = re.compile(r"^true or false[:?]", re.I)


def as_pdf_questions(path: Path) -> list[dict]:
    import fitz

    questions = []
    current = None
    for page in fitz.open(path):
        for line in map(str.strip, page.get_text().splitlines()):
            if not line or line in ("Mentoring", "College Transition"):
                continue
            stem = NUM.fullmatch(line)
            if stem:
                number, text = stem.groups()
                current = {"id": number, "prompt": text, "choices": [], "struck": False}
                questions.append(current)
            elif current and (option := OPT.fullmatch(line)):
                current["choices"].append(option.group(1))
            elif current:
                if current["choices"]:
                    current["choices"][-1] += " " + line
                else:
                    current["prompt"] += " " + line
    return questions


def as_word_questions(path: Path) -> list[dict]:
    with ZipFile(path) as word:
        root = ET.fromstring(word.read("word/document.xml"))
    questions = []
    current = None
    live = 0
    for paragraph in root.iter(W + "p"):
        num = paragraph.find(f"{W}pPr/{W}numPr")
        if num is None:
            continue
        level = num.find(W + "ilvl").get(W + "val")
        words = "".join(node.text or "" for node in paragraph.iter(W + "t")).strip()
        if level == "0":
            struck = any(
                run.find(f"{W}rPr/{W}strike") is not None
                and "".join(node.text or "" for node in run.iter(W + "t")).strip()
                for run in paragraph.iter(W + "r")
            )
            if struck:
                current = {"id": "struck", "prompt": words, "choices": [], "struck": True}
            else:
                live += 1
                current = {"id": str(live), "prompt": words, "choices": [], "struck": False}
            questions.append(current)
        elif current and words:
            current["choices"].append(words)
    return questions


def normalize_questions(path: Path) -> list[dict]:
    questions = as_pdf_questions(path) if path.suffix == ".pdf" else as_word_questions(path)
    for question in questions:
        if question["struck"]:
            continue
        if not question["choices"] and TRUE_FALSE.match(question["prompt"]):
            question["choices"] = ["True", "False"]
    return questions


def load_keys() -> dict:
    if not KEYS_PATH.is_file():
        return {}
    return json.loads(KEYS_PATH.read_text())


def mark_index(mark: str, choices: list[str]) -> int | None:
    text = str(mark or "").strip()
    if text.lower() in ("true", "false"):
        for index, choice in enumerate(choices):
            if choice.strip().lower() == text.lower():
                return index
        return None
    if len(text) == 1 and text.lower() in "abcd":
        index = ord(text.lower()) - ord("a")
        return index if 0 <= index < len(choices) else None
    return None


def instruments() -> dict[str, dict]:
    keys = load_keys()
    built = {}
    for number, filename in FILES.items():
        path = SOURCES / filename
        record = keys.get(number) or {}
        reason = record.get("reason") or "Key file is missing."
        live = record.get("live") or "blocked"
        questions = normalize_questions(path) if path.is_file() else []
        live_questions = [question for question in questions if not question["struck"]]
        marks = record.get("marks")
        usable = isinstance(marks, list) and len(marks) == len(live_questions)
        indexes = []
        if usable:
            for mark, question in zip(marks, live_questions):
                index = mark_index(mark, question["choices"])
                if index is None:
                    usable = False
                    break
                indexes.append(index)
        if not path.is_file():
            reason = "Source file is not in the private instruments folder."
            live = "blocked"
            usable = False
        built[number] = {
            "lesson": number,
            "title": TITLES[number],
            "source": filename if path.is_file() else "",
            "questions": questions,
            "indexes": indexes if usable else [],
            "walkthroughScoring": usable,
            "liveScoring": live if usable or marks is None else "blocked",
            "liveReason": reason,
        }
        if marks and not usable:
            built[number]["liveScoring"] = "blocked"
            built[number]["liveReason"] = "The transcribed marks do not line up with the source file. Walkthrough scoring is off."
    return built


INSTRUMENTS = {}


def public_instrument(number: str) -> dict | None:
    row = INSTRUMENTS.get(number)
    if not row:
        return None
    return {
        "lesson": row["lesson"],
        "title": row["title"],
        "source": row["source"],
        "questions": [
            {
                "id": question["id"],
                "prompt": question["prompt"],
                "choices": question["choices"],
                "struck": question["struck"],
            }
            for question in row["questions"]
        ],
        "walkthroughScoring": row["walkthroughScoring"],
        "liveScoring": "ready" if row["liveScoring"] == "ready" else "blocked",
        "liveReason": row["liveReason"],
    }


def score_instrument(number: str, answers: dict) -> dict:
    row = INSTRUMENTS.get(number)
    if not row or not row["walkthroughScoring"]:
        reason = row["liveReason"] if row else "That lesson has no staff instrument."
        return {"scored": False, "reason": reason, "liveScoring": "blocked"}
    correct = 0
    live_questions = [question for question in row["questions"] if not question["struck"]]
    for question, expected in zip(live_questions, row["indexes"]):
        try:
            picked = int(answers.get(question["id"]))
        except (TypeError, ValueError):
            picked = -1
        if picked == expected:
            correct += 1
    return {
        "scored": True,
        "correct": correct,
        "total": len(live_questions),
        "formId": "staff-" + number,
        "liveScoring": "ready" if row["liveScoring"] == "ready" else "blocked",
        "liveReason": row["liveReason"],
    }


STAMP = re.compile(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.000Z$")
SEED_ROWS = (
    ("synthetic.student", "03", "PRE", "2026-12-01T18:00:00.000Z"),
    ("synthetic.student", "05", "PRE", "2026-12-02T18:00:00.000Z"),
    ("synthetic.two", "03", "PRE", "2026-12-03T18:00:00.000Z"),
)


def clean_attempt(row: object) -> dict | None:
    if not isinstance(row, dict):
        return None
    username = str(row.get("username") or "")
    lesson = str(row.get("lesson") or "")
    phase = str(row.get("phase") or "")
    if username not in ACCOUNTS or lesson not in FILES or phase not in ("PRE", "POST"):
        return None
    try:
        correct = int(row.get("correct"))
        total = int(row.get("total"))
    except (TypeError, ValueError):
        return None
    at = str(row.get("at") or "")
    if correct < 0 or total <= 0 or correct > total or not STAMP.fullmatch(at):
        return None
    return {"username": username, "lesson": lesson, "phase": phase, "correct": correct, "total": total, "at": at}


def seed_attempts() -> list[dict]:
    rows = []
    for username, lesson, phase, at in SEED_ROWS:
        instrument = INSTRUMENTS.get(lesson) or {}
        live = [question for question in instrument.get("questions", []) if not question.get("struck")]
        total = len(live)
        correct = 0
        if instrument.get("walkthroughScoring"):
            scored = score_instrument(lesson, {question["id"]: 0 for question in live})
            if scored.get("scored"):
                correct = int(scored["correct"])
                total = int(scored["total"])
        if total <= 0:
            continue
        rows.append({"username": username, "lesson": lesson, "phase": phase, "correct": correct, "total": total, "at": at})
    return rows


def save_progress(data: dict) -> None:
    PROGRESS.parent.mkdir(parents=True, exist_ok=True)
    payload = {"attempts": [row for row in data.get("attempts", []) if clean_attempt(row)]}
    tmp = PROGRESS.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, indent=2) + "\n")
    tmp.replace(PROGRESS)


def load_progress_unlocked() -> dict:
    if not PROGRESS.is_file():
        data = {"attempts": seed_attempts()}
        save_progress(data)
        return data
    try:
        raw = json.loads(PROGRESS.read_text())
    except (OSError, json.JSONDecodeError):
        data = {"attempts": seed_attempts()}
        save_progress(data)
        return data
    attempts = [clean_attempt(row) for row in (raw.get("attempts") or [])]
    return {"attempts": [row for row in attempts if row]}


def load_progress() -> dict:
    with PROGRESS_LOCK:
        return load_progress_unlocked()


def record_attempt(username: str, lesson: str, phase: str, correct: int, total: int) -> bool:
    row = clean_attempt({
        "username": username,
        "lesson": lesson,
        "phase": phase,
        "correct": correct,
        "total": total,
        "at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"),
    })
    if not row:
        return False
    with PROGRESS_LOCK:
        current = load_progress_unlocked()
        kept = [
            item for item in current["attempts"]
            if not (item["username"] == row["username"] and item["lesson"] == row["lesson"] and item["phase"] == row["phase"])
        ]
        kept.append(row)
        save_progress({"attempts": kept})
    return True


def reset_progress() -> dict:
    with PROGRESS_LOCK:
        data = {"attempts": seed_attempts()}
        save_progress(data)
        return data


DENIED_PARTS = {"node_modules", "admin-src", "scripts"}
DENIED_SUFFIXES = {".map", ".md", ".py", ".ts", ".tsx", ".command"}
ASSET_PREFIXES = ("admin-v2/", "lessons/", "images/")


def repo_asset_allowed(rel: str) -> bool:
    """Dashboard files only. Dot paths, source, and project metadata stay unserved."""
    if not rel or rel[0] in {"/", chr(92)} or chr(92) in rel:
        return False
    parts = tuple(Path(rel).parts)
    if not parts:
        return False
    if any(part in {"", ".", ".."} or part.startswith(".") for part in parts):
        return False
    if any(part in DENIED_PARTS for part in parts):
        return False
    lower = parts[-1].lower()
    suffix = Path(lower).suffix
    if suffix in DENIED_SUFFIXES or lower.endswith(".command"):
        return False
    if lower.startswith("package") and lower.endswith(".json"):
        return False
    if lower.startswith("tsconfig"):
        return False
    if rel == "index.html":
        return True
    return rel.startswith(ASSET_PREFIXES)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args) -> None:
        # Do not log request bodies or query that could include answers.
        if args and str(args[0]).startswith(("GET /staff-private/source", "POST /staff-private/score")):
            print("staff-private request")
            return
        super().log_message(fmt, *args)

    def _send(self, code: int, body: bytes, content_type: str) -> None:
        self.send_response(code)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _json(self, code: int, payload: dict) -> None:
        self._send(code, json.dumps(payload).encode(), "application/json; charset=utf-8")

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > 100_000:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode())
        except json.JSONDecodeError:
            return {}
        return data if isinstance(data, dict) else {}

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        if path == "/staff-private/mode":
            self._json(200, {"walkthrough": True})
            return
        if path == "/staff-private/catalog":
            catalog = []
            for number in FILES:
                row = INSTRUMENTS.get(number) or {}
                catalog.append({
                    "lesson": number,
                    "title": TITLES[number],
                    "sourceMounted": bool(row.get("source")),
                    "items": len([q for q in row.get("questions", []) if not q.get("struck")]),
                    "walkthroughScoring": bool(row.get("walkthroughScoring")),
                    "liveScoring": "ready" if row.get("liveScoring") == "ready" else "blocked",
                    "liveReason": row.get("liveReason") or "",
                })
            self._json(200, {"instruments": catalog})
            return
        if path in ("/favicon.ico", "/lesson-quiz/favicon.ico"):
            self.send_response(204)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if path == "/staff-private/progress":
            username = (parse_qs(parsed.query).get("username") or [""])[0]
            attempts = load_progress()["attempts"]
            if username:
                attempts = [row for row in attempts if row["username"] == username]
            self._json(200, {"attempts": attempts})
            return
        if path == "/staff-private/instrument":
            lesson = (parse_qs(parsed.query).get("lesson") or [""])[0]
            payload = public_instrument(lesson)
            if not payload:
                self._json(404, {"error": "no instrument"})
                return
            self._json(200, payload)
            return
        if path.startswith("/staff-private/source/"):
            name = Path(path.split("/")[-1]).name
            file_path = SOURCES / name
            allowed = set(FILES.values())
            if name not in allowed or not file_path.is_file():
                self._send(404, b"missing", "text/plain")
                return
            kind = "application/pdf" if name.endswith(".pdf") else "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            self._send(200, file_path.read_bytes(), kind)
            return
        if path.startswith("/director-media/"):
            name = Path(path.split("/")[-1]).name
            file_path = MEDIA / name
            if not file_path.is_file() or file_path.suffix.lower() not in {".mp4", ".vtt", ".md"}:
                self._send(404, b"missing", "text/plain")
                return
            kind = {".mp4": "video/mp4", ".vtt": "text/vtt; charset=utf-8", ".md": "text/plain; charset=utf-8"}[file_path.suffix.lower()]
            self._send(200, file_path.read_bytes(), kind)
            return
        if path == "/lesson-quiz" or path.startswith("/lesson-quiz/"):
            path = path[len("/lesson-quiz"):] or "/"
        rel = path.lstrip("/") or "index.html"
        if rel.endswith("/"):
            rel += "index.html"
        if not repo_asset_allowed(rel):
            self._send(404, b"missing", "text/plain")
            return
        file_path = (ROOT / rel).resolve()
        try:
            file_path.relative_to(ROOT)
        except ValueError:
            self._send(403, b"no", "text/plain")
            return
        if not file_path.is_file():
            self._send(404, b"missing", "text/plain")
            return
        suffix = file_path.suffix.lower()
        types = {
            ".html": "text/html; charset=utf-8",
            ".js": "text/javascript; charset=utf-8",
            ".mjs": "text/javascript; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".json": "application/json; charset=utf-8",
            ".svg": "image/svg+xml",
            ".png": "image/png",
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
            ".gif": "image/gif",
            ".webp": "image/webp",
            ".mp4": "video/mp4",
            ".webm": "video/webm",
            ".vtt": "text/vtt; charset=utf-8",
            ".woff": "font/woff",
            ".woff2": "font/woff2",
        }
        self._send(200, file_path.read_bytes(), types.get(suffix, "application/octet-stream"))

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/staff-private/login":
            data = self._read_json()
            username = str(data.get("username") or "").strip()
            password = str(data.get("password") or "")
            expected = ACCOUNTS.get(username)
            if expected is None:
                self._json(404, {"ok": False})
                return
            if password != expected:
                self._json(401, {"ok": False})
                return
            self._json(200, {"ok": True, "username": username})
            return
        if parsed.path == "/staff-private/score":
            data = self._read_json()
            lesson = str(data.get("lesson") or "")
            answers = data.get("answers") if isinstance(data.get("answers"), dict) else {}
            scored = score_instrument(lesson, answers)
            recorded = False
            if scored.get("scored"):
                recorded = record_attempt(
                    str(data.get("username") or ""),
                    lesson,
                    str(data.get("phase") or ""),
                    int(scored["correct"]),
                    int(scored["total"]),
                )
            scored["recorded"] = recorded
            self._json(200, scored)
            return
        if parsed.path == "/staff-private/reset":
            self._json(200, reset_progress())
            return
        self._json(404, {"ok": False})


def main() -> None:
    global INSTRUMENTS
    INSTRUMENTS = instruments()
    stored = load_progress()
    print(f"Walkthrough records: {len(stored['attempts'])}")
    print(f"Student: http://{HOST}:{PORT}/lesson-quiz/index.html")
    print(f"Instructor: http://{HOST}:{PORT}/lesson-quiz/admin-v2/index.html")
    print("Student synthetic sign-in: synthetic.student, synthetic.two, or synthetic.three, password walkthrough")
    print("No roster writes. Ctrl-C stops the server.")
    for number in FILES:
        row = INSTRUMENTS[number]
        items = len([q for q in row["questions"] if not q["struck"]])
        print(
            f"instrument {number} items={items} walkthrough={'yes' if row['walkthroughScoring'] else 'no'} live={row['liveScoring']}"
        )
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()


if __name__ == "__main__":
    main()
