import { test, expect } from '@playwright/test';

import { getAuthToken } from '../utils/auth.helper';

import { setAllureSuite } from '../utils/allure-helper';

test(
    'Generate authentication token using reusable helper @positive @auth @regression',
    async ({ request }) => {

        await setAllureSuite('Authentication');

        // ==========================================
        // STEP 1: Generate Authentication Token
        // ==========================================

        const token =
            await getAuthToken(request);


        console.log(
            'Generated Token:',
            token
        );


        // ==========================================
        // STEP 2: Validate Token
        // ==========================================

        expect(
            token
        ).toBeDefined();


        expect(
            typeof token
        ).toBe('string');


        expect(
            token.length
        ).toBeGreaterThan(0);
    }
);