import { test } from '../fixtures/api.fixture';

import {
    BookingResponse,
    Booking
} from '../models/booking.types';

import { createBookingData } from '../test-data/booking.data';

import { setAllureSuite } from '../utils/allure-helper';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType,
    expectBookingDetails
} from '../utils/api-assertions';

import { Logger } from '../utils/logger';


// ============================================================
// GET BOOKING BY ID - POSITIVE TEST
// ============================================================

test(
    'GET booking by ID - validate typed response using fixture @positive @crud @smoke @regression',

    async ({ bookingService }) => {

        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'GET booking by ID - validate typed response using fixture'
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
        // STEP 4: VALIDATE CREATED BOOKING ID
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
        // STEP 5: GET BOOKING BY ID
        // ============================================================

        Logger.step(
            `Sending GET request to /booking/${bookingId}`
        );

        const response =
            await bookingService.getBookingById(
                bookingId
            );


        Logger.request(
            'GET',
            `/booking/${bookingId}`
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 6: VALIDATE GET HTTP STATUS
        // ============================================================

        await expectStatus(
            response,
            200
        );


        // ============================================================
        // STEP 7: VALIDATE GET JSON RESPONSE
        // ============================================================

        await expectJsonResponse(
            response
        );


        // ============================================================
        // STEP 8: PARSE TYPED GET RESPONSE
        // ============================================================

        Logger.step(
            'Parsing GET response into Booking type'
        );

        const responseBody: Booking =
            await response.json();


        Logger.response(
            JSON.stringify(responseBody)
        );


        // ============================================================
        // STEP 9: VALIDATE BOOKING DETAILS
        // ============================================================

        Logger.assertion(
            'Booking details match expected test data'
        );

        expectBookingDetails(
            responseBody,
            createBookingData
        );

        Logger.success(
            'Booking details validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'GET booking by ID - validate typed response using fixture'
        );
    }
);