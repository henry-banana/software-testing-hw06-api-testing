"""Build and verify the HW06 Moodle submission ZIP archive."""

import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
LIMIT = 20 * 1024 ** 2

REQUIRED_PDFS = [
    "23120262_Report.pdf",
    "ai-audit/AI-Audit-Report.pdf",
    "ai-audit/AI-Critique.pdf",
    "ai-audit/[AI-03] - FIT@HCMUS - AI Disclosure Form_Vn.pdf",
    "ai-audit/[AI-04] - FIT@HCMUS - AI Reflective Statement_Vn.pdf",
    "ai-audit/[AI-05] - FIT@HCMUS - AI Privacy Checklist_Vn.pdf",
]

ROOT_FILES = (
    ".node-version",
    "23120262_Report.md",
    "23120262_Report.pdf",
    "README.md",
    "git-commit-log.txt",
    "package-lock.json",
    "package.json",
)

FOLDERS = (
    ".agents/skills/api-test-generator",
    ".github/workflows",
    "ai-audit",
    "bugs",
    "data",
    "docs",
    "evidence",
    "postman",
    "reports",
    "results",
    "scripts",
    "test-cases",
)

EXCLUDED_PATHS = {
    "docs/generator/api-test-generator.workflow.json",
    "scripts/export-pdfs.py",
    "scripts/package-submission.py",
    "scripts/build-review.mjs",
    "scripts/build-workbook.py",
    "scripts/evidence-view.mjs",
}


def collect():
    files = {name: ROOT / name for name in ROOT_FILES}
    for folder in FOLDERS:
        for source in (ROOT / folder).rglob("*"):
            if source.is_file() and "__pycache__" not in source.parts:
                rel = source.relative_to(ROOT).as_posix()
                if rel not in EXCLUDED_PATHS:
                    files[rel] = source
    missing = [name for name, source in files.items() if not source.is_file()]
    if missing:
        raise FileNotFoundError(f"Missing files for submission ZIP: {missing}")
    for pdf in REQUIRED_PDFS:
        if pdf not in files or files[pdf].read_bytes()[:5] != b"%PDF-":
            raise RuntimeError(f"Missing or invalid PDF: {pdf}")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output",
        type=Path,
        default=ROOT.parent / "23120262_HW06_AI_API_100.zip",
    )
    args = parser.parse_args()
    files = collect()
    if args.output.exists():
        args.output.unlink()
    with ZipFile(args.output, "w", ZIP_DEFLATED, compresslevel=6) as archive:
        for name, source in sorted(files.items()):
            archive.write(source, name)
    with ZipFile(args.output) as archive:
        corrupt = archive.testzip()
        if corrupt:
            raise RuntimeError(f"Corrupt ZIP entry: {corrupt}")
        names = set(archive.namelist())
        for forbidden in ["TASKS.md", "REFERENCES.md", *EXCLUDED_PATHS]:
            assert forbidden not in names, f"Unexpected internal file in ZIP: {forbidden}"
        for required in [
            *REQUIRED_PDFS,
            "README.md",
            "git-commit-log.txt",
            "postman/hw06-eshop.postman_collection.json",
            "results/upstream/newman.html",
            "test-cases/23120262_HW06_Test_Cases.xlsx",
            "docs/generator/api-test-generator-diagram.png",
            "docs/generator/api-test-generator-diagram.html",
            "docs/generator/diagram.mmd",
        ]:
            assert required in names, f"Missing from ZIP: {required}"
        entry_count = len(archive.infolist())
    size = args.output.stat().st_size
    assert size <= LIMIT, f"ZIP size {size} exceeds 20 MiB Moodle limit"
    print(f"Packaged {args.output} ({entry_count} entries, {size:,} bytes, <= 20 MiB limit)")


if __name__ == "__main__":
    main()
