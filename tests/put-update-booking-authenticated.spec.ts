import { test } from '../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectBookingDetails,
    expectDefined,
    expectType
} from '../utils/api-assertions';

import {
    BookingResponse,
    Booking
} from '../models/booking.types';

import {
    createBookingData,
    updateBookingData
} from '../test-data/booking.data';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


// ============================================================
// PUT UPDATE BOOKING - AUTHENTICATED
// ============================================================

test(
    'PUT update booking using fixture and reusable assertions @positive @crud @smoke @regression',

    async ({ bookingService, authToken }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PUT update booking using fixture and reusable assertions'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('CRUD');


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

        await expectStatus(
            postResponse,
            200
        );


        await expectJsonResponse(
            postResponse
        );


        // ============================================================
        // STEP 3: PARSE POST RESPONSE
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

        const bookingId =
            postResponseBody.bookingid;


        Logger.assertion(
            'Booking ID is defined'
        );

        expectDefined(
            bookingId,
            'Booking ID'
        );


        Logger.success(
            'Booking ID is defined'
        );


        Logger.assertion(
            'Booking ID is a number'
        );

        expectType(
            bookingId,
            'number',
            'Booking ID'
        );


        Logger.success(
            'Booking ID type validation passed'
        );


        Logger.info(
            `Created Booking ID: ${bookingId}`
        );


        // ============================================================
        // STEP 5: PUT UPDATE BOOKING
        // ============================================================

        Logger.step(
            `Sending PUT request to /booking/${bookingId}`
        );

        const putResponse =
            await bookingService.updateBooking(
                bookingId,
                authToken,
                updateBookingData
            );


        Logger.request(
            'PUT',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            putResponse.status()
        );


        // ============================================================
        // STEP 6: VALIDATE PUT RESPONSE STATUS
        // ============================================================

        await expectStatus(
            putResponse,
            200
        );


        // ============================================================
        // STEP 7: VALIDATE PUT JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            putResponse
        );


        // ============================================================
        // STEP 8: PARSE PUT RESPONSE
        // ============================================================

        Logger.step(
            'Parsing PUT response into Booking type'
        );

        const putResponseBody: Booking =
            await putResponse.json();


        Logger.response(
            JSON.stringify(putResponseBody)
        );


        // ============================================================
        // STEP 9: VALIDATE UPDATED BOOKING
        // ============================================================

        Logger.assertion(
            'Updated booking details match expected test data'
        );

        expectBookingDetails(
            putResponseBody,
            updateBookingData
        );


        Logger.success(
            'Updated booking details validation passed'
        );


        // ============================================================
        // STEP 10: GET BOOKING AFTER PUT
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId} to verify update`
        );

        const getResponse =
            await bookingService.getBookingById(
                bookingId
            );


        Logger.request(
            'GET',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            getResponse.status()
        );


        // ============================================================
        // STEP 11: VALIDATE GET RESPONSE
        // ============================================================

        await expectStatus(
            getResponse,
            200
        );


        await expectJsonResponse(
            getResponse
        );


        // ============================================================
        // STEP 12: PARSE GET RESPONSE
        // ============================================================

        Logger.step(
            'Parsing GET response into Booking type'
        );

        const getResponseBody: Booking =
            await getResponse.json();


        Logger.response(
            JSON.stringify(getResponseBody)
        );


        // ============================================================
        // STEP 13: VALIDATE UPDATED DATA PERSISTED
        // ============================================================

        Logger.assertion(
            'Updated booking details persisted successfully'
        );

        expectBookingDetails(
            getResponseBody,
            updateBookingData
        );


        Logger.success(
            'Updated booking details persisted successfully'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'PUT update booking using fixture and reusable assertions'
        );
    }
);