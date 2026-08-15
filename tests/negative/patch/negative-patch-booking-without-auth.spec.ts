import { test } from '../../../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType
} from '../../../utils/api-assertions';

import {
    BookingResponse
} from '../../../models/booking.types';

import {
    createBookingData,
    patchBookingData
} from '../../../test-data/booking.data';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'PATCH update booking without authentication @negative @auth @regression',

    async ({ bookingService }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PATCH update booking without authentication'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Authentication');


        // ============================================================
        // STEP 1: CREATE BOOKING
        // ============================================================

        Logger.step(
            'Creating booking using POST /booking'
        );


        const postResponse =
            await bookingService.createBooking(
                createBookingData
            );


        Logger.request(
            'POST',
            '/booking'
        );


        Logger.responseStatus(
            postResponse.status()
        );


        // ============================================================
        // STEP 2: VALIDATE POST RESPONSE
        // ============================================================

        Logger.assertion(
            'Booking creation should return HTTP 200'
        );


        await expectStatus(
            postResponse,
            200
        );


        Logger.success(
            'Booking creation returned expected 200 status'
        );


        Logger.assertion(
            'POST response should be valid JSON'
        );


        await expectJsonResponse(
            postResponse
        );


        Logger.success(
            'POST response JSON validation passed'
        );


        // ============================================================
        // STEP 3: PARSE TYPED POST RESPONSE
        // ============================================================

        Logger.step(
            'Parsing POST response into BookingResponse type'
        );


        const postResponseBody: BookingResponse =
            await postResponse.json();


        Logger.response(
            JSON.stringify(postResponseBody)
        );


        // ============================================================
        // STEP 4: VALIDATE BOOKING ID
        // ============================================================

        Logger.assertion(
            'Booking ID should be defined'
        );


        expectDefined(
            postResponseBody.bookingid,
            'Booking ID'
        );


        Logger.success(
            'Booking ID is defined'
        );


        Logger.assertion(
            'Booking ID should be a number'
        );


        expectType(
            postResponseBody.bookingid,
            'number',
            'Booking ID'
        );


        Logger.success(
            'Booking ID type validation passed'
        );


        const bookingId =
            postResponseBody.bookingid;


        Logger.info(
            `Created Booking ID: ${bookingId}`
        );


        // ============================================================
        // STEP 5: PREPARE PATCH DATA
        // ============================================================

        Logger.step(
            'Preparing PATCH request data'
        );


        Logger.info(
            `PATCH payload: ${JSON.stringify(patchBookingData)}`
        );


        // ============================================================
        // STEP 6: SEND PATCH WITHOUT AUTHENTICATION
        // ============================================================

        Logger.step(
            `Sending PATCH request to /booking/${bookingId} without authentication`
        );


        const patchResponse =
            await bookingService.patchBookingWithoutAuth(
                bookingId,
                patchBookingData
            );


        Logger.request(
            'PATCH',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            patchResponse.status()
        );


        // ============================================================
        // STEP 7: VALIDATE FORBIDDEN STATUS
        // ============================================================

        Logger.assertion(
            'PATCH request without authentication should return HTTP 403'
        );


        await expectStatus(
            patchResponse,
            403
        );


        Logger.success(
            'Unauthenticated PATCH request returned expected 403 status'
        );


        // ============================================================
        // STEP 8: READ ERROR RESPONSE
        // ============================================================

        Logger.step(
            'Reading forbidden response body'
        );


        const responseBody =
            await patchResponse.text();


        Logger.response(
            responseBody
        );


        // ============================================================
        // STEP 9: VALIDATE ERROR RESPONSE
        // ============================================================

        Logger.assertion(
            'Error response should be "Forbidden"'
        );


        if (responseBody !== 'Forbidden') {

            throw new Error(
                `Expected "Forbidden" but received "${responseBody}"`
            );
        }


        Logger.success(
            'Forbidden error response validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'PATCH update booking without authentication'
        );
    }
);