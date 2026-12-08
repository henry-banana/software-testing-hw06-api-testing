import json
import subprocess
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[1]

EXPORT_JS = """
import { cases, loginEmail } from './data/cases/index.mjs';
import { technicalReview } from './data/cases/audit.mjs';

const fmt = (v) => JSON.stringify(v);
function formatInput(test) {
  const parts = [];
  if (test.pool === 'A') {
    if (Object.hasOwn(test, 'emailInput')) parts.push('email=' + fmt(test.emailInput));
    if (Object.hasOwn(test, 'passwordInput')) parts.push('password=' + fmt(test.passwordInput));
    if (test.local || test.domain) parts.push('fixture email: ' + loginEmail(test));
    if (test.passwordSuffix) parts.push('fixture có hậu tố theo ca');
    if (test.attempts !== undefined) parts.push('attempts=' + test.attempts);
    if (test.lockOffset) parts.push('lock offset=' + test.lockOffset + ' s');
  }
  if (test.pool === 'B') {
    if (Object.hasOwn(test, 'address')) parts.push('address=' + fmt(test.address));
    if (test.cart) parts.push('SKU index, quantity ' + fmt(test.cart));
    if (Object.hasOwn(test, 'overrideTotal')) parts.push('total_amount=' + test.overrideTotal);
  }
  if (test.pool === 'C') {
    parts.push('from=' + test.from, 'to=' + (Object.hasOwn(test, 'to') ? fmt(test.to) : 'missing'));
    if (test.orderInput) parts.push('path id=' + test.orderInput);
  }
  if (test.auth) parts.push('auth=' + test.auth);
  return parts.join(' | ') || 'Tài khoản fixture hợp lệ';
}

const payload = cases.map((test) => {
  const audit = test.source === 'AI' ? technicalReview(test) : { label: 'Extended', reason: test.missedReason };
  return {
    id: test.id,
    pool: test.pool,
    source: test.source === 'AI' ? 'AI' : 'Extended',
    title: test.title,
    input: formatInput(test),
    requirement: test.requirement,
    expected: test.expected,
    auditLabel: audit.label,
    auditReason: audit.reason,
    defect: test.defect ?? '',
  };
});
process.stdout.write(JSON.stringify(payload));
"""


