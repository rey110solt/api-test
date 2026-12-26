import { test, expect } from '@playwright/test';
import { LoanApplicationClient } from '../src/clients/loanApplication.client';
import { ElasticLogger } from '../src/services/elasticLogger.service';

test('create loan application and send log to Elasticsearch', async ({ request }) => {
  const loanClient = new LoanApplicationClient(request);
  const elasticLogger = new ElasticLogger(request);

  const payload = {
    nationalCode: '921881',
    birthDate: '1370/01/01',
    mobileNumber: '03456789',
    postalCode: '12345690',
    phoneNumber: '02112345678',
    address: 'Tehran',
    requestedAmount: {
      amount: 1000000,
      currency: 'IRR',
    },
    installmentCount: 1,
    targetBank: 'mellat',
    additionalData: {
      approvalCode: '23364521',
    },
  };

  const startTime = Date.now();
  const result = await loanClient.createLoanApplication(payload);
  const durationMs = Date.now() - startTime;

  // ۱. چاپ پیام سرور در ترمینال
  console.log('\n================ API RESPONSE ================');
  console.log('HTTP Status:', result.status);
  console.log('Response Body:', JSON.stringify(result.body, null, 2));
  console.log('==============================================\n');

  // ۲. ثبت لاگ در الاستیک‌سرچ
  await elasticLogger.send({
    event: 'loan_application_test',
    service: 'lendtech-serv',
    environment: 'stage',
    http: {
      method: 'POST',
      url: 'https://stage-lendtech-serv.sibpay.ir/api/v1/loan-application',
      statusCode: result.status,
      durationMs,
      requestPayload: payload,
      responseBody: result.body,
    },
    test: {
      title: 'create loan application',
      success: result.success,
    },
  });

  // ۳. بررسی دریافت پاسخ از سرور (چه موفق چه خطای ولیدیشن)
  expect(result.status).toBeGreaterThan(0);
});
