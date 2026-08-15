import { test } from '@playwright/test';

import { getAuthToken } from '../../../utils/auth.helper';

import { BookingService } from '../../../services/booking.service';

import {
    BookingRequest
} from '../../../models/booking.types';

import {
    expectStatus
} from '../../../utils/api-assertions';

import { setAllureSuite } from '../../../utils/allure-helper';

import { Logger } from '../../../utils/logger';


test(
    'PUT update invalid booking ID @negative @regression',

    async ({ request }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'PUT update invalid booking ID'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Negative');


        // ============================================================
        // STEP 1: AUTHENTICATION
        // ============================================================

        Logger.step(
            'Generating authentication token'
        );


        const token =
            await getAuthToken(request);


        Logger.success(
            'Authentication token generated successfully'
        );


        // ============================================================
        // STEP 2: CREATE BOOKING SERVICE
        // ============================================================

        Logger.step(
            'Creating BookingService instance'
        );


        const bookingService =
            new BookingService(request);


        Logger.success(
            'BookingService initialized successfully'
        );


        // ============================================================
        // STEP 3: PREPARE PUT REQUEST BODY
        // ============================================================

        Logger.step(
            'Preparing PUT request body'
        );


        const updateBookingBody: BookingRequest = {

            firstname: 'API',

            lastname: 'InvalidID',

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
        // STEP 4: USE INVALID BOOKING ID
        // ============================================================

        const invalidBookingId =
            999999999;


        Logger.step(
            `Using invalid booking ID: ${invalidBookingId}`
        );


        // ============================================================
        // STEP 5: SEND PUT REQUEST WITH INVALID BOOKING ID
        // ============================================================

        Logger.step(
            `Sending PUT request to /booking/${invalidBookingId}`
        );


        const putResponse =
            await bookingService.updateBooking(

                invalidBookingId,

                token,

                updateBookingBody
            );


        Logger.request(
            'PUT',
            `/booking/${invalidBookingId}`
        );


        Logger.responseStatus(
            putResponse.status()
        );


        // ============================================================
        // STEP 6: VALIDATE PUT STATUS
        // ============================================================

        Logger.assertion(
            'PUT request with invalid booking ID should return HTTP 405'
        );


        await expectStatus(
            putResponse,
            405
        );


        Logger.success(
            'Invalid booking ID returned expected 405 status'
        );


        // ============================================================
        // STEP 7: READ ERROR RESPONSE
        // ============================================================

        Logger.step(
            'Reading error response body'
        );


        const responseBody =
            await putResponse.text();


        Logger.response(
            responseBody
        );


        // ============================================================
        // STEP 8: VALIDATE ERROR RESPONSE
        // ============================================================

        Logger.assertion(
            'Error response should be "Method Not Allowed"'
        );


        if (responseBody !== 'Method Not Allowed') {

            throw new Error(
                `Expected "Method Not Allowed" but received "${responseBody}"`
            );
        }


        Logger.success(
            'Method Not Allowed error response validation passed'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'PUT update invalid booking ID'
        );
    }
);