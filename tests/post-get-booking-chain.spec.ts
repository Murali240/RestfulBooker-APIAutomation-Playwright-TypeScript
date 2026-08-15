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

import { createBookingData } from '../test-data/booking.data';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


// ============================================================
// POST → GET BOOKING CHAIN - POSITIVE TEST
// ============================================================

test(
    'POST booking and GET created booking using fixture @positive @crud @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST booking and GET created booking using fixture'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('CRUD');


        // ============================================================
        // STEP 1: SEND POST REQUEST
        // ============================================================

        Logger.step(
            'Sending POST request to /booking'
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
        // STEP 2: VALIDATE POST HTTP STATUS
        // ============================================================

        await expectStatus(
            postResponse,
            200
        );


        // ============================================================
        // STEP 3: VALIDATE POST JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            postResponse
        );


        // ============================================================
        // STEP 4: PARSE TYPED POST RESPONSE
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
        // STEP 5: VALIDATE CREATED BOOKING ID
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
        // STEP 6: VALIDATE CREATED BOOKING DETAILS
        // ============================================================

        Logger.assertion(
            'Created booking details match expected test data'
        );

        expectBookingDetails(
            postResponseBody.booking,
            createBookingData
        );


        Logger.success(
            'Created booking details validation passed'
        );


        // ============================================================
        // STEP 7: SEND GET REQUEST FOR CREATED BOOKING
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId}`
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
        // STEP 8: VALIDATE GET HTTP STATUS
        // ============================================================

        await expectStatus(
            getResponse,
            200
        );


        // ============================================================
        // STEP 9: VALIDATE GET JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            getResponse
        );


        // ============================================================
        // STEP 10: PARSE TYPED GET RESPONSE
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
        // STEP 11: VALIDATE RETRIEVED BOOKING DETAILS
        // ============================================================

        Logger.assertion(
            'Retrieved booking details match expected test data'
        );

        expectBookingDetails(
            getResponseBody,
            createBookingData
        );


        Logger.success(
            'Retrieved booking details validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST booking and GET created booking using fixture'
        );
    }
);