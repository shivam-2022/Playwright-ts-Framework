import dotenv from 'dotenv';

dotenv.config();

export const ENV={

    baseURL: process.env.BASE_URL!,
    browser: process.env.BROWSER || 'chromium'
};