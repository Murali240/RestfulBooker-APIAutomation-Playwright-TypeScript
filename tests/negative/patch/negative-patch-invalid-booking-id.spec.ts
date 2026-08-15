import { test } from '../../../fixtures/api.fixture';

import {
    expectStatus
} from '../../../utils/api-assertions';

import {
    BookingPatchRequest
} from '../../../models/booking.types';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'PATCH update invalid booking ID @negative @regression',

    async ({ bookingService, authToken }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PATCH update invalid booking ID'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Negative');


        // ============================================================
        // STEP 1: AUTHENTICATION
        // ============================================================

        Logger.step(
            'Using authentication token from authToken fixture'
        );


        Logger.success(
            'Authentication token is available'
        );


        // ============================================================
        // STEP 2: PREPARE PATCH REQUEST BODY
        // ============================================================

        Logger.step(
            'Preparing PATCH request body'
        );


        const patchBookingBody: BookingPatchRequest = {

            lastname: 'InvalidID'
        };


        Logger.info(
            `PATCH payload: ${JSON.stringify(patchBookingBody)}`
        );


        // ============================================================
        // STEP 3: USE INVALID BOOKING ID
        // ============================================================

        const invalidBookingId =
            999999999;


        Logger.step(
            `Using invalid booking ID: ${invalidBookingId}`
        );


        // ============================================================
        // STEP 4: SEND PATCH REQUEST
        // ============================================================

        Logger.step(
            `Sending PATCH request to /booking/${invalidBookingId}`
        );


        const patchResponse =
            await bookingService.patchBooking(

                invalidBookingId,

                authToken,

                patchBookingBody
            );


        Logger.request(
            'PATCH',
            `/booking/${invalidBookingId}`
        );


        Logger.responseStatus(
            patchResponse.status()
        );


        // ============================================================
        // STEP 5: VALIDATE HTTP STATUS
        // ============================================================

        Logger.assertion(
            'PATCH request with invalid booking ID should return HTTP 405'
        );


        await expectStatus(
            patchResponse,
            405
        );


        Logger.success(
            'Invalid booking ID returned expected 405 status'
        );


        // ============================================================
        // STEP 6: READ ERROR RESPONSE
        // ============================================================

        Logger.step(
            'Reading error response body'
        );


        const responseBody =
            await patchResponse.text();


        Logger.response(
            responseBody
        );


        // ============================================================
        // STEP 7: VALIDATE ERROR RESPONSE
        // ============================================================

        Logger.assertion(
            'Error response should be "Method Not Allowed"'
        );


        if (responseBody !== 'Method Not Allowed') {

            throw new Error(
                `Expected "Method Not Allowed" but received "${responseBody}"`
            );
        }


        Logger.success(
            'Method Not Allowed error response validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'PATCH update invalid booking ID'
        );
    }
);