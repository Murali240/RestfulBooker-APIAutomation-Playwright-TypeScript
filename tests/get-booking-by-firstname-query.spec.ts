import { test } from '../fixtures/api.fixture';

import { BookingIdResponse } from '../models/booking.types';

import { setAllureSuite } from '../utils/allure-helper';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType,
    expectArrayNotEmpty
} from '../utils/api-assertions';

import { Logger } from '../utils/logger';


// ============================================================
// GET BOOKINGS BY FIRST NAME - POSITIVE TEST
// ============================================================

test(
    'GET bookings by firstname - query parameter using fixture @positive @crud @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'GET bookings by firstname - query parameter using fixture'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('CRUD');


        // ============================================================
        // TEST DATA
        // ============================================================

        const firstName = 'API';


        // ============================================================
        // STEP 1: SEND GET REQUEST
        // ============================================================

        Logger.step(
            `Sending GET request to /booking?firstname=${firstName}`
        );

        const response =
            await bookingService.getBookingsByFirstname(
                firstName
            );


        Logger.request(
            'GET',
            `/booking?firstname=${firstName}`
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 2: VALIDATE HTTP STATUS
        // ============================================================

        await expectStatus(
            response,
            200
        );


        // ============================================================
        // STEP 3: VALIDATE JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            response
        );


        // ============================================================
        // STEP 4: PARSE TYPED API RESPONSE
        // ============================================================

        Logger.step(
            'Parsing response into BookingIdResponse[] type'
        );

        const responseBody: BookingIdResponse[] =
            await response.json();


        Logger.response(
            JSON.stringify(responseBody)
        );


        // ============================================================
        // STEP 5: VALIDATE RESPONSE ARRAY IS NOT EMPTY
        // ============================================================

        Logger.assertion(
            `Response contains bookings for firstname: ${firstName}`
        );

        expectArrayNotEmpty(
            responseBody,
            'Booking list'
        );


        Logger.success(
            `Booking list contains ${responseBody.length} bookings`
        );


        // ============================================================
        // STEP 6: VALIDATE BOOKING IDs
        // ============================================================

        Logger.step(
            'Validating booking IDs returned by the API'
        );


        for (const booking of responseBody) {

            Logger.assertion(
                'Booking ID is defined'
            );

            expectDefined(
                booking.bookingid,
                'Booking ID'
            );


            Logger.assertion(
                'Booking ID is a number'
            );

            expectType(
                booking.bookingid,
                'number',
                'Booking ID'
            );
        }


        Logger.success(
            `All ${responseBody.length} booking IDs are valid numbers`
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'GET bookings by firstname - query parameter using fixture'
        );
    }
);