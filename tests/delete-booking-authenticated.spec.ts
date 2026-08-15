import { test } from '../fixtures/api.fixture';

import {
    expectStatus,
    expectBookingDetails,
    expectDefined,
    expectType
} from '../utils/api-assertions';

import {
    BookingResponse,
    Booking
} from '../models/booking.types';

import { deleteBookingData } from '../test-data/booking.data';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


test(
    'DELETE booking using fixture and reusable assertions @positive @crud @smoke @regression',

    async ({ bookingService, authToken }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'DELETE booking using fixture and reusable assertions'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('CRUD');


        // ============================================================
        // STEP 1: AUTHENTICATION
        // ============================================================

        Logger.step(
            'Authentication token obtained from authToken fixture'
        );

        expectDefined(
            authToken,
            'Authentication token'
        );

        Logger.success(
            'Authentication token is available'
        );


        // ============================================================
        // STEP 2: CREATE BOOKING
        // ============================================================

        Logger.step(
            'Creating booking using POST /booking'
        );

        const postResponse =
            await bookingService.createBooking(
                deleteBookingData
            );


        Logger.request(
            'POST',
            '/booking'
        );


        Logger.responseStatus(
            postResponse.status()
        );


        // ============================================================
        // STEP 3: VALIDATE POST RESPONSE
        // ============================================================

        await expectStatus(
            postResponse,
            200
        );


        // ============================================================
        // STEP 4: PARSE POST RESPONSE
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
        // STEP 5: VALIDATE BOOKING ID
        // ============================================================

        Logger.assertion(
            'Booking ID is defined'
        );

        expectDefined(
            postResponseBody.bookingid,
            'Booking ID'
        );


        Logger.success(
            'Booking ID is defined'
        );


        Logger.assertion(
            'Booking ID is a number'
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
        // STEP 6: VALIDATE CREATED BOOKING
        // ============================================================

        Logger.assertion(
            'Created booking details match expected test data'
        );

        expectBookingDetails(
            postResponseBody.booking,
            deleteBookingData
        );


        Logger.success(
            'Created booking details validation passed'
        );


        // ============================================================
        // STEP 7: GET BOOKING BEFORE DELETE
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId} before DELETE`
        );

        const getBeforeDeleteResponse =
            await bookingService.getBookingById(
                bookingId
            );


        Logger.request(
            'GET',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            getBeforeDeleteResponse.status()
        );


        // ============================================================
        // STEP 8: VALIDATE GET BEFORE DELETE
        // ============================================================

        await expectStatus(
            getBeforeDeleteResponse,
            200
        );


        // ============================================================
        // STEP 9: PARSE BOOKING BEFORE DELETE
        // ============================================================

        Logger.step(
            'Parsing GET response into Booking type'
        );

        const bookingBeforeDelete: Booking =
            await getBeforeDeleteResponse.json();


        Logger.response(
            JSON.stringify(bookingBeforeDelete)
        );


        // ============================================================
        // STEP 10: VALIDATE BOOKING BEFORE DELETE
        // ============================================================

        Logger.assertion(
            'Booking details exist before DELETE'
        );

        expectBookingDetails(
            bookingBeforeDelete,
            deleteBookingData
        );


        Logger.success(
            'Booking details validation before DELETE passed'
        );


        // ============================================================
        // STEP 11: DELETE BOOKING
        // ============================================================

        Logger.step(
            `Sending DELETE request to /booking/${bookingId}`
        );

        const deleteResponse =
            await bookingService.deleteBooking(
                bookingId,
                authToken
            );


        Logger.request(
            'DELETE',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            deleteResponse.status()
        );


        // ============================================================
        // STEP 12: VALIDATE DELETE RESPONSE
        // ============================================================

        Logger.assertion(
            'DELETE response status is 201'
        );

        await expectStatus(
            deleteResponse,
            201
        );


        Logger.success(
            'DELETE response status validation passed'
        );


        // ============================================================
        // STEP 13: GET BOOKING AFTER DELETE
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId} after DELETE`
        );

        const getAfterDeleteResponse =
            await bookingService.getBookingById(
                bookingId
            );


        Logger.request(
            'GET',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            getAfterDeleteResponse.status()
        );


        // ============================================================
        // STEP 14: VALIDATE BOOKING IS DELETED
        // ============================================================

        Logger.assertion(
            'Deleted booking should return 404'
        );

        await expectStatus(
            getAfterDeleteResponse,
            404
        );


        Logger.success(
            'Booking deletion verified successfully'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'DELETE booking using fixture and reusable assertions'
        );
    }
);