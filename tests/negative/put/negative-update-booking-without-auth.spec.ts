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
    'PUT update booking without authentication @negative @auth @regression',

    async ({ bookingService }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PUT update booking without authentication'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Authentication');


        // ============================================================
        // STEP 1: PREPARE CREATE BOOKING DATA
        // ============================================================

        Logger.step(
            'Preparing booking data for authentication negative test'
        );


        const createBookingBody: BookingRequest = {

            firstname: 'API',

            lastname: 'NegativePUT',

            totalprice: 500,

            depositpaid: true,

            bookingdates: {

                checkin: '2026-09-01',

                checkout: '2026-09-05'
            },

            additionalneeds: 'Breakfast'
        };


        Logger.info(
            `Create booking payload: ${JSON.stringify(createBookingBody)}`
        );


        // ============================================================
        // STEP 2: CREATE BOOKING
        // ============================================================

        Logger.step(
            'Creating booking using POST /booking'
        );


        const postResponse =
            await bookingService.createBooking(
                createBookingBody
            );


        Logger.request(
            'POST',
            '/booking'
        );


        Logger.responseStatus(
            postResponse.status()
        );


        // ============================================================
        // STEP 3: VALIDATE CREATE BOOKING RESPONSE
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


        // ============================================================
        // STEP 4: PARSE CREATE BOOKING RESPONSE
        // ============================================================

        Logger.step(
            'Parsing POST response to extract Booking ID'
        );


        const postResponseBody =
            await postResponse.json();


        Logger.response(
            JSON.stringify(postResponseBody)
        );


        // ============================================================
        // STEP 5: VALIDATE BOOKING ID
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
        // STEP 6: PREPARE PUT REQUEST BODY
        // ============================================================

        Logger.step(
            'Preparing booking update data'
        );


        const updateBookingBody: BookingRequest = {

            firstname: 'API',

            lastname: 'UpdatedWithoutAuth',

            totalprice: 1000,

            depositpaid: false,

            bookingdates: {

                checkin: '2026-10-01',

                checkout: '2026-10-10'
            },

            additionalneeds: 'Lunch'
        };


        Logger.info(
            `PUT payload: ${JSON.stringify(updateBookingBody)}`
        );


        // ============================================================
        // STEP 7: SEND PUT WITHOUT AUTHENTICATION
        // ============================================================

        Logger.step(
            `Sending PUT request to /booking/${bookingId} without authentication`
        );


        const putResponse =
            await bookingService.updateBookingWithoutAuth(
                bookingId,
                updateBookingBody
            );


        Logger.request(
            'PUT',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            putResponse.status()
        );


        // ============================================================
        // STEP 8: VALIDATE FORBIDDEN STATUS
        // ============================================================

        Logger.assertion(
            'PUT request without authentication should return HTTP 403'
        );


        await expectStatus(
            putResponse,
            403
        );


        Logger.success(
            'Unauthenticated PUT request returned expected 403 status'
        );


        // ============================================================
        // STEP 9: READ ERROR RESPONSE
        // ============================================================

        Logger.step(
            'Reading forbidden response body'
        );


        const responseBody =
            await putResponse.text();


        Logger.response(
            responseBody
        );


        // ============================================================
        // STEP 10: VALIDATE ERROR RESPONSE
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
            'PUT update booking without authentication'
        );
    }
);