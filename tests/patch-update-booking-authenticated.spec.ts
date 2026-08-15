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
    patchBookingData
} from '../test-data/booking.data';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


test(
    'PATCH partially update booking using fixture and reusable assertions @positive @crud @smoke @regression',

    async ({ bookingService, authToken }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PATCH partially update booking using fixture and reusable assertions'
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
        // STEP 5: PATCH BOOKING
        // ============================================================

        Logger.step(
            `Sending PATCH request to /booking/${bookingId}`
        );

        const patchResponse =
            await bookingService.patchBooking(
                bookingId,
                authToken,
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
        // STEP 6: VALIDATE PATCH RESPONSE
        // ============================================================

        await expectStatus(
            patchResponse,
            200
        );


        await expectJsonResponse(
            patchResponse
        );


        // ============================================================
        // STEP 7: PARSE PATCH RESPONSE
        // ============================================================

        Logger.step(
            'Parsing PATCH response into Booking type'
        );

        const patchResponseBody: Booking =
            await patchResponse.json();


        Logger.response(
            JSON.stringify(patchResponseBody)
        );


        // ============================================================
        // STEP 8: CREATE EXPECTED BOOKING
        // ============================================================

        const expectedBookingAfterPatch: Booking = {
            ...createBookingData,
            ...patchBookingData
        };


        // ============================================================
        // STEP 9: VALIDATE PATCH RESPONSE
        // ============================================================

        Logger.assertion(
            'Patched booking details match expected test data'
        );

        expectBookingDetails(
            patchResponseBody,
            expectedBookingAfterPatch
        );


        Logger.success(
            'Patched booking details validation passed'
        );


        // ============================================================
        // STEP 10: GET BOOKING AFTER PATCH
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId} to verify PATCH`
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
        // STEP 13: VALIDATE PATCH PERSISTENCE
        // ============================================================

        Logger.assertion(
            'Patched booking details persisted successfully'
        );

        expectBookingDetails(
            getResponseBody,
            expectedBookingAfterPatch
        );


        Logger.success(
            'Patched booking details persisted successfully'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'PATCH partially update booking using fixture and reusable assertions'
        );
    }
);