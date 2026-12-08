# Thiết kế AI-driven API Test Generator

## Sơ đồ kiến trúc và luồng xử lý

![Sơ đồ thiết kế AI-driven API Test Generator](api-test-generator-diagram.png)

Tài liệu đính kèm: [Sơ đồ HTML tương tác](api-test-generator-diagram.html), [nguồn Mermaid](diagram.mmd), [đặc tả Archify JSON](api-test-generator.workflow.json), [worked example](worked-example.md).

## Pseudocode thiết kế

Đầu vào là API spec, các FR/SEC liên quan, method/path đã chọn và các trạng thái fixture hợp lệ. Đầu ra là tập ca kiểm thử có ID ổn định, nguồn yêu cầu, precondition, input, expected, kết quả audit và trạng thái thực thi. Ca có xung đột câu chữ giữa các nguồn giữ nhãn `INCOMPLETE` kèm ghi chú đối chiếu.

```text
generate(spec, requirements, selected_api, supported_fixtures):
    contract = extract_contract(spec, selected_api)
    rules = trace_requirements(requirements, selected_api)

    partitions = propose_partitions(contract.parameters, rules)
    transitions = derive_transitions(rules, supported_fixtures)
    auth_rules = find_defensive_auth_requirements(contract, rules)
    schemas = collect_published_response_fields(contract)

    candidates = draft_candidates(partitions, transitions, auth_rules, schemas)
    for candidate in candidates:
        attach_trace(candidate, contract, rules)
        assign_stable_case_id(candidate)
        if missing_fixture(candidate) or missing_oracle(candidate):
            mark(candidate, "INCOMPLETE")

    compare_semantic_duplicates(candidates)
    export_candidates_for_audit(candidates)

audit_and_merge(candidates, audit_decisions, extended_cases):
    record_original_and_corrected_cases(candidates, audit_decisions)
    merged = merge_extended_cases(candidates, extended_cases)
    for approved_case in executable_cases(merged):
        write_collection_item_and_assertions(approved_case)
    return runnable_collection, audit_log
```

## Các quyết định thiết kế áp dụng

- Khi ví dụ đặc tả và business rule trong SRS khác nhau (như `total_amount` trong `POST /api/checkout` hay quy tắc `type="email"` phía UI), ưu tiên oracle từ SRS/FR và ghi rõ giới hạn kiểm chứng của từng ca.
- Cấp mã ID ổn định theo từng Pool (`A01`..`A35` cho ca AI sinh, `A-H01`..`A-H05` cho ca mở rộng), kiểm tra trùng lặp theo bộ ba `(requirement, fixture, observable behavior)`.
- Tách bạch rõ phần ca AI sinh, quyết định audit và ca bảo mật/biên do người kiểm thử bổ sung trước khi sinh Collection v2.1 và đối chứng SQLite. Tham khảo [worked example](worked-example.md).
