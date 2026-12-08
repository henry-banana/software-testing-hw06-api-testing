# Nguồn tham khảo HW06

Đối chiếu ngày 30/11/2026. Các repo mẫu dùng để xem cấu trúc và cách chạy. Test case, prompt, audit, kết quả và thiết kế generator của HW06 được làm từ yêu cầu eShop và công việc thực tế của sinh viên.

## Repo GitHub tương tự

| Repo | Đã xem | Áp dụng cho HW06 |
| --- | --- | --- |
| [Geedie/HCMUS-Software-Testing-HW06-API-Testing](https://github.com/Geedie/HCMUS-Software-Testing-HW06-API-Testing) | Cùng dạng bài HW06 và eShop. Repo có bộ collection, environment, data file, audit, báo cáo và workflow. [Lệnh chạy Newman](https://github.com/Geedie/HCMUS-Software-Testing-HW06-API-Testing/blob/main/HW06/README.md), [workflow](https://github.com/Geedie/HCMUS-Software-Testing-HW06-API-Testing/blob/main/.github/workflows/newman-ci.yml). | Tham khảo cách chạy backend trong runner, chờ readiness và upload HTML/JUnit khi fail. Repo của mình sẽ dùng lệnh khởi động và lockfile tại commit SUT đã xác minh. |
| [kmellach/API-Testing-with-Postman](https://github.com/kmellach/API-Testing-with-Postman) | Project e-commerce có workflow sản phẩm/đơn hàng, token động, environment variables, Newman và HTML report. CI của mẫu chạy trên Jenkins. [README của dự án](https://github.com/kmellach/API-Testing-with-Postman/blob/main/README.md). | Tham khảo cách truyền ID/token giữa các bước, cấu hình environment riêng và lưu HTML sau run. |
| [DaniHogg/Postman-API-Tests](https://github.com/DaniHogg/Postman-API-Tests) | Phân biệt collection chạy API thật và collection mock dùng để học. GitHub Actions chạy Newman và upload JSON kể cả khi fail. [Workflow](https://github.com/DaniHogg/Postman-API-Tests/blob/master/.github/workflows/ci.yml). | Tách bằng chứng mock khỏi run chấm SUT. Giữ raw report để đối chiếu kết quả và điều tra ca fail. |

## Nguồn chính thức

- Đề HW06 PDF, mục 5 đến 15, và quy định bài tập chung trong workspace môn học. Dùng hai tài liệu đó để chốt rubric, dạng bằng chứng và hồ sơ nộp.
- Spec endpoint và business rules tại commit team được đề xuất. [API specification](https://github.com/tkob-team/eshop-sut/blob/de0f48f5b40939692e7029943295d44788f617ea/api_specification.md), [SUT requirements](https://github.com/tkob-team/eshop-sut/blob/de0f48f5b40939692e7029943295d44788f617ea/README.md).
- Postman xác nhận Newman chạy Collection v2.1 JSON và dùng `-d` với data file local. [Postman Newman reference](https://learning.postman.com/docs/reference/newman-cli/migrate-to-postman-cli).
- Newman có reporters JSON và JUnit. HTML dùng reporter cài kèm. [Newman](https://github.com/postmanlabs/newman), [HTML reporter](https://github.com/postmanlabs/newman-reporter-html).

## Kinh nghiệm từ các HW trước

- HW04 liên kết case ID, hồ sơ lỗi, issue và ảnh trang GitHub. Áp dụng mô hình này để mỗi bug HW06 truy về đúng lần chạy và bằng chứng.
- HW05 ghi lại SHA SUT, fixture, runtime và raw outputs, rồi đối chiếu report trước khi export PDF/ZIP. Áp dụng cách đó cho Newman, CI run và workbook HW06.
- Giữ pipeline từng bước, file log và lịch sử Git đủ để phân biệt đầu ra AI, phần kiểm định (audit), phần sinh viên bổ sung và kết quả thực thi.
