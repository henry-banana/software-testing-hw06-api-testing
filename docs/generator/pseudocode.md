# Pseudocode đề xuất cho API test generator

Đầu vào là API spec, các FR/SEC liên quan, method/path đã chọn và các trạng thái fixture hợp lệ. Đầu ra là candidate có ID, yêu cầu nguồn, precondition, input, expected và trạng thái review. Ca thiếu oracle giữ trạng thái INCOMPLETE.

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
    export_candidates_for_human_audit(candidates)

review(candidates, decisions_from_student):
    record_original_and_corrected_cases(candidates, decisions_from_student)
    for approved_case in executable_cases(decisions_from_student):
        write_collection_item_and_assertions(approved_case)
    return runnable_collection, blocked_cases, audit_log
```

## Các quyết định chờ sinh viên chốt

- Khi SRS và đặc tả endpoint khác nhau, chọn cách ghi nguồn oracle và cách đánh dấu chờ xác nhận.
- Chọn quy tắc cấp ID và phát hiện ca trùng.
- Chọn ranh giới của phần AI sinh và phần human review.
- Tự vẽ flow theo thiết kế cuối. Có thể đối chiếu [worked example](worked-example.md).
