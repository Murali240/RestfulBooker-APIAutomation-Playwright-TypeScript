import { test, expect } from '../../../fixtures/api.fixture';

import {
    expectStatus
} from '../../../utils/api-assertions';

import { setAllureSuite } from '../../../utils/allure-helper';

test(
    'DELETE invalid booking ID @negative @regression',
    async ({ bookingService, authToken }) => {

        // ==========================================
        // ALLURE SUITE
        // ==========================================

        await setAllureSuite('Negative');


        // ==========================================
        // STEP 1: Authentication
        // ==========================================

        console.log(
            'Authentication successful'
        );


        // ==========================================
        // STEP 2: Use INVALID Booking ID
        // ==========================================

        const invalidBookingId = 999999;


        // ==========================================
        // STEP 3: DELETE Invalid Booking ID
        // Using Valid Authentication
        // ==========================================

        const deleteResponse =
            await bookingService.deleteBooking(
                invalidBookingId,
                authToken
            );


        // ==========================================
        // STEP 4: Validate DELETE Status
        // ==========================================

        console.log(
            'DELETE Status:',
            deleteResponse.status()
        );


        await expectStatus(
            deleteResponse,
            405
        );


        // ==========================================
        // STEP 5: Validate Response Body
        // ==========================================

        const responseBody =
            await deleteResponse.text();


        console.log(
            'DELETE Response:',
            responseBody
        );


        expect(
            responseBody
        ).toBe('Method Not Allowed');
    }
);