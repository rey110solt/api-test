import { APIRequestContext } from '@playwright/test';
declare const process: any;


export class ElasticLogger {
  constructor(private readonly request: APIRequestContext) {}

  async send(logData: Record<string, unknown>) {
    const elasticUrl = `${process.env.ELASTIC_URL}/${process.env.ELASTIC_INDEX}/_doc`;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (process.env.ELASTIC_API_KEY) {
      headers.Authorization = `ApiKey ${process.env.ELASTIC_API_KEY}`;
    }

    const response = await this.request.post(elasticUrl, {
      headers,
      data: {
        '@timestamp': new Date().toISOString(),
        ...logData,
      },
    });

    if (!response.ok()) {
      console.error(
        'Failed to send log to Elasticsearch:',
        response.status(),
        await response.text(),
      );
    }
  }
}
