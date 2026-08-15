import { test } from '../fixtures/api.fixture';

import { BookingIdResponse } from '../models/booking.types';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType,
    expectArrayNotEmpty
} from '../utils/api-assertions';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


test(
    'GET all bookings - validate typed response using fixture @positive @crud @smoke @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'GET all bookings - validate typed response using fixture'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('CRUD');


        // ============================================================
        // STEP 1: SEND GET REQUEST
        // ============================================================

        Logger.step(
            'Sending GET request to /booking'
        );

        const response =
            await bookingService.getAllBookings();


        Logger.request(
            'GET',
            '/booking'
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
        // STEP 5: VALIDATE BOOKING LIST IS NOT EMPTY
        // ============================================================

        Logger.assertion(
            'Response contains at least one booking'
        );

        expectArrayNotEmpty(
            responseBody,
            'Booking list'
        );


        Logger.success(
            `Booking list contains ${responseBody.length} bookings`
        );


        // ============================================================
        // STEP 6: VALIDATE FIRST BOOKING ID
        // ============================================================

        Logger.assertion(
            'First booking ID is defined'
        );

        expectDefined(
            responseBody[0].bookingid,
            'First booking ID'
        );


        Logger.success(
            'First booking ID is defined'
        );


        Logger.assertion(
            'First booking ID is a number'
        );

        expectType(
            responseBody[0].bookingid,
            'number',
            'First booking ID'
        );


        Logger.success(
            'First booking ID type validation passed'
        );


        Logger.info(
            `First Booking ID: ${responseBody[0].bookingid}`
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'GET all bookings - validate typed response using fixture'
        );
    }
);