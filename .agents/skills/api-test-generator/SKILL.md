---
name: api-test-generator
description: Generate and audit traceable API test case candidates from an API specification and related functional requirements. Use for owned API fixtures and coursework.
---

# API test generator

1. Read the owning API spec and SRS. Record the SUT version and the selected method and path. Capture field type, presence, format and rules separately.
2. Identify partitions per parameter and boundaries where a rule states a boundary. Derive a transition table when the SUT stores states. Read defensive auth invariants and documented response fields.
3. Create case candidates with stable ID, method/path, requirement, fixture, input, expected result and observation method. Use synthetic data in an isolated test runtime.
4. Mark unresolved rules or missing fixtures as INCOMPLETE. Flag duplicate cases by requirement, fixture and expected observable behavior. Preserve original candidates and review decisions.
5. Collect human audit decisions and document human-authored additions. Implement eligible cases in Postman/Newman, linking assertions to test IDs.
6. Run against the declared test environment. Record actual results, status, limitations and evidence. Collect human review and diagram as student-produced materials.

Use the [worked example](../../../docs/generator/worked-example.md) and [pseudocode](../../../docs/generator/pseudocode.md) for the current login exercise.
