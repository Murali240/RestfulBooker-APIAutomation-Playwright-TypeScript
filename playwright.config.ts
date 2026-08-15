import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

import { createAllureEnvironment } from './utils/allure-environment';

dotenv.config();

const baseURL = process.env.BASE_URL;

if (!baseURL) {
    throw new Error(
        'BASE_URL is not defined in the .env file'
    );
}

createAllureEnvironment();

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    workers: 1,

    retries: 0,

    reporter: [
        ['html'],
        ['allure-playwright']
    ],

    use: {
        baseURL,

        trace: 'retain-on-failure'
    }
});