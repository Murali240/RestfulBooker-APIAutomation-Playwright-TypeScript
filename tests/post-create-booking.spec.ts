import { test } from '../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectBookingDetails,
    expectBookingId
} from '../utils/api-assertions';

import { createBookingData } from '../test-data/booking.data';

import { BookingResponse } from '../models/booking.types';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


test(
    'POST create booking - validate typed response @positive @crud @smoke @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST create booking - validate typed response'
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
        // STEP 2: VALIDATE HTTP STATUS
        // ============================================================

        Logger.assertion(
            'Response status is 200'
        );

        await expectStatus(
            postResponse,
            200
        );

        Logger.success(
            'Response status validation passed'
        );


        // ============================================================
        // STEP 3: VALIDATE JSON RESPONSE
        // ============================================================

        Logger.assertion(
            'Response contains valid JSON'
        );

        await expectJsonResponse(
            postResponse
        );

        Logger.success(
            'JSON response validation passed'
        );


        // ============================================================
        // STEP 4: PARSE TYPED API RESPONSE
        // ============================================================

        Logger.step(
            'Parsing response into BookingResponse type'
        );

        const responseBody: BookingResponse =
            await postResponse.json();

        Logger.response(
            JSON.stringify(responseBody)
        );


        // ============================================================
        // STEP 5: VALIDATE BOOKING ID
        // ============================================================

        Logger.assertion(
            'Booking ID is defined'
        );

        expectBookingId(
            responseBody.bookingid
        );

        Logger.success(
            'Booking ID validation passed'
        );

        Logger.info(
            `Created Booking ID: ${responseBody.bookingid}`
        );


        // ============================================================
        // STEP 6: VALIDATE BOOKING DETAILS
        // ============================================================

        Logger.assertion(
            'Booking details match expected test data'
        );

        expectBookingDetails(
            responseBody.booking,
            createBookingData
        );

        Logger.success(
            'Booking details validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST create booking - validate typed response'
        );
    }
);