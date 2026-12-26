# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loan-application.spec.ts >> create loan application and send log to Elasticsearch
- Location: tests\loan-application.spec.ts:5:1

# Error details

```
AggregateError: apiRequestContext.post: connect ECONNREFUSED ::1:9200
connect ECONNREFUSED 127.0.0.1:9200
Call log:
  - → POST http://localhost:9200/loan-api-test-logs/_doc
    - user-agent: Playwright/1.66.1 (x64; windows 10.0) node/24.21
    - accept: application/json
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - Authorization: ApiKey your-api-key
    - content-length: 1355

```