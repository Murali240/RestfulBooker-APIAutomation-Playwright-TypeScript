import { test } from '../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType
} from '../utils/api-assertions';

import { AuthResponse } from '../models/auth.types';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


// ============================================================
// POST AUTHENTICATION - GENERATE TOKEN
// ============================================================

test(
    'POST authentication - generate token @positive @auth @smoke @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST authentication - generate token'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Authentication');


        // ============================================================
        // STEP 1: SEND POST AUTHENTICATION REQUEST
        // ============================================================

        Logger.step(
            'Sending POST request to /auth'
        );

        const response =
            await bookingService.createAuthToken();


        Logger.request(
            'POST',
            '/auth'
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 2: VALIDATE HTTP STATUS
        // ============================================================

        await expectStatus(
            response,
            200
        );


        // ============================================================
        // STEP 3: VALIDATE JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            response
        );


        // ============================================================
        // STEP 4: PARSE TYPED AUTHENTICATION RESPONSE
        // ============================================================

        Logger.step(
            'Parsing authentication response into AuthResponse type'
        );

        const responseBody: AuthResponse =
            await response.json();


        // ============================================================
        // STEP 5: VALIDATE AUTHENTICATION TOKEN
        // ============================================================

        Logger.assertion(
            'Authentication token is defined'
        );

        expectDefined(
            responseBody.token,
            'Authentication token'
        );


        Logger.success(
            'Authentication token is defined'
        );


        // ============================================================
        // STEP 6: VALIDATE TOKEN TYPE
        // ============================================================

        Logger.assertion(
            'Authentication token is a string'
        );

        expectType(
            responseBody.token,
            'string',
            'Authentication token'
        );


        Logger.success(
            'Authentication token type validation passed'
        );


        // ============================================================
        // STEP 7: VALIDATE TOKEN IS NOT EMPTY
        // ============================================================

        Logger.assertion(
            'Authentication token is not empty'
        );

        if (responseBody.token.length === 0) {

            throw new Error(
                'Authentication token should not be empty'
            );
        }


        Logger.success(
            'Authentication token is not empty'
        );


        // ============================================================
        // SECURITY: DO NOT LOG ACTUAL TOKEN
        // ============================================================

        Logger.info(
            'Authentication token generated successfully'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST authentication - generate token'
        );
    }
);