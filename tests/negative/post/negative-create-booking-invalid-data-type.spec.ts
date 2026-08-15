import { test } from '../../../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse,
    expectDefined,
    expectType,
    expectNull,
    expectEqual
} from '../../../utils/api-assertions';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'POST create booking with invalid data type using service layer @negative @regression',

    async ({ bookingService }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'POST create booking with invalid data type using service layer'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Negative');


        // ============================================================
        // STEP 1: PREPARE INVALID BOOKING DATA
        // ============================================================

        Logger.step(
            'Preparing booking payload with invalid totalprice data type'
        );


        const invalidBookingBody = {

            firstname: 'API',

            lastname: 'Automation',

            // Intentionally invalid:
            // totalprice should normally be a number.
            totalprice: 'INVALID',

            depositpaid: true,

            bookingdates: {

                checkin: '2026-09-01',

                checkout: '2026-09-05'
            },

            additionalneeds: 'Breakfast'
        };


        Logger.info(
            `Invalid booking payload: ${JSON.stringify(invalidBookingBody)}`
        );


        // ============================================================
        // STEP 2: SEND POST REQUEST
        // ============================================================

        Logger.step(
            'Sending POST request to /booking with invalid data type'
        );


        const response =
            await bookingService.createBooking(
                invalidBookingBody as any
            );


        Logger.request(
            'POST',
            '/booking'
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 3: VALIDATE HTTP STATUS
        // ============================================================

        Logger.assertion(
            'Invalid booking request should return HTTP 200'
        );


        await expectStatus(
            response,
            200
        );


        Logger.success(
            'Invalid booking request returned expected 200 status'
        );


        // ============================================================
        // STEP 4: VALIDATE JSON RESPONSE
        // ============================================================

        Logger.assertion(
            'Response should be valid JSON'
        );


        await expectJsonResponse(
            response
        );


        Logger.success(
            'JSON response validation passed'
        );


        // ============================================================
        // STEP 5: PARSE RESPONSE
        // ============================================================

        Logger.step(
            'Parsing POST response'
        );


        const responseBody =
            await response.json();


        Logger.response(
            JSON.stringify(responseBody)
        );


        // ============================================================
        // STEP 6: VALIDATE BOOKING ID
        // ============================================================

        Logger.assertion(
            'Booking ID should be defined'
        );


        expectDefined(
            responseBody.bookingid,
            'Booking ID'
        );


        Logger.success(
            'Booking ID is defined'
        );


        Logger.assertion(
            'Booking ID should be a number'
        );


        expectType(
            responseBody.bookingid,
            'number',
            'Booking ID'
        );


        Logger.success(
            'Booking ID type validation passed'
        );


        // ============================================================
        // STEP 7: VALIDATE INVALID TOTALPRICE HANDLING
        // ============================================================

        Logger.assertion(
            'API should convert invalid totalprice to null'
        );


        expectNull(
            responseBody.booking.totalprice,
            'Totalprice'
        );


        Logger.success(
            'Invalid totalprice was handled as expected'
        );


        // ============================================================
        // STEP 8: VALIDATE FIRSTNAME
        // ============================================================

        Logger.assertion(
            'Firstname should remain API'
        );


        expectEqual(
            responseBody.booking.firstname,
            'API',
            'Firstname'
        );


        Logger.success(
            'Firstname validation passed'
        );


        // ============================================================
        // STEP 9: VALIDATE LASTNAME
        // ============================================================

        Logger.assertion(
            'Lastname should remain Automation'
        );


        expectEqual(
            responseBody.booking.lastname,
            'Automation',
            'Lastname'
        );


        Logger.success(
            'Lastname validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'POST create booking with invalid data type using service layer'
        );
    }
);