def main():
    raw_cases = subprocess.check_output(
        ["node", "--input-type=module", "-e", EXPORT_JS],
        cwd=ROOT,
        text=True,
        encoding="utf-8",
    )
    catalog = json.loads(raw_cases)
    report = json.loads((ROOT / "results/upstream/summary.json").read_text(encoding="utf-8"))
    actuals = {row["id"]: row for row in report["rows"]}

    wb = Workbook()
    summary = wb.active
    summary.title = "Summary"
    sheet = wb.create_sheet("Test Cases")
    summary.views.sheetView[0].showGridLines = False
    sheet.views.sheetView[0].showGridLines = False

    title_font = Font(name="Arial", size=15, bold=True, color="20364C")
    header_fill = PatternFill("solid", fgColor="263D56")
    header_font = Font(name="Arial", size=10, bold=True, color="FFFFFF")
    body_font = Font(name="Arial", size=10, color="233142")
    sum_font = Font(name="Arial", size=11, color="233142")
    total_fill = PatternFill("solid", fgColor="E6EEF7")
    total_font = Font(name="Arial", size=11, bold=True, color="233142")
    fail_fill = PatternFill("solid", fgColor="FCE5E7")
    pass_fill = PatternFill("solid", fgColor="E6F4EA")

    # Test Cases sheet
    sheet["A1"] = "HW06 Test Cases"
    sheet["A1"].font = title_font
    sheet.row_dimensions[1].height = 27
    sheet["A2"] = "Nguồn case: data/cases. Nguồn run: results/upstream/summary.json (120 ca thực thi trên SUT gốc)."
    sheet["A2"].font = body_font

    headers = [
        "Case ID", "Pool", "Nguồn", "Tình huống", "Input / Fixture",
        "Yêu cầu", "Expected", "Kết quả Audit", "Lý do / Lý do AI bỏ sót",
        "HTTP", "Kết quả chạy", "Actual", "Bug",
    ]
    sheet.append([])
    for col_idx, h in enumerate(headers, start=1):
        cell = sheet.cell(row=3, column=col_idx, value=h)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
    sheet.row_dimensions[3].height = 24

    for row_idx, item in enumerate(catalog, start=4):
        result = actuals.get(item["id"])
        if not result:
            raise RuntimeError(f"Missing execution result for {item['id']}")
        failures = [c for c in [*result["checks"], *result["stateChecks"]] if not c["pass"]]
        actual_text = (
            "\n".join(f"{c['label']}: {c['actual']}" for c in failures)
            if failures
            else "Đạt các assertion theo ca."
        )
        status = "PASS" if result["pass"] else "FAIL"
        values = [
            item["id"], item["pool"], item["source"], item["title"], item["input"],
            item["requirement"], item["expected"], item["auditLabel"], item["auditReason"],
            result.get("http"), status, actual_text, item["defect"],
        ]
        for col_idx, val in enumerate(values, start=1):
            c = sheet.cell(row=row_idx, column=col_idx, value=val)
            c.font = body_font
            wrap = col_idx in (4, 5, 6, 7, 9, 12)
            c.alignment = Alignment(vertical="center", wrap_text=wrap)
            if col_idx == 10 and val is not None:
                c.number_format = "0"
            if col_idx == 11:
                c.fill = pass_fill if status == "PASS" else fail_fill
                c.alignment = Alignment(horizontal="center", vertical="center")
        sheet.row_dimensions[row_idx].height = 72 if status == "FAIL" else 38

    widths = [12, 8, 12, 38, 42, 18, 46, 16, 54, 10, 14, 64, 14]
    for col_idx, width in enumerate(widths, start=1):
        sheet.column_dimensions[get_column_letter(col_idx)].width = width
    sheet.freeze_panes = "A4"

    # Summary sheet
    summary["A1"] = "HW06 API Testing"
    summary["A1"].font = title_font
    summary.row_dimensions[1].height = 27
    summary["A2"] = "MSSV 23120262 | SUT gốc | Newman và SQLite assertions"
    summary["A2"].font = body_font
    summary["A3"] = f"Commit {report['sutSha']} | {report['baseUrl']}"
    summary["A3"].font = body_font

    sum_headers = ["Pool", "AI sinh", "Mở rộng", "Đã chạy", "Pass", "Fail", "Blocked", "Ca AI đã Audit"]
    for col_idx, h in enumerate(sum_headers, start=1):
        cell = summary.cell(row=5, column=col_idx, value=h)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")
    summary.row_dimensions[5].height = 24

    limit = len(catalog) + 3
    col_ref = lambda col: f"'Test Cases'!${col}$4:${col}${limit}"
    for r, pool in [(6, "A"), (7, "B"), (8, "C")]:
        summary.cell(row=r, column=1, value=pool).font = sum_font
        summary.cell(row=r, column=2, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("C")},"AI")')
        summary.cell(row=r, column=3, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("C")},"Extended")')
        summary.cell(row=r, column=4, value=f'=E{r}+F{r}')
        summary.cell(row=r, column=5, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("K")},"PASS")')
        summary.cell(row=r, column=6, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("K")},"FAIL")')
        summary.cell(row=r, column=7, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("K")},"BLOCKED")')
        summary.cell(row=r, column=8, value=f'=COUNTIFS({col_ref("B")},A{r},{col_ref("H")},"VALID")+COUNTIFS({col_ref("B")},A{r},{col_ref("H")},"INCOMPLETE")')
        for c in range(1, 9):
            cell = summary.cell(row=r, column=c)
            cell.font = sum_font
            cell.alignment = Alignment(horizontal="center" if c > 1 else "left", vertical="center")
            if c > 1:
                cell.number_format = "0"
        summary.row_dimensions[r].height = 22

    summary.cell(row=9, column=1, value="Tổng")
    for c in range(2, 9):
        col_letter = get_column_letter(c)
        summary.cell(row=9, column=c, value=f"=SUM({col_letter}6:{col_letter}8)")
    for c in range(1, 9):
        cell = summary.cell(row=9, column=c)
        cell.fill = total_fill
        cell.font = total_font
        cell.alignment = Alignment(horizontal="center" if c > 1 else "left", vertical="center")
        if c > 1:
            cell.number_format = "0"
    summary.row_dimensions[9].height = 22

    summary["A11"] = "8 nhóm lỗi nghiệp vụ và bảo mật đã xác minh trên SUT gốc. Số đếm theo Case ID duy nhất."
    summary["A11"].font = body_font
    summary["A12"] = "Mỗi Pool gồm 35 ca AI sinh và 5 ca mở rộng kiểm tra bảo mật/trạng thái biên (tổng 120 ca)."
    summary["A12"].font = body_font

    summary.column_dimensions["A"].width = 14
    for c in range(2, 9):
        summary.column_dimensions[get_column_letter(c)].width = 16

    out_path = ROOT / "test-cases/23120262_HW06_Test_Cases.xlsx"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(out_path)
    print(f"Saved {out_path} with {len(catalog)} cases.")


if __name__ == "__main__":
    main()
