import { test } from '../../../fixtures/api.fixture';

import {
    expectStatus,
    expectDefined,
    expectType
} from '../../../utils/api-assertions';

import {
    BookingRequest
} from '../../../models/booking.types';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'POST create booking with invalid request body using service layer @negative @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST create booking with invalid request body using service layer'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Negative');


        // ============================================================
        // STEP 1: PREPARE INVALID REQUEST BODY
        // ============================================================

        Logger.step(
            'Preparing incomplete booking request body'
        );


        // Intentionally incomplete request body.
        // Required booking fields are missing to verify
        // invalid request body handling.

        const invalidBookingBody = {
            firstname: 'API'
        } as BookingRequest;


        Logger.info(
            `Invalid booking payload: ${JSON.stringify(invalidBookingBody)}`
        );


        // ============================================================
        // STEP 2: VALIDATE TEST DATA
        // ============================================================

        Logger.assertion(
            'Firstname should be defined'
        );


        expectDefined(
            invalidBookingBody.firstname,
            'Firstname'
        );


        Logger.success(
            'Firstname is defined'
        );


        Logger.assertion(
            'Firstname should be a string'
        );


        expectType(
            invalidBookingBody.firstname,
            'string',
            'Firstname'
        );


        Logger.success(
            'Firstname type validation passed'
        );


        // ============================================================
        // STEP 3: SEND POST REQUEST
        // ============================================================

        Logger.step(
            'Sending POST request to /booking with incomplete request body'
        );


        const response =
            await bookingService.createBooking(
                invalidBookingBody
            );


        Logger.request(
            'POST',
            '/booking'
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 4: VALIDATE HTTP STATUS
        // ============================================================

        Logger.assertion(
            'Invalid request body should return HTTP 500'
        );


        await expectStatus(
            response,
            500
        );


        Logger.success(
            'Invalid request body returned expected 500 status'
        );


        // ============================================================
        // STEP 5: READ ERROR RESPONSE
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
        // STEP 6: VALIDATE ERROR RESPONSE
        // ============================================================

        Logger.assertion(
            'Error response should be "Internal Server Error"'
        );


        if (responseBody !== 'Internal Server Error') {
            throw new Error(
                `Expected "Internal Server Error" but received "${responseBody}"`
            );
        }


        Logger.success(
            'Error response validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST create booking with invalid request body using service layer'
        );
    }
);