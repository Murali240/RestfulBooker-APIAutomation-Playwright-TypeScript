import { test } from '../../../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType,
    expectEqual
} from '../../../utils/api-assertions';

import { InvalidAuthResponse } from '../../../models/auth.types';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'POST authentication with invalid credentials @negative @auth @regression',

    async ({ bookingService }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST authentication with invalid credentials'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Authentication');


        // ============================================================
        // STEP 1: SEND INVALID AUTHENTICATION REQUEST
        // ============================================================

        Logger.step(
            'Sending POST request to /auth with invalid credentials'
        );


        const response =
            await bookingService.createAuthTokenWithCredentials(
                'invalid-user',
                'invalid-password'
            );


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

        Logger.assertion(
            'Authentication request should return HTTP 200'
        );


        await expectStatus(
            response,
            200
        );


        Logger.success(
            'Authentication request returned expected 200 status'
        );


        // ============================================================
        // STEP 3: VALIDATE JSON RESPONSE
        // ============================================================

        Logger.assertion(
            'Authentication response should be valid JSON'
        );


        await expectJsonResponse(
            response
        );


        Logger.success(
            'Authentication response JSON validation passed'
        );


        // ============================================================
        // STEP 4: PARSE TYPED RESPONSE
        // ============================================================

        Logger.step(
            'Parsing authentication response into InvalidAuthResponse type'
        );


        const responseBody: InvalidAuthResponse =
            await response.json();


        Logger.response(
            JSON.stringify(responseBody)
        );


        // ============================================================
        // STEP 5: VALIDATE REASON IS DEFINED
        // ============================================================

        Logger.assertion(
            'Authentication failure reason is defined'
        );


        expectDefined(
            responseBody.reason,
            'Authentication failure reason'
        );


        Logger.success(
            'Authentication failure reason is defined'
        );


        // ============================================================
        // STEP 6: VALIDATE REASON TYPE
        // ============================================================

        Logger.assertion(
            'Authentication failure reason is a string'
        );


        expectType(
            responseBody.reason,
            'string',
            'Authentication failure reason'
        );


        Logger.success(
            'Authentication failure reason type validation passed'
        );


        // ============================================================
        // STEP 7: VALIDATE ERROR MESSAGE
        // ============================================================

        Logger.assertion(
            'Authentication failure reason should be "Bad credentials"'
        );


        expectEqual(
            responseBody.reason,
            'Bad credentials',
            'Authentication failure reason'
        );


        Logger.success(
            'Invalid credentials validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST authentication with invalid credentials'
        );
    }
);