from pathlib import Path
from urllib.parse import unquote
import json
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "results"


def load_run(name):
    with (RESULTS / name / "summary.json").open(encoding="utf-8") as source:
        report = json.load(source)
    ids = [row["id"] for row in report["rows"]]
    failed = sorted(row["id"] for row in report["rows"] if not row["pass"])
    counts = report["counts"]
    assert len(ids) == len(set(ids)) == counts["expected"] == counts["executed"], name
    assert len(failed) == counts["failed"], name
    assert len(ids) - len(failed) == counts["passed"], name
    assert counts["networkErrors"] == counts["wrongHeader"] == 0, name
    assert all(row["studentId"] == "23120262" for row in report["wireRequests"]), name
    return report, failed


def check_results():
    original, fail = load_run("upstream")
    rerun, rerun_fail = load_run("upstream-recheck")
    reference, reference_fail = load_run("reference")
    green, green_fail = load_run("ci-green")
    red, red_fail = load_run("ci-red")
    data, data_fail = load_run("data")
    assert original["counts"]["executed"] == 120
    assert fail == rerun_fail and not reference_fail and not green_fail and red_fail == ["A01"]
    assert len(data["rows"]) == 3 and not data_fail
    full_runs = original, rerun, reference, green, red
    assert len({run["sutSha"] for run in full_runs}) == 1
    assert len({tuple(row["id"] for row in run["rows"]) for run in full_runs}) == 1
    print("Execution reconciliation:", len(original["rows"]), "cases,", len(fail), "upstream failures")
    print("CI reference:", green["counts"]["passed"], "passed; red demo:", red_fail)


def check_markdown():
    files = [
        *ROOT.glob("*.md"),
        *ROOT.glob(".agents/**/*.md"),
        *ROOT.glob("ai-audit/**/*.md"),
        *ROOT.glob("bugs/**/*.md"),
        *ROOT.glob("docs/**/*.md"),
        *ROOT.glob("evidence/**/*.md"),
        *ROOT.glob("reports/**/*.md"),
        RESULTS / "README.md",
    ]
    forbidden = [
        "student-review",
        "chờ sinh viên",
        "cần sinh viên",
        "Student pending",
        "Audit dự thảo",
        "AI Critique dự thảo",
        "Bản nháp do Codex",
        "Bản rà soát trước PDF",
        "Ô vàng dành cho sinh viên",
    ]
    for path in files:
        content = path.read_text(encoding="utf-8")
        lowered = content.lower()
        for term in forbidden:
            assert term.lower() not in lowered, (path.name, term)
        plain = re.sub(r"(?ms)^~~~.*?^~~~$|^\x60\x60\x60.*?^\x60\x60\x60$", "", content)
        for target in re.findall(r"\]\((<[^>]+>|[^)]+)\)", plain):
            local = unquote(target.strip("<>").split("#", 1)[0])
            if local and "://" not in local:
                assert (path.parent / local).exists(), (path.name, target)
    critique = (ROOT / "ai-audit/AI-Critique.md").read_text(encoding="utf-8")
    paragraphs = [p.strip() for p in critique.split("\n\n") if p.strip() and not p.strip().startswith("#")]
    words = len(" ".join(paragraphs).split())
    assert 200 <= words <= 300, words
    print("Markdown links & hygiene valid;", words, "words in AI Critique body")


def check_files():
    required_audit = [
        ROOT / "ai-audit/AI-LOG.md",
        ROOT / "ai-audit/AI-Audit-Report.md",
        ROOT / "ai-audit/AI-Critique.md",
        ROOT / "ai-audit/[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.md",
        ROOT / "ai-audit/[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.md",
        ROOT / "ai-audit/[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.md",
        ROOT / "ai-audit/signature.png",
    ]
    for f in required_audit:
        assert f.exists(), f"Missing {f}"
    required_pdfs = [
        ROOT / "23120262_Report.pdf",
        ROOT / "ai-audit/AI-Audit-Report.pdf",
        ROOT / "ai-audit/AI-Critique.pdf",
        ROOT / "ai-audit/[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.pdf",
        ROOT / "ai-audit/[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.pdf",
        ROOT / "ai-audit/[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.pdf",
    ]
    for pdf in required_pdfs:
        assert pdf.exists() and pdf.read_bytes()[:5] == b"%PDF-", f"Missing or invalid PDF {pdf}"
    assert not (ROOT / "ai-audit/student-review.md").exists(), "student-review.md must be removed"
    images = [
        *sorted((ROOT / "evidence/bugs").glob("*.png")),
        *sorted((ROOT / "evidence/github-issues").glob("*.png")),
        *sorted((ROOT / "evidence/ci").glob("*.png")),
        *sorted((ROOT / "evidence/postman").glob("*.png")),
        ROOT / "docs/generator/api-test-generator-diagram.png",
    ]
    assert (ROOT / "docs/generator/api-test-generator-diagram.html").exists(), "Missing generator HTML diagram"
    assert (ROOT / "docs/generator/diagram.mmd").exists(), "Missing generator Mermaid diagram"
    assert len(images) >= 21, len(images)
    for image in images:
        assert image.read_bytes().startswith(b"\x89PNG\r\n\x1a\n"), image
    workbook = ROOT / "test-cases/23120262_HW06_Test_Cases.xlsx"
    with zipfile.ZipFile(workbook) as book:
        assert book.testzip() is None
        assert b"Test Cases" in book.read("xl/workbook.xml")
    print(len(images), "PNG files, 6 PDFs, 7 ai-audit MD/PNG files, and workbook archive validated")


if __name__ == "__main__":
    check_results()
    check_markdown()
    check_files()
