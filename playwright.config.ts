import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

// بارگذاری متغیرهای محیطی از .env
dotenv.config();

// خواندن پروکسی سیستم در صورت وجود
const proxyServer = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY;

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false,
  workers: 1,

  use: {
    // آدرس پایه سرویس وام (اگر در .env نباشد از مقدار پیش‌فرض استفاده می‌کند)
    baseURL: process.env.LOAN_API_BASE_URL || 'https://stage-lendtech-serv.sibpay.ir',

    // نادیده گرفتن خطاهای SSL در محیط تستی
    ignoreHTTPSErrors: true,

    // هدرهای عمومی درخواست‌ها
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },

    // تنظیم خودکار پروکسی (اگر پروکسی روی سیستم یا .env تعریف شده باشد)
    ...(proxyServer ? { proxy: { server: proxyServer } } : {}),

    // ضبط لاگ و trace هنگام بروز خطا
    trace: 'retain-on-failure',
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
});
