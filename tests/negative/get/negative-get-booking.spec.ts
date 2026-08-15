import { test } from '../../../fixtures/api.fixture';

import {
    expectContains,
    expectStatus
} from '../../../utils/api-assertions';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'GET booking with invalid booking ID using service layer @negative @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'GET booking with invalid booking ID using service layer'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Negative');


        // ============================================================
        // STEP 1: DEFINE INVALID BOOKING ID
        // ============================================================

        const invalidBookingId = 999999;


        Logger.step(
            `Using invalid booking ID: ${invalidBookingId}`
        );


        // ============================================================
        // STEP 2: SEND GET REQUEST
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${invalidBookingId}`
        );


        const response =
            await bookingService.getBookingById(
                invalidBookingId
            );


        Logger.request(
            'GET',
            `/booking/${invalidBookingId}`
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 3: VALIDATE HTTP STATUS
        // ============================================================

        Logger.assertion(
            'Invalid booking ID should return HTTP 404'
        );


        await expectStatus(
            response,
            404
        );


        Logger.success(
            'Invalid booking ID returned expected 404 status'
        );


        // ============================================================
        // STEP 4: READ RESPONSE BODY
        // ============================================================

        Logger.step(
            'Reading error response body'
        );


        const responseBody =
            await response.text();


        Logger.response(
            responseBody
        );


        // ============================================================
        // STEP 5: VALIDATE ERROR MESSAGE
        // ============================================================

        Logger.assertion(
            'Error response should contain "Not Found"'
        );


        await expectContains(
            responseBody,
            'Not Found',
            'Error response'
        );


        Logger.success(
            'Error response validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'GET booking with invalid booking ID using service layer'
        );
    }
);