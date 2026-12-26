import { APIRequestContext } from '@playwright/test';

export class LoanApplicationClient {
  constructor(private readonly request: APIRequestContext) {}

  async createLoanApplication(payload: unknown) {
    const response = await this.request.post(
      '/api/v1/loan-application',
      {
        data: payload,
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      },
    );

    const rawBody = await response.text();

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      body = rawBody;
    }

    return {
      status: response.status(),
      success: response.ok(),
      body,
    };
  }
}
