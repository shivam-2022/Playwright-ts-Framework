import {defineConfig } from '@playwright/test';

export default defineConfig({
    timeout:3000,
    retries:2,
    use: {
        headless:false,
        screenshot:"only-on-failure",
        video:"retain-on-failure"
    },
});